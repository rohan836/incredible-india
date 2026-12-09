# Changelog

## 2026-12-09 — Cinematic Cultural Storytelling Upgrade (5-Student Model)

- Transformed all **28 States** and **8 Union Territories** (36 regions total) from static 6-slide summaries into **180 five-student storytelling chapters** (5 chapters per region) with natural scene progressions, opening/closing poetry, stage costume callouts, handovers on Chapters 1–4, audience reflection quiz, and five-student *Presented By* credits.
- Built the clickable India SVG map (`assets/india-map.js`, CC BY-SA 4.0 adapted geometry) with regional previews, search, and State/UT toggle on the national home page.
- Cached **218 curated Wikimedia Commons photographs** locally (`media/*.jpg` + `media.js` provenance manifests) across all 36 regions with local-first loading and regional SVG fallbacks.
- Created a proportional `1920 × 1080` projector storytelling engine (`assets/presentation.js`, `assets/presentation.css`, `assets/story-utils.js`, `assets/audio-music.js`) with an upward-scrolling teleprompter, active sentence highlight, culturally patterned borders, and a minimal upper-right 9-category Settings Gear drawer.
- Completed full English, Hindi, and regional language prose across all 36 regions without resetting chapter position on language change.
- Updated `scripts/validate.mjs` and added pure-logic unit tests in `scripts/engine.test.mjs`.

## 2026-12-09 — Agent instruction consolidation

- Retain only root AGENTS.md for coding-agent instructions; remove redundant agent-specific and nested files.
- Keep regional READMEs and project reference documentation unchanged.

## 2026-12-09 — Baseline

- Split original presentation into 28 state and 8 UT folders, with individual HTML, data and README files.
- Extracted shared CSS, catalog and presentation engine.
- Added multi-agent guidance, project docs and validator.
