# Roadmap

## Shipped cinematic storytelling upgrade
- 36 independent regional pages (28 states + 8 Union Territories), 5 student chapters each (**180 major storytelling chapters** total), with handovers on Chapters 1–4 and five-student credits + optional reflection quiz on Chapter 5.
- Interactive clickable India SVG map (`assets/india-map.js`) with search, State/UT toggle, keyboard support, and preview bar.
- **218 locally cached Wikimedia Commons photographs** across all 36 regions (`media/*.jpg` + `media.js` provenance tables) with local-first loading and SVG fallback.
- Fixed `1920 × 1080` proportional projector stage (`16:9`), upward-scrolling teleprompter with active sentence glow, 9-category minimal upper-right Settings Gear drawer, and editable local presenter names.
- Full English, Hindi, and regional language content per region preserving chapter and sentence position across language switches.
- Optional Web Speech narration and Web Audio folk synthesis (both OFF by default, with auto-ducking and cancellation on slide/home switches).
- Structural validator (`scripts/validate.mjs`) and unit test suite (`scripts/engine.test.mjs`).

## Priority next steps & review
- Native-speaker and school teacher review of every region's cultural facts, Hindi translations, and regional script passages (`languageReviewNote` recorded per region).
- Optional studio/community prerecorded narration and authentic regional folk instrumental MP3 tracks for offline playback on devices lacking Indian SpeechSynthesis voices.
- Optional bundling of local font WOFF2 files inside `assets/fonts/` for strict air-gapped classrooms without internet access.
- Real classroom auditorium rehearsal across projectors and school tablets.
