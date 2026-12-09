import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const catalog=vm.runInNewContext(read('assets/catalog.js')+'\nDATA');
assert.equal(catalog.length,36);
assert.equal(catalog.filter(d=>!d.ut).length,28);
assert.equal(catalog.filter(d=>d.ut).length,8);
assert.equal(new Set(catalog.map(d=>d.id)).size,36);
assert.equal(new Set(catalog.map(d=>d.path)).size,36);
new vm.Script(read('assets/presentation.js'));
function links(file){
 for(const m of read(file).matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)){
  const p=path.resolve(root,path.dirname(file),m[1]);
  assert(p.startsWith(root+path.sep),'Nonlocal asset: '+m[1]);
  assert(fs.existsSync(p),'Missing asset: '+p);
 }
}
links('index.html');
for(const c of catalog){
 assert(c.path.startsWith(c.ut?'union-territories/':'states/'));
 assert(/^[a-z0-9-]+\/[a-z0-9-]+\/$/.test(c.path),'Unsafe path '+c.path);
 const html=c.path+'index.html',source=c.path+'state.js',doc=c.path+'README.md';
 links(html);assert(read(html).includes('window.INDIA_STATE_PAGE=true'));
 const records=vm.runInNewContext(read(source)+'\nDATA');assert.equal(records.length,1);
 const d=records[0];
 for(const k of ['id','name','ut','region'])assert.equal(d[k],c[k],c.path+k);
 assert.equal(JSON.stringify(d.colors),JSON.stringify(c.colors));
 assert(d.colors.length===3&&d.colors.every(s=>/^[0-9A-Fa-f]{6}$/.test(s)));
 for(const k of ['capital','greeting','roman','tagline','motif','women','men','product','person'])assert(typeof d[k]==='string'&&d[k].trim(),c.path+k);
 for(const k of ['languages','festivals','dance','craft','music','food'])assert(Array.isArray(d[k])&&d[k].length,c.path+k);
 assert(d.places.length>=3&&d.places.length<=4&&d.places.every(p=>p.length===2&&p.every(x=>typeof x==='string'&&x.trim())));
 assert(d.quiz.question.trim()&&d.quiz.options.length===3&&new Set(d.quiz.options).size===3);
 assert(Number.isInteger(d.quiz.correct)&&d.quiz.correct>=0&&d.quiz.correct<3);
 const md=read(doc);assert(md.startsWith('# '+d.name+'\n'));
 for(let i=1;i<=6;i++)assert(md.includes('## '+i+'.'),doc+' section '+i);
}
for(const folder of ['states','union-territories']){
 const count=fs.readdirSync(path.join(root,folder),{withFileTypes:true}).filter(e=>e.isDirectory()).length;
 assert.equal(count,folder==='states'?28:8);
}
console.log('PASS: 28 states, 8 Union Territories, 216 slide sections; JavaScript syntax, catalog, content, quizzes, README headings and local links validated.');
