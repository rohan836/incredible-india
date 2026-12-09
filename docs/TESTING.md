# Testing

From root run `node scripts/validate.mjs` (Node 20+, no packages). It checks syntax, counts, IDs/paths, required files, catalog/content consistency, colours, quiz structure, README headings and local asset links. Passing does not prove cultural accuracy or browser behavior.

Serve `python -m http.server 8000`; visit http://localhost:8000/. Repeat from extracted offline folder.
- Search for Maharashtra, Punjab, Tamil Nadu and a northeastern state; switch to UTs; open a direct region URL.
- Check all six screens, Home/Escape, arrow keys, fullscreen, autoplay, landmarks, facts, attire and quiz answers.
- Enter dummy names; reload and check local persistence. Do not use real student names.
- Check English initial, Hindi labels, regional greeting and any reviewed translation overrides.
- Toggle narration, change slides and verify speech stops on mute/home. Check a device without Indian voices. Test optional music and reduced motion.
- Check 1280×720, 1920×1080 and 1024×768; long scripts, focus and clipping.
- Disconnect network; repeat. Optional source links and some voices may not work. Test local photos and fallback.
- Verify facts and licences with teachers before the event.

Report commands/results, browser/device, untested areas and remaining gaps.
