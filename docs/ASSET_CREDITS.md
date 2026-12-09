# Asset credits

## Photographs
All 36 states and Union Territories include curated Wikimedia Commons photographic manifests (`media.js`) and **218 locally cached `.jpg` photographs** stored inside each region's `media/` directory, with creator name, exact licence, licence URL, source link, and descriptive alt text recorded in each region's `README.md` (`## Photo credits`) and accessible live inside **Settings → Sources & Credits**. Every image loads local-first (`media/<id>.jpg`), falls back to its verified Wikimedia Commons URL if needed, and displays a clean regional SVG card if unavailable.

## Interactive India SVG Map
National SVG map geometry in `assets/india-map.js` is adapted from Wikimedia Commons open-licence Indian state/UT map geometry (CC BY-SA 4.0) with attribution and source link shown in the national home footer.

## Audio & Fonts
- Optional background music (`assets/audio-music.js`) uses original procedural Web Audio API synthesis tailored to each region's musical mood (starts OFF).
- Spoken narration uses the browser's built-in Web Speech API (`speechSynthesis`, starts OFF); availability of Indian-accent or regional voices depends on the user's device.
- Typography loads Google Fonts (`Cinzel`, `Playfair Display`, `Plus Jakarta Sans`, `Noto Sans Devanagari`, plus regional Indian scripts) with graceful system font stacks for offline fallback.

No project-wide repository licence has been chosen by the owner; ask before adding one.
