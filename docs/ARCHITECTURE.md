# Architecture

Static HTML5, CSS3, and modular Vanilla JavaScript with zero production build dependencies so every region works cleanly on GitHub Pages subpaths, Express/Node dev servers, or extracted offline folders.

- `index.html` loads `assets/catalog.js`, `assets/india-map.js`, `assets/story-utils.js`, `assets/audio-music.js`, `assets/presentation.css`, and `assets/presentation.js`, rendering the interactive India SVG map, preview bar, State/UT toggle, and search directory.
- Each region (`states/<slug>/index.html` or `union-territories/<slug>/index.html`) loads script-matched Google Fonts (with system fallbacks), `../../assets/india-map.js`, `../../assets/story-utils.js`, `../../assets/audio-music.js`, `./media.js`, `./state.js`, and `../../assets/presentation.js`.
- `assets/story-utils.js` exports pure helpers (`computeStageScale`, `splitSentences`, `pickLocalized`, `buildChapterTimeline`, `clampIndex`, `computeNextStep`, `computeDuckGain`) testable under Node (`scripts/engine.test.mjs`) as well as classic `<script>` browser tags.
- `assets/audio-music.js` handles Web Speech API narration (with gender-aware pitch/voice matching and auto-cancel on slide/language/home navigation) and an optional offline-capable Web Audio API regional folk music synthesizer with auto-ducking during speech. Both start OFF by default.
- Each regional `media.js` defines `window.REGION_MEDIA` pointing to cached `media/*.jpg` assets (with verified Wikimedia Commons `remote` URLs, creator, licence, and source metadata). Each `state.js` exports a single `DATA` record containing regional facts, localized labels, quiz data, and 5 `chapters` (`scenes`, `poem`, `callouts`, `handover`).
- Student presenter names, narration/music preferences, teleprompter pace/text size, and motion settings persist locally in browser `localStorage` (`indiaStoryPrefs_v2`) and are never committed to the repository.
