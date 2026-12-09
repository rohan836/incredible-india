/* Incredible India — Shared Cinematic Storytelling Engine & National Home Controller */
(function () {
  'use strict';

  const U = window.INDIA_UTILS;
  const A = window.INDIA_AUDIO;
  const PREFS_KEY = 'indiaStoryPrefs_v2';

  const DEFAULT_PREFS = {
    names: {}, // { [regionId]: ['Student 1', ..., 'Student 5'] }
    audioEnabled: false,
    voiceGender: 'female',
    narrationRate: 0.92,
    narrationVolume: 1.0,
    musicEnabled: false,
    musicVolume: 0.25,
    musicAutoDuck: true,
    musicProfileByRegion: {},
    videoEnabled: true,
    videoAutoplay: false,
    videoMuted: true,
    autoScroll: false,
    scrollSpeedSec: 4.5,
    textSize: 'md',
    captionsEnabled: true,
    highlightReading: true,
    staticReading: false,
    autoNarrationMode: false,
    reducedMotion: false,
    scaleMode: 'fit'
  };

  let prefs = loadPrefs();

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      return {
        ...DEFAULT_PREFS,
        ...raw,
        names: { ...(raw.names || {}) },
        musicProfileByRegion: { ...(raw.musicProfileByRegion || {}) }
      };
    } catch {
      return { ...DEFAULT_PREFS, names: {}, musicProfileByRegion: {} };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {}
  }

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function getStudentNames(regionId) {
    const arr = prefs.names[regionId];
    const out = [];
    for (let i = 0; i < 5; i++) {
      const val = Array.isArray(arr) && arr[i] ? String(arr[i]).trim() : '';
      out.push(val || `Student ${i + 1}`);
    }
    return out;
  }

  function getRawStudentNames(regionId) {
    const arr = prefs.names[regionId];
    return [0, 1, 2, 3, 4].map(i => (Array.isArray(arr) && arr[i] ? String(arr[i]) : ''));
  }

  // =========================================================================
  // 1. NATIONAL HOME SCREEN (index.html)
  // =========================================================================
  function initHome() {
    const root = document.getElementById('app');
    if (!root || typeof DATA === 'undefined') return;

    const mapData = window.INDIA_MAP_DATA || { viewBox: '0 0 1594 1868', regions: {} };
    let showUT = new URLSearchParams(location.search).get('territories') === '1';
    let query = '';
    let hoveredId = null;

    const byId = Object.fromEntries(DATA.map(d => [d.id, d]));

    function renderHome() {
      const regionsOrder = showUT
        ? ['Union Territories']
        : ['North', 'West', 'Central', 'East', 'South', 'North-East'];

      const filtered = DATA.filter(d =>
        d.ut === showUT &&
        d.name.toLowerCase().includes(query.trim().toLowerCase())
      );

      // Build SVG paths for all 36 regions
      const svgPaths = DATA.map(d => {
        const geom = mapData.regions?.[d.id];
        if (!geom || !geom.d) return '';
        const tr = geom.transform ? ` transform="${esc(geom.transform)}"` : '';
        return `<path class="map-region ${d.ut ? 'is-ut' : ''}" data-map-id="${d.id}" tabindex="0" role="button" aria-label="Open ${esc(d.name)}" style="--region-fill:#${d.colors[1]};" d="${geom.d}"${tr}/>`;
      }).join('');

      const activeItem = hoveredId !== null ? byId[hoveredId] : (byId[13] || DATA[0]);

      root.innerHTML = `
        <div id="home-shell">
          <header class="home-topbar">
            <div>
              <div class="home-kicker">Ek Bharat, Shreshtha Bharat · Classes 5–7 Cultural Documentary</div>
              <h1 class="home-title">Incredible India</h1>
              <p class="home-subtitle">Five-student cultural storytelling journeys across 28 States and 8 Union Territories.</p>
            </div>
            <div class="home-controls">
              <div class="home-seg" role="tablist" aria-label="Filter States or Union Territories">
                <button type="button" id="tab-states" role="tab" aria-selected="${!showUT}" class="${!showUT ? 'is-active' : ''}">28 States</button>
                <button type="button" id="tab-uts" role="tab" aria-selected="${showUT}" class="${showUT ? 'is-active' : ''}">8 Union Territories</button>
              </div>
              <input id="home-search-input" class="home-search" type="search" aria-label="Search states or union territories" placeholder="Search state or territory…" value="${esc(query)}">
            </div>
          </header>

          <main class="home-main">
            <section class="map-panel" aria-label="Interactive Map of India">
              <div class="map-canvas-wrap">
                <svg id="india-svg-map" viewBox="${esc(mapData.viewBox)}" role="img" aria-label="Interactive map of Indian states and union territories">
                  <g>${svgPaths}</g>
                  <text class="map-island-tag" x="1280" y="1520">Andaman &amp; Nicobar</text>
                  <text class="map-island-tag" x="150" y="1690">Lakshadweep</text>
                </svg>
              </div>
              <div class="map-preview-bar" id="map-preview-bar">
                <div>
                  <div class="map-preview-name" id="preview-name">${esc(activeItem.name)}</div>
                  <div class="map-preview-meta" id="preview-meta">${esc(activeItem.region)} · 5 Student Storytelling Chapters</div>
                </div>
                <button type="button" class="map-preview-action" id="preview-open-btn" data-open-path="${esc(activeItem.path)}">Begin Story →</button>
              </div>
            </section>

            <section class="directory-panel" aria-label="State and Territory Directory">
              <div class="directory-grid ${showUT ? 'is-ut' : ''}" id="directory-grid">
                ${(() => {
                  if (!filtered.length) {
                    return '<p style="color:rgba(251,245,232,0.72);padding:12px;">No matching state or union territory found.</p>';
                  }
                  const renderGroup = (reg) => {
                    const items = filtered.filter(d => d.region === reg);
                    if (!items.length) return '';
                    return `
                      <div class="region-group">
                        <div class="region-group-title">${esc(reg)}</div>
                        ${items.map(d => `
                          <button type="button" class="state-entry" data-dir-id="${d.id}" data-path="${esc(d.path)}"
                            style="--entry-base:#${d.colors[0]};--entry-gold:#${d.colors[1]};">
                            <span class="state-entry-name">${esc(d.name)}</span>
                            <span class="state-entry-greeting">${d.ut ? 'UT' : '5 Chapters'}</span>
                          </button>
                        `).join('')}
                      </div>
                    `;
                  };
                  if (!showUT && !query.trim()) {
                    const cols = [
                      ['North', 'West'],
                      ['Central', 'East', 'South'],
                      ['North-East']
                    ];
                    return cols.map(groupList => `
                      <div class="directory-col">${groupList.map(renderGroup).join('')}</div>
                    `).join('');
                  }
                  return regionsOrder.map(renderGroup).join('');
                })()}
              </div>
            </section>
          </main>

          <footer class="home-footer">
            <span>${esc(mapData.credit || 'Map geometry adapted from Wikimedia Commons (CC BY-SA 4.0)')} · Select any region to open its 5-student presentation</span>
            <a href="${esc(mapData.sourceUrl || 'https://commons.wikimedia.org/')}" target="_blank" rel="noopener noreferrer">Map Source &amp; Licence</a>
          </footer>
        </div>
      `;

      const updatePreview = (id) => {
        const item = byId[id];
        if (!item) return;
        hoveredId = id;
        const n = document.getElementById('preview-name');
        const m = document.getElementById('preview-meta');
        const b = document.getElementById('preview-open-btn');
        if (n) n.textContent = item.name;
        if (m) m.textContent = `${item.ut ? 'Union Territory' : item.region + ' India'} · 5 Student Chapters`;
        if (b) b.dataset.openPath = item.path;
        document.querySelectorAll('.map-region').forEach(p => {
          p.classList.toggle('is-hovered', Number(p.dataset.mapId) === id);
        });
      };

      const navigateTo = (relPath) => {
        const shell = document.getElementById('home-shell');
        if (shell) shell.classList.add('is-transitioning');
        setTimeout(() => { location.href = relPath + 'index.html'; }, 240);
      };

      document.getElementById('tab-states').onclick = () => { showUT = false; query = ''; renderHome(); };
      document.getElementById('tab-uts').onclick = () => { showUT = true; query = ''; renderHome(); };

      const searchEl = document.getElementById('home-search-input');
      searchEl.oninput = (e) => {
        const pos = e.target.selectionStart;
        query = e.target.value;
        renderHome();
        const nextSearch = document.getElementById('home-search-input');
        if (nextSearch) {
          nextSearch.focus();
          try { nextSearch.setSelectionRange(pos, pos); } catch {}
        }
      };

      document.getElementById('preview-open-btn').onclick = (e) => {
        const p = e.currentTarget.dataset.openPath;
        if (p) navigateTo(p);
      };

      document.querySelectorAll('[data-map-id]').forEach(el => {
        const id = Number(el.dataset.mapId);
        el.onmouseenter = () => updatePreview(id);
        el.onfocus = () => updatePreview(id);
        el.onclick = () => navigateTo(byId[id].path);
        el.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigateTo(byId[id].path);
          }
        };
      });

      document.querySelectorAll('[data-dir-id]').forEach(el => {
        const id = Number(el.dataset.dirId);
        el.onmouseenter = () => updatePreview(id);
        el.onfocus = () => updatePreview(id);
        el.onclick = () => navigateTo(el.dataset.path);
      });
    }

    renderHome();
  }

  // =========================================================================
  // 2. REGIONAL CINEMATIC STORYTELLING ENGINE (states/<slug>/index.html)
  // =========================================================================
  function initStage() {
    const root = document.getElementById('app');
    if (!root || typeof DATA === 'undefined' || !DATA[0]) return;

    const region = DATA[0];
    const mediaList = Array.isArray(window.REGION_MEDIA)
      ? window.REGION_MEDIA
      : (typeof MH_MEDIA !== 'undefined' && Array.isArray(MH_MEDIA) ? MH_MEDIA : []);
    const mediaById = Object.fromEntries(mediaList.map(m => [m.id, m]));

    // State
    let lang = 'en'; // Default English always
    let studentIdx = 0; // 0..4
    let timeline = [];
    let sentenceCursor = 0;
    let settingsOpen = false;
    let activeSettingsTab = 'language';
    let quizSelected = null;
    let quizVisible = false;
    let autoScrollTimer = null;
    let voiceStatusMsg = '';

    // Apply URL query overrides if present (e.g., ?student=2)
    const params = new URLSearchParams(location.search);
    const reqStudent = parseInt(params.get('student'), 10);
    if (reqStudent >= 1 && reqStudent <= 5) studentIdx = reqStudent - 1;

    function getAvailableLanguages() {
      if (Array.isArray(region.languageOptions) && region.languageOptions.length) {
        return region.languageOptions;
      }
      return [
        { code: 'en', label: 'English' },
        { code: 'hi', label: 'हिन्दी (Hindi)' },
        { code: 'regional', label: region.regionalLanguageLabel || (region.languages?.[0] || 'Regional') }
      ];
    }

    function getActiveLocaleCode() {
      if (lang === 'en') return 'en';
      if (lang === 'hi') return 'hi';
      return region.regionalLocale || 'en';
    }

    function rebuildTimeline(preserveSceneAndSentence = false) {
      const prevSceneIdx = timeline[sentenceCursor]?.sceneIdx ?? 0;
      const prevLocalOffset = timeline
        .slice(0, sentenceCursor)
        .filter(item => item.sceneIdx === prevSceneIdx).length;

      const chapter = region.chapters?.[studentIdx];
      timeline = U.buildChapterTimeline(chapter, lang);

      if (preserveSceneAndSentence && timeline.length) {
        const sceneMatches = timeline.filter(item => item.sceneIdx === prevSceneIdx);
        if (sceneMatches.length) {
          const targetItem = sceneMatches[Math.min(prevLocalOffset, sceneMatches.length - 1)];
          sentenceCursor = targetItem.index;
        } else {
          sentenceCursor = U.clampIndex(sentenceCursor, timeline.length);
        }
      } else {
        sentenceCursor = 0;
      }
    }

    function buildCulturalBorderSvg() {
      const style = region.borderStyle || 'geometric';
      const gold = `#${region.colors[1]}`;
      const accent = `#${region.colors[2]}`;
      // Distinct SVG corner & perimeter motif inspired by the region's cultural art
      let cornerOrnament = `<path d="M12 42 L12 12 L42 12 M18 28 L28 18" stroke="${gold}" stroke-width="2.5" fill="none"/>`;
      if (style === 'kolam' || style === 'alpona' || style === 'aipan') {
        cornerOrnament = `<circle cx="24" cy="24" r="10" stroke="${gold}" stroke-width="2" fill="none"/><circle cx="24" cy="24" r="3" fill="${accent}"/><path d="M10 24 Q24 6 38 24 Q24 42 10 24Z" stroke="${gold}" stroke-width="1.6" fill="none"/>`;
      } else if (style === 'jharokha' || style === 'mughal') {
        cornerOrnament = `<path d="M10 42 L10 22 Q10 10 26 10 L42 10" stroke="${gold}" stroke-width="2.4" fill="none"/><path d="M16 36 C16 20 22 16 36 16" stroke="${accent}" stroke-width="2" fill="none"/>`;
      } else if (style === 'phulkari' || style === 'bandhani' || style === 'gamosa' || style === 'puanchei') {
        cornerOrnament = `<polygon points="24,8 38,24 24,40 10,24" stroke="${gold}" stroke-width="2" fill="none"/><polygon points="24,15 31,24 24,33 17,24" fill="${accent}" opacity="0.75"/>`;
      } else if (style === 'warli' || style === 'gond' || style === 'sohrai' || style === 'madhubani') {
        cornerOrnament = `<polygon points="12,38 24,14 36,38" stroke="${gold}" stroke-width="2" fill="none"/><polygon points="12,14 24,38 36,14" stroke="${accent}" stroke-width="1.6" fill="none"/>`;
      }
      return `
        <svg viewBox="0 0 1876 1036" preserveAspectRatio="none" aria-hidden="true">
          <rect x="6" y="6" width="1864" height="1024" rx="16" fill="none" stroke="${gold}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="10 6"/>
          <g transform="translate(8,8)">${cornerOrnament}</g>
          <g transform="translate(1868,8) scale(-1,1)">${cornerOrnament}</g>
          <g transform="translate(8,1028) scale(1,-1)">${cornerOrnament}</g>
          <g transform="translate(1868,1028) scale(-1,-1)">${cornerOrnament}</g>
        </svg>
      `;
    }

    function renderAmbientParticles() {
      const particles = [];
      for (let i = 0; i < 20; i++) {
        const left = (i * 41 + 7) % 98;
        const top = (i * 57 + 11) % 96;
        const size = 4 + (i % 5);
        const delay = -((i * 0.85) % 12).toFixed(2);
        const dur = 10 + (i % 7);
        particles.push(`<span class="ambient-particle" style="left:${left}%;top:${top}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${dur}s;"></span>`);
      }
      return particles.join('');
    }

    function renderMediaBlock(mediaId, opts = {}) {
      const m = mediaById[mediaId] || mediaList[0] || {
        id: mediaId,
        alt: region.name,
        local: '',
        remote: ''
      };
      const isPortrait = opts.portrait ? 'is-portrait' : '';
      const kb = opts.kenBurns !== false ? 'is-kenburns' : '';
      const showVideo = prefs.videoEnabled && opts.videoUrl;
      return `
        <div class="media-showcase">
          <div class="media-frame ${kb} ${isPortrait}" data-media-id="${esc(m.id)}">
            ${showVideo ? `
              <video controls ${prefs.videoAutoplay ? 'autoplay' : ''} ${prefs.videoMuted ? 'muted' : ''} loop playsinline poster="${esc(m.local || m.remote || '')}">
                <source src="${esc(opts.videoUrl)}">
              </video>
            ` : `
              <img alt="${esc(m.alt || region.name)}" loading="eager" decoding="async"
                data-local="${esc(m.local || '')}" data-remote="${esc(m.remote || '')}">
            `}
            <div class="media-svg-fallback" aria-hidden="true">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="#${region.colors[1]}" stroke-width="2" stroke-dasharray="6 4"/>
                <polygon points="60,18 98,60 60,102 22,60" fill="none" stroke="#${region.colors[2]}" stroke-width="2.5"/>
                <circle cx="60" cy="60" r="14" fill="#${region.colors[1]}" opacity="0.8"/>
              </svg>
              <div style="font-family:var(--font-serif);font-size:26px;color:#fff7e6;">${esc(m.alt || region.name)}</div>
              <div style="font-size:16px;color:rgba(251,245,232,0.68);">${esc(region.motif || '')}</div>
            </div>
            ${opts.caption ? `<div class="media-caption-bar"><span class="media-caption-text">${esc(opts.caption)}</span></div>` : ''}
          </div>
        </div>
      `;
    }

    function hydrateImages() {
      document.querySelectorAll('.media-frame img').forEach(img => {
        const frame = img.closest('.media-frame');
        const localSrc = img.dataset.local;
        const remoteSrc = img.dataset.remote;
        let triedRemote = false;

        img.onerror = () => {
          if (!triedRemote && remoteSrc && img.getAttribute('src') !== remoteSrc) {
            triedRemote = true;
            img.src = remoteSrc;
            return;
          }
          if (frame) frame.classList.add('is-fallback');
        };
        img.onload = () => {
          if (frame) frame.classList.remove('is-fallback');
        };

        if (localSrc) {
          img.src = localSrc;
        } else if (remoteSrc) {
          triedRemote = true;
          img.src = remoteSrc;
        } else if (frame) {
          frame.classList.add('is-fallback');
        }
      });
    }

    function buildStateSilhouetteSvg() {
      const mapData = window.INDIA_MAP_DATA;
      const geom = mapData?.regions?.[region.id];
      if (!geom?.d) {
        return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="#${region.colors[1]}" stroke-width="3"/></svg>`;
      }
      // Show full India map faintly with active state glowing brightly in gold!
      const allPaths = Object.entries(mapData.regions).map(([id, g]) => {
        const isMe = Number(id) === region.id;
        const tr = g.transform ? ` transform="${esc(g.transform)}"` : '';
        return `<path d="${g.d}"${tr} fill="${isMe ? '#' + region.colors[1] : 'rgba(251,245,232,0.14)'}" stroke="${isMe ? '#fff8eb' : 'rgba(251,245,232,0.22)'}" stroke-width="${isMe ? '6' : '1.4'}"/>`;
      }).join('');
      return `<svg viewBox="${esc(mapData.viewBox)}" aria-label="${esc(region.name)} location in India">${allPaths}</svg>`;
    }

    function renderTeleprompterColumn(currentItem, chapter) {
      const activeScene = chapter.scenes[currentItem.sceneIdx] || chapter.scenes[0];
      const sceneTitle = U.pickLocalized(activeScene.title, lang);
      const isLastItemInChapter = sentenceCursor >= timeline.length - 1;
      const isLastStudent = studentIdx >= 4;

      return `
        <div class="story-column">
          <div class="scene-title-bar">
            <h2 class="scene-title">${esc(sceneTitle)}</h2>
            <span class="scene-step-label">Scene ${currentItem.sceneIdx + 1} of ${chapter.scenes.length} · Line ${sentenceCursor + 1} / ${timeline.length}</span>
          </div>

          <div class="teleprompter-viewport ${prefs.staticReading ? 'is-static' : ''}" id="tp-viewport">
            <div class="teleprompter-track" id="tp-track">
              ${timeline.map(item => {
                const stateClass = item.index === sentenceCursor
                  ? 'is-active'
                  : (item.index < sentenceCursor ? 'is-past' : 'is-upcoming');
                const extraClass = [
                  item.isPoem ? 'is-poem' : '',
                  item.isHandover ? 'is-handover' : '',
                  !prefs.highlightReading ? 'no-highlight' : ''
                ].filter(Boolean).join(' ');
                return `<span class="tp-sentence ${stateClass} ${extraClass}" data-tp-idx="${item.index}" tabindex="0">${esc(item.text)}</span>`;
              }).join('')}
            </div>
          </div>

          <div class="story-foot-bar">
            <div class="story-nav-group">
              <button type="button" class="subtle-btn" id="btn-prev-line" ${sentenceCursor === 0 && studentIdx === 0 ? 'disabled' : ''}>← Back</button>
              <button type="button" class="subtle-btn" id="btn-play-pause">${(prefs.autoScroll || prefs.autoNarrationMode) ? 'Pause' : 'Auto-Read'}</button>
              <button type="button" class="subtle-btn" id="btn-replay-scene">Replay Scene</button>
            </div>
            <div class="story-nav-group">
              ${isLastItemInChapter && !isLastStudent ? `
                <button type="button" class="subtle-btn is-primary" id="btn-next-student">
                  Handover to ${esc(getStudentNames(region.id)[studentIdx + 1])} →
                </button>
              ` : `
                <button type="button" class="subtle-btn is-primary" id="btn-next-line">
                  ${isLastItemInChapter && isLastStudent ? 'Finish Story' : 'Next Line →'}
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    }

    function renderSceneBody(chapter, currentItem) {
      const scene = chapter.scenes[currentItem.sceneIdx] || chapter.scenes[0];
      const layout = scene.layout || 'split-editorial';
      const callouts = (scene.callouts || []).map(c => U.pickLocalized(c, lang)).filter(Boolean);
      const caption = U.pickLocalized(scene.mediaCaption, lang) || (mediaById[scene.mediaId]?.alt || '');

      if (layout === 'opening-panorama') {
        return `
          <div class="scene-stage" data-layout="opening-panorama">
            <div class="opening-backdrop">${renderMediaBlock(scene.mediaId || 'hero', { kenBurns: true })}</div>
            <div class="opening-scrim"></div>
            <div class="opening-foreground">
              <div class="opening-hero-left">
                <div class="opening-greeting-block">
                  <span class="opening-greeting-native">${esc(region.greeting)}</span>
                  <span class="opening-greeting-roman">${esc(region.roman)}</span>
                </div>
                ${renderTeleprompterColumn(currentItem, chapter)}
              </div>
              <div class="opening-right-card">
                <div class="state-silhouette-box">${buildStateSilhouetteSvg()}</div>
                <div class="state-facts-ribbon">
                  <div class="fact-line"><strong>Capital:</strong> ${esc(U.pickLocalized(region.capitalLabel || region.capital, lang))}</div>
                  <div class="fact-line"><strong>Languages:</strong> ${esc(U.pickLocalized(region.languagesLabel || region.languages.join(', '), lang))}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (layout === 'attire-spotlight') {
        return `
          <div class="scene-stage" data-layout="attire-spotlight">
            <div class="attire-panel">
              ${renderMediaBlock(scene.mediaId || 'attire', { portrait: true, caption })}
              <div class="attire-callouts">
                ${callouts.map(tag => `<span class="attire-tag">${esc(tag)}</span>`).join('')}
              </div>
              <div class="attire-cue">${esc(U.pickLocalized(region.attireCue || ['Point to matching garments and ornaments as you share their story.', 'अपनी पारंपरिक वेशभूषा के हिस्से दिखाते हुए बताएँ।'], lang))}</div>
            </div>
            ${renderTeleprompterColumn(currentItem, chapter)}
          </div>
        `;
      }

      if (layout === 'gallery-triptych') {
        const ids = [scene.mediaId, ...(scene.secondaryMediaIds || [])].filter(Boolean).slice(0, 3);
        const captions = (scene.galleryCaptions || []).map(c => U.pickLocalized(c, lang));
        return `
          <div class="scene-stage" data-layout="gallery-triptych">
            <div class="triptych-row ${ids.length === 2 ? 'two-up' : ''}">
              ${ids.map((id, i) => renderMediaBlock(id, { caption: captions[i] || mediaById[id]?.alt || '' })).join('')}
            </div>
            ${renderTeleprompterColumn(currentItem, chapter)}
          </div>
        `;
      }

      if (layout === 'heritage-panoramic') {
        return `
          <div class="scene-stage" data-layout="heritage-panoramic">
            <div class="heritage-frame-wrap">
              <div class="heritage-lamp-glow"></div>
              ${renderMediaBlock(scene.mediaId || 'landmark', { caption, videoUrl: scene.videoUrl })}
            </div>
            ${renderTeleprompterColumn(currentItem, chapter)}
          </div>
        `;
      }

      if (layout === 'culinary-warmth') {
        return `
          <div class="scene-stage" data-layout="culinary-warmth">
            <div class="culinary-visual-box">
              <svg class="steam-overlay" viewBox="0 0 220 140" aria-hidden="true">
                <path class="steam-wisp" d="M55 125 Q40 90 60 60 T55 10"/>
                <path class="steam-wisp" d="M110 125 Q95 90 115 60 T110 10"/>
                <path class="steam-wisp" d="M165 125 Q150 90 170 60 T165 10"/>
              </svg>
              ${renderMediaBlock(scene.mediaId || 'food', { caption })}
              ${callouts.length ? `<div class="attire-callouts">${callouts.map(c => `<span class="attire-tag">${esc(c)}</span>`).join('')}</div>` : ''}
            </div>
            ${renderTeleprompterColumn(currentItem, chapter)}
          </div>
        `;
      }

      if (layout === 'credits-finale') {
        const studentNames = getStudentNames(region.id);
        const roles = (region.chapters || []).map((ch, idx) => `${idx + 1} · ${U.pickLocalized(ch.title, lang)}`);
        const q = region.quiz;
        const qText = q ? U.pickLocalized(q.question, lang) : '';
        const qOpts = q ? q.options.map(o => U.pickLocalized(o, lang)) : [];

        return `
          <div class="scene-stage" data-layout="credits-finale">
            ${renderTeleprompterColumn(currentItem, chapter)}
            <div class="credits-card">
              <div>
                <div class="credits-heading">${esc(U.pickLocalized(region.presentedBy || ['Presented By', 'प्रस्तुतकर्ता', 'Presented By'], lang))}</div>
                <div class="credits-list" style="margin-top:14px;">
                  ${studentNames.map((name, idx) => `
                    <div class="credit-row">
                      <span class="credit-role">${esc(roles[idx])}</span>
                      <span class="credit-student">${esc(name)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              ${q ? `
                <div class="quiz-box">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:15px;letter-spacing:0.1em;text-transform:uppercase;color:var(--s-gold);font-weight:700;">Optional Audience Reflection</span>
                    <button type="button" class="subtle-btn" id="btn-toggle-quiz" style="padding:5px 12px;font-size:14px;">${quizVisible ? 'Hide Quiz' : 'Show Audience Quiz'}</button>
                  </div>
                  ${quizVisible ? `
                    <div class="quiz-question-text">${esc(qText)}</div>
                    <div class="quiz-options-row">
                      ${qOpts.map((opt, idx) => {
                        const cls = quizSelected === idx ? (idx === q.correct ? 'is-correct' : 'is-wrong') : '';
                        return `<button type="button" class="quiz-option-btn ${cls}" data-quiz-opt="${idx}">${'ABC'[idx]}. ${esc(opt)}</button>`;
                      }).join('')}
                    </div>
                    <div class="quiz-feedback" aria-live="polite">
                      ${quizSelected === null ? '' : esc(quizSelected === q.correct ? U.pickLocalized(q.correctFeedback || ['Wonderful! Correct answer.', 'सही उत्तर!'], lang) : U.pickLocalized(q.tryAgainFeedback || ['Let us revisit our story and try once more.', 'फिर से प्रयास करें।'], lang))}
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }

      // Default: split-editorial (alternates image side based on sceneIdx parity)
      const reversed = currentItem.sceneIdx % 2 === 1 ? 'is-reversed' : '';
      return `
        <div class="scene-stage ${reversed}" data-layout="split-editorial">
          ${renderMediaBlock(scene.mediaId || 'hero', { caption, videoUrl: scene.videoUrl })}
          ${renderTeleprompterColumn(currentItem, chapter)}
        </div>
      `;
    }

    function renderSettingsDrawer() {
      const langs = getAvailableLanguages();
      const studentNames = getRawStudentNames(region.id);
      const chapter = region.chapters[studentIdx];
      const activeProfile = prefs.musicProfileByRegion[region.id] || A.getRegionProfileKey(region.id);

      const tabs = [
        ['language', 'Language'],
        ['narration', 'Narration'],
        ['music', 'Background Music'],
        ['video', 'Video'],
        ['story', 'Story & Captions'],
        ['playback', 'Playback'],
        ['display', 'Display'],
        ['students', 'Student Management'],
        ['sources', 'Sources & Credits']
      ];

      let bodyHtml = '';
      if (activeSettingsTab === 'language') {
        bodyHtml = `
          <div class="setting-row">
            <div class="setting-label">Presentation Language (Default: English)</div>
            <div class="setting-hint">Changing language updates all story passages, poems, titles, captions, and narration immediately while keeping your exact place.</div>
            <div class="setting-pills">
              ${langs.map(l => `
                <button type="button" class="setting-pill ${lang === l.code ? 'is-active' : ''}" data-set-lang="${esc(l.code)}">${esc(l.label)}</button>
              `).join('')}
            </div>
          </div>
          <div class="source-credit-card">
            <strong>Language Review Note:</strong> ${esc(region.languageReviewNote || 'English, Hindi, and regional scripts are provided for classroom storytelling. Have a teacher or native speaker review regional pronunciations before stage presentation.')}
          </div>
        `;
      } else if (activeSettingsTab === 'narration') {
        const voiceCheck = A.getBestVoice(getActiveLocaleCode(), prefs.voiceGender);
        bodyHtml = `
          <div class="setting-row-inline">
            <div>
              <div class="setting-label">Voice Narration</div>
              <div class="setting-hint">Starts OFF so students speak live without interruption.</div>
            </div>
            <button type="button" class="setting-pill ${prefs.audioEnabled ? 'is-active' : ''}" id="set-audio-toggle">${prefs.audioEnabled ? 'Audio ON' : 'Audio OFF'}</button>
          </div>
          <div class="setting-row">
            <div class="setting-label">Voice Preference</div>
            <div class="setting-pills">
              <button type="button" class="setting-pill ${prefs.voiceGender === 'female' ? 'is-active' : ''}" data-set-gender="female">Indian Female</button>
              <button type="button" class="setting-pill ${prefs.voiceGender === 'male' ? 'is-active' : ''}" data-set-gender="male">Indian Male</button>
            </div>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Voice Preview (${esc(getActiveLocaleCode())})</div>
            <button type="button" class="setting-pill" id="btn-voice-preview">Test Voice Sample</button>
          </div>
          <div class="source-credit-card" id="voice-status-box">
            <strong>Status:</strong> ${esc(voiceStatusMsg || voiceCheck.fallbackReason)}
          </div>
          <div class="setting-row">
            <div class="setting-label">Narration Speed: ${prefs.narrationRate.toFixed(2)}x</div>
            <input type="range" min="0.7" max="1.3" step="0.05" value="${prefs.narrationRate}" id="set-narration-rate">
          </div>
          <div class="setting-row">
            <div class="setting-label">Narration Volume: ${Math.round(prefs.narrationVolume * 100)}%</div>
            <input type="range" min="0" max="1" step="0.05" value="${prefs.narrationVolume}" id="set-narration-vol">
          </div>
        `;
      } else if (activeSettingsTab === 'music') {
        bodyHtml = `
          <div class="setting-row-inline">
            <div>
              <div class="setting-label">Background Cultural Music</div>
              <div class="setting-hint">Gentle synthesized regional texture (OFF by default).</div>
            </div>
            <button type="button" class="setting-pill ${prefs.musicEnabled ? 'is-active' : ''}" id="set-music-toggle">${prefs.musicEnabled ? 'Music ON' : 'Music OFF'}</button>
          </div>
          <div class="setting-row">
            <div class="setting-label">Regional Musical Style</div>
            <select class="setting-select" id="set-music-profile">
              ${Object.entries(A.MUSIC_PROFILES).map(([k, p]) => `
                <option value="${esc(k)}" ${activeProfile === k ? 'selected' : ''}>${esc(p.label)}</option>
              `).join('')}
            </select>
          </div>
          <div class="setting-row">
            <div class="setting-label">Music Volume: ${Math.round(prefs.musicVolume * 100)}%</div>
            <input type="range" min="0" max="1" step="0.05" value="${prefs.musicVolume}" id="set-music-vol">
          </div>
          <div class="setting-row-inline">
            <div>
              <div class="setting-label">Automatic Volume Reduction</div>
              <div class="setting-hint">Softens background music automatically while narration plays.</div>
            </div>
            <button type="button" class="setting-pill ${prefs.musicAutoDuck ? 'is-active' : ''}" id="set-music-duck">${prefs.musicAutoDuck ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row">
            <div class="setting-label">Optional Local Audio File (Your Licensed Track)</div>
            <input type="file" accept="audio/*" id="set-custom-music-file" class="setting-input">
          </div>
        `;
      } else if (activeSettingsTab === 'video') {
        bodyHtml = `
          <div class="setting-row-inline">
            <div class="setting-label">Scene Video Playback (When Available)</div>
            <button type="button" class="setting-pill ${prefs.videoEnabled ? 'is-active' : ''}" id="set-video-toggle">${prefs.videoEnabled ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Autoplay Scene Clips</div>
            <button type="button" class="setting-pill ${prefs.videoAutoplay ? 'is-active' : ''}" id="set-video-autoplay">${prefs.videoAutoplay ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Mute Video Audio Track</div>
            <button type="button" class="setting-pill ${prefs.videoMuted ? 'is-active' : ''}" id="set-video-muted">${prefs.videoMuted ? 'Muted' : 'Unmuted'}</button>
          </div>
          <div class="source-credit-card">Note: Regional photography is active across all scenes; video clips are optional and only appear for scenes that include verified licensed video files.</div>
        `;
      } else if (activeSettingsTab === 'story') {
        bodyHtml = `
          <div class="setting-row">
            <div class="setting-label">Teleprompter Auto-Scroll Speed: ${prefs.scrollSpeedSec.toFixed(1)}s per line</div>
            <input type="range" min="2.5" max="9" step="0.5" value="${prefs.scrollSpeedSec}" id="set-scroll-speed">
          </div>
          <div class="setting-row">
            <div class="setting-label">Teleprompter Text Size</div>
            <div class="setting-pills">
              ${[['sm', 'Compact'], ['md', 'Standard'], ['lg', 'Large'], ['xl', 'Auditorium XL']].map(([k, lbl]) => `
                <button type="button" class="setting-pill ${prefs.textSize === k ? 'is-active' : ''}" data-set-size="${k}">${lbl}</button>
              `).join('')}
            </div>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Live Caption Bar</div>
            <button type="button" class="setting-pill ${prefs.captionsEnabled ? 'is-active' : ''}" id="set-captions-toggle">${prefs.captionsEnabled ? 'Visible' : 'Hidden'}</button>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Highlighted Active Line</div>
            <button type="button" class="setting-pill ${prefs.highlightReading ? 'is-active' : ''}" id="set-highlight-toggle">${prefs.highlightReading ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Static Reading Mode (Disable Scroll)</div>
            <button type="button" class="setting-pill ${prefs.staticReading ? 'is-active' : ''}" id="set-static-toggle">${prefs.staticReading ? 'Static' : 'Scrolling'}</button>
          </div>
        `;
      } else if (activeSettingsTab === 'playback') {
        bodyHtml = `
          <div class="setting-row">
            <div class="setting-label">Reading Mode</div>
            <div class="setting-pills">
              <button type="button" class="setting-pill ${!prefs.autoNarrationMode && !prefs.autoScroll ? 'is-active' : ''}" id="mode-manual">Manual Stage Mode</button>
              <button type="button" class="setting-pill ${prefs.autoScroll && !prefs.autoNarrationMode ? 'is-active' : ''}" id="mode-autoscroll">Auto-Scroll</button>
              <button type="button" class="setting-pill ${prefs.autoNarrationMode ? 'is-active' : ''}" id="mode-autonarrate">Synchronized Auto-Narration</button>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Select Student Chapter (1–5)</div>
            <div class="setting-pills">
              ${[0, 1, 2, 3, 4].map(i => `
                <button type="button" class="setting-pill ${studentIdx === i ? 'is-active' : ''}" data-jump-student="${i}">Student ${i + 1}</button>
              `).join('')}
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Jump to Scene in Current Chapter</div>
            <div class="setting-pills">
              ${chapter.scenes.map((sc, si) => `
                <button type="button" class="setting-pill ${(timeline[sentenceCursor]?.sceneIdx ?? 0) === si ? 'is-active' : ''}" data-jump-scene="${si}">${si + 1}. ${esc(U.pickLocalized(sc.title, lang))}</button>
              `).join('')}
            </div>
          </div>
          <div class="setting-pills">
            <button type="button" class="setting-pill" id="set-replay-scene">Replay Scene</button>
            <button type="button" class="setting-pill" id="set-go-home">Return to India Map</button>
          </div>
        `;
      } else if (activeSettingsTab === 'display') {
        bodyHtml = `
          <div class="setting-row-inline">
            <div class="setting-label">Auditorium Fullscreen (Key: F)</div>
            <button type="button" class="setting-pill" id="set-fullscreen-btn">${document.fullscreenElement ? 'Exit Fullscreen' : 'Enter Fullscreen'}</button>
          </div>
          <div class="setting-row-inline">
            <div class="setting-label">Reduced Motion</div>
            <button type="button" class="setting-pill ${prefs.reducedMotion ? 'is-active' : ''}" id="set-reduced-motion">${prefs.reducedMotion ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row">
            <div class="setting-label">Projector 16:9 Canvas Scaling</div>
            <div class="setting-pills">
              <button type="button" class="setting-pill ${prefs.scaleMode === 'fit' ? 'is-active' : ''}" data-set-scale="fit">Fit 16:9 (Safe Letterbox)</button>
              <button type="button" class="setting-pill ${prefs.scaleMode === 'fill' ? 'is-active' : ''}" data-set-scale="fill">Fill Screen</button>
            </div>
          </div>
        `;
      } else if (activeSettingsTab === 'students') {
        const chapterLabels = [
          'Student 1 — Beginning of Story',
          'Student 2 — People & Traditions',
          'Student 3 — Rhythm of Culture',
          'Student 4 — Journey Through Time',
          'Student 5 — Taste, Pride & Future'
        ];
        bodyHtml = `
          <div class="setting-hint">Student names are stored only in this browser (never published to the repository).</div>
          ${[0, 1, 2, 3, 4].map(i => `
            <div class="setting-row">
              <label class="setting-label" for="stu-name-${i}">${chapterLabels[i]}</label>
              <input type="text" id="stu-name-${i}" class="setting-input" value="${esc(studentNames[i])}" placeholder="Enter student ${i + 1} name">
            </div>
          `).join('')}
          <div class="setting-pills">
            <button type="button" class="setting-pill is-active" id="btn-save-students">Save Student Names</button>
            <button type="button" class="setting-pill" id="btn-preview-credits">Preview Final Credits</button>
            <button type="button" class="setting-pill" id="btn-reset-prefs">Reset Preferences</button>
          </div>
        `;
      } else if (activeSettingsTab === 'sources') {
        const cachedCount = mediaList.filter(m => m.cached !== false).length;
        bodyHtml = `
          <div class="source-credit-card">
            <strong>Cultural Research &amp; Story Notes:</strong> ${esc(region.sourcesNote || 'Facts curated from official state portals, Ministry of Culture / Incredible India resources, and UNESCO World Heritage documentation.')}
            ${Array.isArray(region.sources) ? `<div style="margin-top:6px;">${region.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`).join(' · ')}</div>` : ''}
          </div>
          <div class="source-credit-card">
            <strong>Audio &amp; Music:</strong> Regional instrumental background is synthesized locally in the browser via Web Audio API. Narration uses local MP3 tracks when provided or device speech synthesis. No unverified recordings are claimed.
          </div>
          <div class="source-credit-card">
            <strong>Photography (${mediaList.length} verified assets, ${cachedCount} local-ready):</strong>
            <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
              ${mediaList.map(m => `
                <div>
                  <a href="${esc(m.source)}" target="_blank" rel="noopener noreferrer">${esc(m.alt || m.file)}</a>
                  — ${esc(m.author)} · <a href="${esc(m.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.license)}</a>
                </div>
              `).join('') || '<div>Bespoke regional SVG illustrations active (no external photos configured).</div>'}
            </div>
          </div>
        `;
      }

      return `
        <div class="settings-backdrop" id="settings-backdrop" ${settingsOpen ? '' : 'hidden'}>
          <section class="settings-drawer" role="dialog" aria-modal="true" aria-label="Presentation Settings">
            <div class="settings-header">
              <h2>Presentation Settings · ${esc(region.name)}</h2>
              <button type="button" class="settings-close-btn" id="btn-close-settings">Close (Esc)</button>
            </div>
            <div class="settings-body">
              <nav class="settings-nav" aria-label="Settings Categories">
                ${tabs.map(([id, label]) => `
                  <button type="button" class="settings-tab-btn ${activeSettingsTab === id ? 'is-active' : ''}" data-set-tab="${id}">${label}</button>
                `).join('')}
              </nav>
              <div class="settings-content">${bodyHtml}</div>
            </div>
          </section>
        </div>
      `;
    }

    function applyThemeVariables() {
      const [cBase, cGold, cAccent] = region.colors;
      root.style.setProperty('--s-base', '#' + cBase);
      root.style.setProperty('--s-gold', '#' + cGold);
      root.style.setProperty('--s-accent', '#' + cAccent);
      root.style.setProperty('--s-deep', `color-mix(in srgb, #${cBase} 45%, #070b0e)`);
    }

    function applyStageScale() {
      const frame = document.getElementById('stage-frame');
      if (!frame) return;
      const res = U.computeStageScale(window.innerWidth, window.innerHeight, prefs.scaleMode);
      frame.style.transform = `translate(-50%, -50%) scale(${res.scale})`;
    }

    function centerActiveSentence() {
      if (prefs.staticReading) return;
      const vp = document.getElementById('tp-viewport');
      const track = document.getElementById('tp-track');
      const activeEl = track?.querySelector(`.tp-sentence[data-tp-idx="${sentenceCursor}"]`);
      if (!vp || !track || !activeEl) return;
      const vpH = vp.clientHeight;
      const targetTop = activeEl.offsetTop - vpH * 0.34 + activeEl.offsetHeight * 0.5;
      const maxScroll = Math.max(0, track.scrollHeight - vpH);
      const offset = Math.max(0, Math.min(maxScroll, targetTop));
      track.style.transform = `translateY(${-offset}px)`;
    }

    function clearAutoTimers() {
      clearTimeout(autoScrollTimer);
      autoScrollTimer = null;
    }

    function scheduleAutoAdvance() {
      clearAutoTimers();
      if (settingsOpen) return;

      if (prefs.autoNarrationMode && prefs.audioEnabled) {
        const item = timeline[sentenceCursor];
        if (!item) return;
        const locale = getActiveLocaleCode();
        const slug = region.slug || '';
        const mp3Url = slug ? `audio/${lang}/${prefs.voiceGender}/chapter-${studentIdx + 1}.mp3` : null;
        A.speakSentence(item.text, locale, {
          rate: prefs.narrationRate,
          volume: prefs.narrationVolume,
          gender: prefs.voiceGender,
          mp3Url: null, // Use synthesis unless prerecorded sentence audio is configured
          onStatus: (msg) => { voiceStatusMsg = msg; },
          onDone: () => {
            if (!prefs.autoNarrationMode || settingsOpen) return;
            if (sentenceCursor < timeline.length - 1) {
              sentenceCursor++;
              renderStage(true);
            } else if (studentIdx < 4) {
              studentIdx++;
              quizSelected = null;
              rebuildTimeline(false);
              renderStage(true);
            } else {
              prefs.autoNarrationMode = false;
              savePrefs();
              renderStage(false);
            }
          }
        });
        return;
      }

      if (prefs.audioEnabled && !prefs.autoNarrationMode) {
        const item = timeline[sentenceCursor];
        if (item) {
          A.speakSentence(item.text, getActiveLocaleCode(), {
            rate: prefs.narrationRate,
            volume: prefs.narrationVolume,
            gender: prefs.voiceGender,
            onStatus: (msg) => { voiceStatusMsg = msg; }
          });
        }
      }

      if (prefs.autoScroll) {
        const item = timeline[sentenceCursor];
        const words = (item?.text || '').split(/\s+/).length;
        const delayMs = Math.max(2400, Math.round((prefs.scrollSpeedSec * 1000) * (Math.max(8, words) / 14)));
        autoScrollTimer = setTimeout(() => {
          if (!prefs.autoScroll || settingsOpen) return;
          if (sentenceCursor < timeline.length - 1) {
            sentenceCursor++;
            renderStage(true);
          } else {
            prefs.autoScroll = false;
            savePrefs();
            renderStage(false);
          }
        }, delayMs);
      }
    }

    function stepSentence(delta) {
      A.stopNarration();
      clearAutoTimers();
      const res = U.computeNextStep(sentenceCursor, timeline.length, delta);
      if (res.type === 'same-chapter') {
        sentenceCursor = res.index;
        renderStage(true);
      } else if (res.type === 'next-chapter' && studentIdx < 4) {
        studentIdx++;
        quizSelected = null;
        rebuildTimeline(false);
        renderStage(true);
      } else if (res.type === 'prev-chapter' && studentIdx > 0) {
        studentIdx--;
        quizSelected = null;
        rebuildTimeline(false);
        sentenceCursor = Math.max(0, timeline.length - 1);
        renderStage(true);
      }
    }

    function jumpToStudent(idx) {
      A.stopNarration();
      clearAutoTimers();
      studentIdx = Math.max(0, Math.min(4, idx));
      quizSelected = null;
      rebuildTimeline(false);
      renderStage(true);
    }

    function renderStage(triggerAudioAndScroll = false) {
      const chapter = region.chapters[studentIdx];
      if (!timeline.length) rebuildTimeline(false);
      sentenceCursor = U.clampIndex(sentenceCursor, timeline.length);
      const currentItem = timeline[sentenceCursor];
      const studentNames = getStudentNames(region.id);
      const showCaptions = prefs.captionsEnabled && (prefs.audioEnabled || prefs.autoNarrationMode);

      root.innerHTML = `
        <div id="stage-viewport" class="${prefs.reducedMotion ? 'is-reduced-motion' : ''}">
          <div id="stage-frame" data-text-size="${esc(prefs.textSize)}">
            <div class="stage-ambient" data-fx="${esc(region.fx || 'spark')}">${renderAmbientParticles()}</div>
            <div id="cultural-border">${buildCulturalBorderSvg()}</div>

            <div class="stage-inner">
              <header class="stage-header">
                <div class="stage-identity">
                  <span class="stage-region-name">${esc(U.pickLocalized(region.nameLocalized || region.name, lang))}</span>
                  <span class="stage-chapter-meta">
                    Student ${studentIdx + 1} of 5 · <strong>${esc(studentNames[studentIdx])}</strong> · ${esc(U.pickLocalized(chapter.title, lang))}
                  </span>
                </div>

                <div class="stage-top-right">
                  <nav class="student-dots" aria-label="Select Student Storyteller 1 to 5">
                    ${[0, 1, 2, 3, 4].map(i => `
                      <button type="button" class="student-dot ${studentIdx === i ? 'is-active' : ''}" data-student-dot="${i}" title="Student ${i + 1}: ${esc(studentNames[i])}">${i + 1}</button>
                    `).join('')}
                  </nav>
                  <button type="button" class="gear-btn" id="btn-open-settings" aria-label="Open Presentation Settings" title="Settings">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="3"></circle>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                  </button>
                </div>
              </header>

              ${renderSceneBody(chapter, currentItem)}
            </div>

            <div class="live-caption-bar" id="live-caption-bar" ${showCaptions ? '' : 'hidden'} aria-live="polite">
              ${esc(currentItem.text)}
            </div>

            ${renderSettingsDrawer()}
          </div>
        </div>
      `;

      applyStageScale();
      hydrateImages();
      centerActiveSentence();
      bindStageHandlers();

      if (triggerAudioAndScroll) {
        scheduleAutoAdvance();
      }
    }

    function bindStageHandlers() {
      document.querySelectorAll('[data-student-dot]').forEach(btn => {
        btn.onclick = () => jumpToStudent(Number(btn.dataset.studentDot));
      });

      document.querySelectorAll('[data-tp-idx]').forEach(el => {
        el.onclick = () => {
          A.stopNarration();
          clearAutoTimers();
          sentenceCursor = Number(el.dataset.tpIdx);
          renderStage(prefs.audioEnabled || prefs.autoScroll);
        };
      });

      const prevBtn = document.getElementById('btn-prev-line');
      if (prevBtn) prevBtn.onclick = () => stepSentence(-1);

      const nextBtn = document.getElementById('btn-next-line');
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (sentenceCursor >= timeline.length - 1 && studentIdx === 4) {
            A.stopNarration();
            A.stopMusic();
            location.href = '../../index.html' + (region.ut ? '?territories=1' : '');
            return;
          }
          stepSentence(1);
        };
      }

      const handoverBtn = document.getElementById('btn-next-student');
      if (handoverBtn) handoverBtn.onclick = () => jumpToStudent(studentIdx + 1);

      const playPauseBtn = document.getElementById('btn-play-pause');
      if (playPauseBtn) {
        playPauseBtn.onclick = () => {
          if (prefs.autoScroll || prefs.autoNarrationMode) {
            prefs.autoScroll = false;
            prefs.autoNarrationMode = false;
            A.stopNarration();
            clearAutoTimers();
          } else {
            prefs.autoScroll = true;
            if (prefs.audioEnabled) prefs.autoNarrationMode = true;
          }
          savePrefs();
          renderStage(prefs.autoScroll || prefs.autoNarrationMode);
        };
      }

      const replayBtn = document.getElementById('btn-replay-scene');
      if (replayBtn) {
        replayBtn.onclick = () => {
          const sceneIdx = timeline[sentenceCursor]?.sceneIdx ?? 0;
          const first = timeline.find(t => t.sceneIdx === sceneIdx);
          sentenceCursor = first ? first.index : 0;
          renderStage(prefs.audioEnabled || prefs.autoScroll || prefs.autoNarrationMode);
        };
      }

      const quizToggle = document.getElementById('btn-toggle-quiz');
      if (quizToggle) {
        quizToggle.onclick = () => { quizVisible = !quizVisible; renderStage(false); };
      }

      document.querySelectorAll('[data-quiz-opt]').forEach(btn => {
        btn.onclick = () => { quizSelected = Number(btn.dataset.quizOpt); renderStage(false); };
      });

      const openSettingsBtn = document.getElementById('btn-open-settings');
      if (openSettingsBtn) {
        openSettingsBtn.onclick = () => {
          settingsOpen = true;
          clearAutoTimers();
          renderStage(false);
        };
      }

      const backdrop = document.getElementById('settings-backdrop');
      if (backdrop) {
        backdrop.onclick = (e) => {
          if (e.target === backdrop) {
            settingsOpen = false;
            renderStage(false);
          }
        };
      }

      const closeBtn = document.getElementById('btn-close-settings');
      if (closeBtn) {
        closeBtn.onclick = () => { settingsOpen = false; renderStage(false); };
      }

      document.querySelectorAll('[data-set-tab]').forEach(btn => {
        btn.onclick = () => { activeSettingsTab = btn.dataset.setTab; renderStage(false); };
      });

      document.querySelectorAll('[data-set-lang]').forEach(btn => {
        btn.onclick = () => {
          A.stopNarration();
          lang = btn.dataset.setLang;
          rebuildTimeline(true);
          renderStage(prefs.audioEnabled);
        };
      });

      const audioToggle = document.getElementById('set-audio-toggle');
      if (audioToggle) {
        audioToggle.onclick = () => {
          prefs.audioEnabled = !prefs.audioEnabled;
          if (!prefs.audioEnabled) {
            A.stopNarration();
            prefs.autoNarrationMode = false;
          }
          savePrefs();
          renderStage(prefs.audioEnabled);
        };
      }

      document.querySelectorAll('[data-set-gender]').forEach(btn => {
        btn.onclick = () => {
          prefs.voiceGender = btn.dataset.setGender;
          A.setNarrationGender(prefs.voiceGender);
          savePrefs();
          renderStage(false);
        };
      });

      const previewBtn = document.getElementById('btn-voice-preview');
      if (previewBtn) {
        previewBtn.onclick = () => {
          const sample = timeline[0]?.text || `${region.roman}. Welcome to ${region.name}.`;
          A.speakSentence(sample, getActiveLocaleCode(), {
            rate: prefs.narrationRate,
            volume: prefs.narrationVolume,
            gender: prefs.voiceGender,
            onStatus: (msg) => {
              voiceStatusMsg = msg;
              const box = document.getElementById('voice-status-box');
              if (box) box.innerHTML = `<strong>Status:</strong> ${esc(msg)}`;
            }
          });
        };
      }

      const rateInput = document.getElementById('set-narration-rate');
      if (rateInput) {
        rateInput.oninput = (e) => {
          prefs.narrationRate = Number(e.target.value);
          A.setNarrationRate(prefs.narrationRate);
          savePrefs();
        };
      }

      const narVolInput = document.getElementById('set-narration-vol');
      if (narVolInput) {
        narVolInput.oninput = (e) => {
          prefs.narrationVolume = Number(e.target.value);
          A.setNarrationVolume(prefs.narrationVolume);
          savePrefs();
        };
      }

      const musicToggle = document.getElementById('set-music-toggle');
      if (musicToggle) {
        musicToggle.onclick = () => {
          prefs.musicEnabled = !prefs.musicEnabled;
          if (prefs.musicEnabled) {
            const prof = prefs.musicProfileByRegion[region.id] || A.getRegionProfileKey(region.id);
            A.setMusicVolume(prefs.musicVolume);
            A.setAutoDuck(prefs.musicAutoDuck);
            A.startMusic(region.id, prof);
          } else {
            A.stopMusic();
          }
          savePrefs();
          renderStage(false);
        };
      }

      const musicSelect = document.getElementById('set-music-profile');
      if (musicSelect) {
        musicSelect.onchange = (e) => {
          prefs.musicProfileByRegion[region.id] = e.target.value;
          savePrefs();
          if (prefs.musicEnabled) A.startMusic(region.id, e.target.value);
        };
      }

      const musicVol = document.getElementById('set-music-vol');
      if (musicVol) {
        musicVol.oninput = (e) => {
          prefs.musicVolume = Number(e.target.value);
          A.setMusicVolume(prefs.musicVolume);
          savePrefs();
        };
      }

      const musicDuck = document.getElementById('set-music-duck');
      if (musicDuck) {
        musicDuck.onclick = () => {
          prefs.musicAutoDuck = !prefs.musicAutoDuck;
          A.setAutoDuck(prefs.musicAutoDuck);
          savePrefs();
          renderStage(false);
        };
      }

      const customMusicFile = document.getElementById('set-custom-music-file');
      if (customMusicFile) {
        customMusicFile.onchange = (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          A.setCustomMusicUrl(URL.createObjectURL(f));
          if (prefs.musicEnabled) A.startMusic(region.id);
        };
      }

      const videoToggle = document.getElementById('set-video-toggle');
      if (videoToggle) videoToggle.onclick = () => { prefs.videoEnabled = !prefs.videoEnabled; savePrefs(); renderStage(false); };

      const videoAuto = document.getElementById('set-video-autoplay');
      if (videoAuto) videoAuto.onclick = () => { prefs.videoAutoplay = !prefs.videoAutoplay; savePrefs(); renderStage(false); };

      const videoMute = document.getElementById('set-video-muted');
      if (videoMute) videoMute.onclick = () => { prefs.videoMuted = !prefs.videoMuted; savePrefs(); renderStage(false); };

      const scrollSpeed = document.getElementById('set-scroll-speed');
      if (scrollSpeed) scrollSpeed.oninput = (e) => { prefs.scrollSpeedSec = Number(e.target.value); savePrefs(); };

      document.querySelectorAll('[data-set-size]').forEach(btn => {
        btn.onclick = () => { prefs.textSize = btn.dataset.setSize; savePrefs(); renderStage(false); };
      });

      const capToggle = document.getElementById('set-captions-toggle');
      if (capToggle) capToggle.onclick = () => { prefs.captionsEnabled = !prefs.captionsEnabled; savePrefs(); renderStage(false); };

      const hiToggle = document.getElementById('set-highlight-toggle');
      if (hiToggle) hiToggle.onclick = () => { prefs.highlightReading = !prefs.highlightReading; savePrefs(); renderStage(false); };

      const staticToggle = document.getElementById('set-static-toggle');
      if (staticToggle) staticToggle.onclick = () => { prefs.staticReading = !prefs.staticReading; savePrefs(); renderStage(false); };

      const modeManual = document.getElementById('mode-manual');
      if (modeManual) modeManual.onclick = () => {
        prefs.autoScroll = false; prefs.autoNarrationMode = false; A.stopNarration(); clearAutoTimers(); savePrefs(); renderStage(false);
      };

      const modeAutoScroll = document.getElementById('mode-autoscroll');
      if (modeAutoScroll) modeAutoScroll.onclick = () => {
        prefs.autoScroll = true; prefs.autoNarrationMode = false; savePrefs(); settingsOpen = false; renderStage(true);
      };

      const modeAutoNarrate = document.getElementById('mode-autonarrate');
      if (modeAutoNarrate) modeAutoNarrate.onclick = () => {
        prefs.audioEnabled = true; prefs.autoNarrationMode = true; prefs.autoScroll = false; savePrefs(); settingsOpen = false; renderStage(true);
      };

      document.querySelectorAll('[data-jump-student]').forEach(btn => {
        btn.onclick = () => { settingsOpen = false; jumpToStudent(Number(btn.dataset.jumpStudent)); };
      });

      document.querySelectorAll('[data-jump-scene]').forEach(btn => {
        btn.onclick = () => {
          const target = timeline.find(t => t.sceneIdx === Number(btn.dataset.jumpScene));
          sentenceCursor = target ? target.index : 0;
          settingsOpen = false;
          renderStage(prefs.audioEnabled || prefs.autoScroll);
        };
      });

      const setReplay = document.getElementById('set-replay-scene');
      if (setReplay) setReplay.onclick = () => {
        const sIdx = timeline[sentenceCursor]?.sceneIdx ?? 0;
        const first = timeline.find(t => t.sceneIdx === sIdx);
        sentenceCursor = first ? first.index : 0;
        settingsOpen = false;
        renderStage(prefs.audioEnabled || prefs.autoScroll);
      };

      const setHome = document.getElementById('set-go-home');
      if (setHome) setHome.onclick = () => {
        A.stopNarration(); A.stopMusic();
        location.href = '../../index.html' + (region.ut ? '?territories=1' : '');
      };

      const fsBtn = document.getElementById('set-fullscreen-btn');
      if (fsBtn) fsBtn.onclick = toggleFullscreen;

      const rmBtn = document.getElementById('set-reduced-motion');
      if (rmBtn) rmBtn.onclick = () => { prefs.reducedMotion = !prefs.reducedMotion; savePrefs(); renderStage(false); };

      document.querySelectorAll('[data-set-scale]').forEach(btn => {
        btn.onclick = () => { prefs.scaleMode = btn.dataset.setScale; savePrefs(); applyStageScale(); renderStage(false); };
      });

      const saveStuBtn = document.getElementById('btn-save-students');
      if (saveStuBtn) {
        saveStuBtn.onclick = () => {
          prefs.names[region.id] = [0, 1, 2, 3, 4].map(i => (document.getElementById(`stu-name-${i}`)?.value || '').trim());
          savePrefs();
          settingsOpen = false;
          renderStage(false);
        };
      }

      const previewCredBtn = document.getElementById('btn-preview-credits');
      if (previewCredBtn) {
        previewCredBtn.onclick = () => {
          prefs.names[region.id] = [0, 1, 2, 3, 4].map(i => (document.getElementById(`stu-name-${i}`)?.value || '').trim());
          savePrefs();
          settingsOpen = false;
          studentIdx = 4;
          rebuildTimeline(false);
          sentenceCursor = Math.max(0, timeline.length - 1);
          renderStage(false);
        };
      }

      const resetPrefsBtn = document.getElementById('btn-reset-prefs');
      if (resetPrefsBtn) {
        resetPrefsBtn.onclick = () => {
          A.stopNarration();
          A.stopMusic();
          clearAutoTimers();
          prefs = { ...DEFAULT_PREFS, names: { ...prefs.names }, musicProfileByRegion: {} };
          savePrefs();
          lang = 'en';
          rebuildTimeline(true);
          renderStage(false);
        };
      }
    }

    async function toggleFullscreen() {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {}
    }

    window.addEventListener('resize', applyStageScale);
    window.addEventListener('pagehide', () => { A.stopNarration(); A.stopMusic(); clearAutoTimers(); });

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'Escape') {
        if (settingsOpen) { settingsOpen = false; renderStage(false); return; }
        A.stopNarration(); A.stopMusic();
        location.href = '../../index.html' + (region.ut ? '?territories=1' : '');
        return;
      }
      if (settingsOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (e.shiftKey) {
          const curScene = timeline[sentenceCursor]?.sceneIdx ?? 0;
          const nextSceneFirst = timeline.find(t => t.sceneIdx === curScene + 1);
          if (nextSceneFirst) { sentenceCursor = nextSceneFirst.index; renderStage(prefs.audioEnabled); }
          else if (studentIdx < 4) jumpToStudent(studentIdx + 1);
        } else {
          stepSentence(1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (e.shiftKey) {
          const curScene = timeline[sentenceCursor]?.sceneIdx ?? 0;
          const prevSceneFirst = timeline.find(t => t.sceneIdx === Math.max(0, curScene - 1));
          if (prevSceneFirst) { sentenceCursor = prevSceneFirst.index; renderStage(prefs.audioEnabled); }
          else if (studentIdx > 0) jumpToStudent(studentIdx - 1);
        } else {
          stepSentence(-1);
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        const playBtn = document.getElementById('btn-play-pause');
        if (playBtn) playBtn.click();
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        jumpToStudent(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'r') {
        const rep = document.getElementById('btn-replay-scene');
        if (rep) rep.click();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'm') {
        prefs.audioEnabled = !prefs.audioEnabled;
        if (!prefs.audioEnabled) { A.stopNarration(); prefs.autoNarrationMode = false; }
        savePrefs();
        renderStage(prefs.audioEnabled);
      }
    });

    applyThemeVariables();
    rebuildTimeline(false);
    renderStage(false);
  }

  if (window.INDIA_STATE_PAGE) {
    initStage();
  } else {
    initHome();
  }
})();
