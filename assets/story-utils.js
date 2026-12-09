/* Pure layout, sentence-splitting, timeline, and audio math helpers.
 * Compatible with classic <script> browser loading and Node.js testing.
 */
(function (root) {
  'use strict';

  function computeStageScale(viewportWidth, viewportHeight, mode) {
    const vw = Math.max(320, Number(viewportWidth) || 1920);
    const vh = Math.max(240, Number(viewportHeight) || 1080);
    const rx = vw / 1920;
    const ry = vh / 1080;
    const scale = mode === 'fill' ? Math.max(rx, ry) : Math.min(rx, ry);
    return {
      scale: Number(scale.toFixed(6)),
      width: Math.round(1920 * scale),
      height: Math.round(1080 * scale),
      letterboxed: Math.abs(rx - ry) > 0.01
    };
  }

  function splitSentences(text) {
    const cleaned = String(text || '').replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    // Protect common abbreviations and single-letter initials like Dr., St., P. T. Usha, Dr. T. Ao
    const protectedText = cleaned
      .replace(/\b(Dr|Mr|Mrs|Ms|St|Prof|U\.S|U\.N|P\.T|T\.N)\./g, '$1\u0001')
      .replace(/\b([A-Z])\.\s+(?=[A-Z])/g, '$1\u0001 ');
    const parts = protectedText.match(/[^.!?।\n]+(?:[.!?।]+["”’']*)?|[^.!?।\n]+$/g) || [cleaned];
    return parts
      .map(s => s.replace(/\u0001/g, '.').trim())
      .filter(Boolean);
  }

  function pickLocalized(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    if (Array.isArray(obj)) {
      const idx = lang === 'hi' ? 1 : lang === 'regional' ? 2 : 0;
      return obj[idx] || obj[0] || '';
    }
    return obj[lang] || obj.en || Object.values(obj)[0] || '';
  }

  function buildChapterTimeline(chapter, lang) {
    if (!chapter || !Array.isArray(chapter.scenes)) return [];
    const timeline = [];
    let globalIndex = 0;

    chapter.scenes.forEach((scene, sceneIdx) => {
      const title = pickLocalized(scene.title, lang);
      const prose = pickLocalized(scene.text, lang);
      const poem = scene.poem ? pickLocalized(scene.poem, lang) : '';
      const callouts = (scene.callouts || []).map(c => pickLocalized(c, lang)).filter(Boolean);

      if (poem) {
        const lines = poem.split('\n').map(l => l.trim()).filter(Boolean);
        lines.forEach((line, li) => {
          timeline.push({
            index: globalIndex++,
            sceneIdx,
            sceneTitle: title,
            layout: scene.layout || 'split-editorial',
            mediaId: scene.mediaId || 'hero',
            secondaryMediaIds: scene.secondaryMediaIds || [],
            videoUrl: scene.videoUrl || null,
            callouts,
            text: line,
            isPoem: true,
            isSceneStart: li === 0,
            isHandover: false
          });
        });
      }

      const sentences = splitSentences(prose);
      sentences.forEach((sentence, si) => {
        timeline.push({
          index: globalIndex++,
          sceneIdx,
          sceneTitle: title,
          layout: scene.layout || 'split-editorial',
          mediaId: scene.mediaId || 'hero',
          secondaryMediaIds: scene.secondaryMediaIds || [],
          videoUrl: scene.videoUrl || null,
          callouts,
          text: sentence,
          isPoem: false,
          isSceneStart: !poem && si === 0,
          isHandover: false
        });
      });
    });

    if (chapter.handover) {
      const handoverText = pickLocalized(chapter.handover, lang);
      if (handoverText) {
        const lastSceneIdx = Math.max(0, chapter.scenes.length - 1);
        const lastScene = chapter.scenes[lastSceneIdx] || {};
        timeline.push({
          index: globalIndex++,
          sceneIdx: lastSceneIdx,
          sceneTitle: pickLocalized(lastScene.title, lang),
          layout: lastScene.layout || 'split-editorial',
          mediaId: lastScene.mediaId || 'hero',
          secondaryMediaIds: lastScene.secondaryMediaIds || [],
          videoUrl: null,
          callouts: [],
          text: handoverText,
          isPoem: false,
          isSceneStart: false,
          isHandover: true
        });
      }
    }

    return timeline;
  }

  function clampIndex(idx, length) {
    if (!length || length <= 0) return 0;
    return Math.max(0, Math.min(length - 1, idx));
  }

  function computeNextStep(currentIdx, totalLength, delta) {
    const next = currentIdx + delta;
    if (next < 0) return { type: 'prev-chapter', index: 0 };
    if (next >= totalLength) return { type: 'next-chapter', index: Math.max(0, totalLength - 1) };
    return { type: 'same-chapter', index: next };
  }

  function computeDuckGain(musicVolume, isNarrating, autoDuck) {
    const base = Math.max(0, Math.min(1, Number(musicVolume) || 0)) * 0.22;
    return Number((isNarrating && autoDuck ? base * 0.28 : base).toFixed(5));
  }

  const api = {
    computeStageScale,
    splitSentences,
    pickLocalized,
    buildChapterTimeline,
    clampIndex,
    computeNextStep,
    computeDuckGain
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.INDIA_UTILS = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
