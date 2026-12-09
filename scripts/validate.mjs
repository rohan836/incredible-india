import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

const catalog = vm.runInNewContext(read('assets/catalog.js') + '\nDATA');
assert.equal(catalog.length, 36, 'Expected 36 regions in catalog');
assert.equal(catalog.filter(d => !d.ut).length, 28, 'Expected 28 states');
assert.equal(catalog.filter(d => d.ut).length, 8, 'Expected 8 union territories');
assert.equal(new Set(catalog.map(d => d.id)).size, 36, 'Duplicate region IDs');
assert.equal(new Set(catalog.map(d => d.path)).size, 36, 'Duplicate region paths');

for (const script of [
  'assets/story-utils.js',
  'assets/audio-music.js',
  'assets/india-map.js',
  'assets/presentation.js'
]) {
  new vm.Script(read(script), { filename: script });
}

function assertLocalizedArray(val, label) {
  assert(
    Array.isArray(val) && val.length >= 3 && val.slice(0, 3).every(s => typeof s === 'string' && s.trim()),
    `Expected [en, hi, regional] non-empty strings for ${label}`
  );
}

function links(file) {
  for (const m of read(file).matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) {
    const p = path.resolve(root, path.dirname(file), m[1]);
    assert(p.startsWith(root + path.sep), 'Nonlocal asset: ' + m[1]);
    assert(fs.existsSync(p), 'Missing asset: ' + p);
  }
}

links('index.html');

let totalChapters = 0;
let totalPhotos = 0;

for (const c of catalog) {
  assert(c.path.startsWith(c.ut ? 'union-territories/' : 'states/'));
  assert(/^[a-z0-9-]+\/[a-z0-9-]+\/$/.test(c.path), 'Unsafe path ' + c.path);

  const html = c.path + 'index.html';
  const mediaPath = c.path + 'media.js';
  const source = c.path + 'state.js';
  const doc = c.path + 'README.md';

  links(html);
  assert(read(html).includes('window.INDIA_STATE_PAGE = true') || read(html).includes('window.INDIA_STATE_PAGE=true'), html + ' missing flag');

  // Validate media.js + cached local image files
  const mediaCtx = { window: {} };
  vm.runInNewContext(read(mediaPath).replace(/^const MH_MEDIA/, 'var MH_MEDIA'), mediaCtx);
  const mediaList = mediaCtx.window.REGION_MEDIA || mediaCtx.MH_MEDIA || [];
  assert(mediaList.length >= 4, `${c.path} expected >= 4 media items`);
  const validMediaIds = new Set();
  for (const m of mediaList) {
    assert(typeof m.id === 'string' && m.id.trim(), `${c.path} media missing id`);
    assert(typeof m.alt === 'string' && m.alt.trim(), `${c.path} media ${m.id} missing alt`);
    assert(typeof m.author === 'string' && m.author.trim(), `${c.path} media ${m.id} missing author`);
    assert(typeof m.license === 'string' && m.license.trim(), `${c.path} media ${m.id} missing license`);
    assert(typeof m.source === 'string' && m.source.startsWith('http'), `${c.path} media ${m.id} missing source URL`);
    assert(typeof m.local === 'string' && m.local.startsWith('media/'), `${c.path} media ${m.id} missing local path`);
    const localAbs = path.join(root, c.path, m.local);
    assert(fs.existsSync(localAbs) && fs.statSync(localAbs).size > 5000, `Missing or corrupt cached image: ${localAbs}`);
    validMediaIds.add(m.id);
    totalPhotos++;
  }

  // Validate state.js storytelling structure
  const records = vm.runInNewContext(read(source) + '\nDATA');
  assert.equal(records.length, 1);
  const d = records[0];

  for (const k of ['id', 'name', 'ut', 'region']) assert.equal(d[k], c[k], c.path + k);
  assert.equal(JSON.stringify(d.colors), JSON.stringify(c.colors));
  assert(d.colors.length === 3 && d.colors.every(s => /^[0-9A-Fa-f]{6}$/.test(s)));
  for (const k of ['capital', 'greeting', 'roman', 'tagline', 'motif', 'women', 'men', 'product', 'person']) {
    assert(typeof d[k] === 'string' && d[k].trim(), c.path + k);
  }
  for (const k of ['languages', 'festivals', 'dance', 'craft', 'music', 'food']) {
    assert(Array.isArray(d[k]) && d[k].length, c.path + k);
  }
  assert(d.places.length >= 3 && d.places.length <= 4 && d.places.every(p => p.length === 2 && p.every(x => typeof x === 'string' && x.trim())));

  // Quiz
  assertLocalizedArray(d.quiz.question, `${c.path} quiz.question`);
  assert.equal(d.quiz.options.length, 3, `${c.path} quiz.options length`);
  d.quiz.options.forEach((opt, oi) => assertLocalizedArray(opt, `${c.path} quiz.options[${oi}]`));
  assert.equal(new Set(d.quiz.options.map(o => o[0])).size, 3, `${c.path} duplicate quiz option`);
  assert(Number.isInteger(d.quiz.correct) && d.quiz.correct >= 0 && d.quiz.correct < 3, `${c.path} quiz.correct`);

  // Five-student chapters
  assert(Array.isArray(d.chapters) && d.chapters.length === 5, `${c.path} must have exactly 5 chapters`);
  d.chapters.forEach((ch, idx) => {
    assert.equal(ch.id, idx + 1, `${c.path} chapter id mismatch`);
    assertLocalizedArray(ch.title, `${c.path} ch${idx + 1}.title`);
    if (idx < 4) {
      assertLocalizedArray(ch.handover, `${c.path} ch${idx + 1}.handover`);
    }
    assert(Array.isArray(ch.scenes) && ch.scenes.length >= 2, `${c.path} ch${idx + 1} needs >= 2 scenes`);
    ch.scenes.forEach((sc, si) => {
      assertLocalizedArray(sc.title, `${c.path} ch${idx + 1}.scene${si + 1}.title`);
      assertLocalizedArray(sc.text, `${c.path} ch${idx + 1}.scene${si + 1}.text`);
      assert(validMediaIds.has(sc.mediaId), `${c.path} ch${idx + 1}.scene${si + 1} invalid mediaId "${sc.mediaId}"`);
      if (sc.secondaryMediaIds) {
        sc.secondaryMediaIds.forEach(sid => {
          assert(validMediaIds.has(sid), `${c.path} ch${idx + 1}.scene${si + 1} invalid secondaryMediaId "${sid}"`);
        });
      }
      if ((idx === 0 && si === 0) || sc.layout === 'credits-finale') {
        assertLocalizedArray(sc.poem, `${c.path} ch${idx + 1}.scene${si + 1}.poem`);
      }
    });
    totalChapters++;
  });

  // README checks
  const md = read(doc);
  assert(md.startsWith('# ' + d.name + '\n'), doc + ' heading');
  for (let i = 1; i <= 5; i++) assert(md.includes('## ' + i + '.'), doc + ' missing chapter section ' + i);
  assert(md.includes('## Photo credits'), doc + ' missing Photo credits table');
}

for (const folder of ['states', 'union-territories']) {
  const count = fs.readdirSync(path.join(root, folder), { withFileTypes: true }).filter(e => e.isDirectory()).length;
  assert.equal(count, folder === 'states' ? 28 : 8);
}

console.log(`PASS: 28 states, 8 Union Territories, ${totalChapters} student storytelling chapters, ${totalPhotos} cached local photographs; syntax, catalog, multilingual prose, quizzes, READMEs and asset links validated.`);
