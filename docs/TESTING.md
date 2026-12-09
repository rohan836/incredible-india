# Testing

Run structural validation and pure-logic unit tests from the repository root (Node 20+, zero dependencies):

```bash
node scripts/validate.mjs
node --test scripts/engine.test.mjs
```

`scripts/validate.mjs` verifies JavaScript syntax across shared scripts, all 36 catalog entries (28 states + 8 UTs), 180 five-student storytelling chapters, 218 cached local photos (`> 5 KB` each + provenance fields), localized `[en, hi, regional]` titles/prose/poems/handovers, quiz structure, `README.md` sections (`## 1.`–`## 5.` + `## Photo credits`), and local asset links.

## Manual & Projector Checklist
Serve locally (`npm start` on port 3000 or `python3 -m http.server 8000`) and verify:
- National Home: search states (`Maharashtra`, `Punjab`, `Assam`, `Kerala`), switch to Union Territories (`Ladakh`, `Delhi`), hover/keyboard-navigate the SVG map, and open direct region URLs.
- Storytelling Stage: verify Student `1–5` navigation dots, scene progression, handover passages on Chapters 1–4, quiz feedback, and five-student *Presented By* credits on Chapter 5.
- Minimal Controls & Settings Drawer: verify the upper-right gear opens all 9 categories (*Language*, *Narration*, *Background Music*, *Video*, *Story & Captions*, *Playback*, *Display*, *Student Management*, *Sources & Credits*).
- Multilingual & Persistence: test switching English → Hindi → Regional mid-chapter without losing position; edit student presenter names and reload to confirm `localStorage` persistence (never commit real student names).
- Audio: confirm narration and background music start OFF; test narration cancellation on chapter change, mute, and Home return.
- Viewports: test `1920×1080`, `1280×720`, and `1024×768` with long Indian-script text and reduced motion enabled.
