# Incredible India — Cinematic Cultural Storytelling

Interactive five-student cultural documentary experience for school students in Classes 5–7, designed for auditorium projectors across all **28 States** and **8 Union Territories** (**180 major storytelling chapters** total).

## Run & Validate
- Start the local Node server on port `3000` with `npm start` (or serve statically with `python3 -m http.server 8000`) and open `http://localhost:3000/`.
- Validate all 36 regions, 180 chapters, 218 cached photographs, and unit tests (Node 20+, zero external dependencies):
  ```bash
  node scripts/validate.mjs
  node --test scripts/engine.test.mjs
  ```
- On any region presentation, use the discreet `1–5` student dots (or arrow keys / Space) to move across chapters and lines, `F` for fullscreen, `Escape`/`Home` to return to the India map, and the single upper-right **Settings Gear** for languages (*English*, *Hindi*, *Regional*), optional narration, synthesized folk music, teleprompter pace, student names, and photo sources. Audio starts OFF by default.

## States (28)

- [Andhra Pradesh](states/andhra-pradesh/README.md) · [Presentation](states/andhra-pradesh/index.html)
- [Arunachal Pradesh](states/arunachal-pradesh/README.md) · [Presentation](states/arunachal-pradesh/index.html)
- [Assam](states/assam/README.md) · [Presentation](states/assam/index.html)
- [Bihar](states/bihar/README.md) · [Presentation](states/bihar/index.html)
- [Chhattisgarh](states/chhattisgarh/README.md) · [Presentation](states/chhattisgarh/index.html)
- [Goa](states/goa/README.md) · [Presentation](states/goa/index.html)
- [Gujarat](states/gujarat/README.md) · [Presentation](states/gujarat/index.html)
- [Haryana](states/haryana/README.md) · [Presentation](states/haryana/index.html)
- [Himachal Pradesh](states/himachal-pradesh/README.md) · [Presentation](states/himachal-pradesh/index.html)
- [Jharkhand](states/jharkhand/README.md) · [Presentation](states/jharkhand/index.html)
- [Karnataka](states/karnataka/README.md) · [Presentation](states/karnataka/index.html)
- [Kerala](states/kerala/README.md) · [Presentation](states/kerala/index.html)
- [Madhya Pradesh](states/madhya-pradesh/README.md) · [Presentation](states/madhya-pradesh/index.html)
- [Maharashtra](states/maharashtra/README.md) · [Presentation](states/maharashtra/index.html)
- [Manipur](states/manipur/README.md) · [Presentation](states/manipur/index.html)
- [Meghalaya](states/meghalaya/README.md) · [Presentation](states/meghalaya/index.html)
- [Mizoram](states/mizoram/README.md) · [Presentation](states/mizoram/index.html)
- [Nagaland](states/nagaland/README.md) · [Presentation](states/nagaland/index.html)
- [Odisha](states/odisha/README.md) · [Presentation](states/odisha/index.html)
- [Punjab](states/punjab/README.md) · [Presentation](states/punjab/index.html)
- [Rajasthan](states/rajasthan/README.md) · [Presentation](states/rajasthan/index.html)
- [Sikkim](states/sikkim/README.md) · [Presentation](states/sikkim/index.html)
- [Tamil Nadu](states/tamil-nadu/README.md) · [Presentation](states/tamil-nadu/index.html)
- [Telangana](states/telangana/README.md) · [Presentation](states/telangana/index.html)
- [Tripura](states/tripura/README.md) · [Presentation](states/tripura/index.html)
- [Uttar Pradesh](states/uttar-pradesh/README.md) · [Presentation](states/uttar-pradesh/index.html)
- [Uttarakhand](states/uttarakhand/README.md) · [Presentation](states/uttarakhand/index.html)
- [West Bengal](states/west-bengal/README.md) · [Presentation](states/west-bengal/index.html)

## Union Territories (8)

- [Andaman and Nicobar Islands](union-territories/andaman-and-nicobar-islands/README.md) · [Presentation](union-territories/andaman-and-nicobar-islands/index.html)
- [Chandigarh](union-territories/chandigarh/README.md) · [Presentation](union-territories/chandigarh/index.html)
- [Dadra and Nagar Haveli and Daman and Diu](union-territories/dadra-and-nagar-haveli-and-daman-and-diu/README.md) · [Presentation](union-territories/dadra-and-nagar-haveli-and-daman-and-diu/index.html)
- [Delhi](union-territories/delhi/README.md) · [Presentation](union-territories/delhi/index.html)
- [Jammu and Kashmir](union-territories/jammu-and-kashmir/README.md) · [Presentation](union-territories/jammu-and-kashmir/index.html)
- [Ladakh](union-territories/ladakh/README.md) · [Presentation](union-territories/ladakh/index.html)
- [Lakshadweep](union-territories/lakshadweep/README.md) · [Presentation](union-territories/lakshadweep/index.html)
- [Puducherry](union-territories/puducherry/README.md) · [Presentation](union-territories/puducherry/index.html)

## Project files
- [AGENTS.md](AGENTS.md) — single repository instruction file for coding agents.
- [Project specification](docs/PROJECT_SPEC.md), [architecture](docs/ARCHITECTURE.md), [content guide](docs/CONTENT_GUIDE.md), [testing](docs/TESTING.md), [roadmap](docs/ROADMAP.md), and [asset credits](docs/ASSET_CREDITS.md).
- `assets/` — shared CSS (`presentation.css`), storytelling engine (`presentation.js`, `story-utils.js`), audio/music controller (`audio-music.js`), India SVG atlas (`india-map.js`), and navigation catalog (`catalog.js`).
- `scripts/validate.mjs` & `scripts/engine.test.mjs` — structural validator and Node unit tests.

## Notes
Do not commit real student names (`localStorage` keeps presenter names local to the browser). Classroom teachers and native speakers should review regional translations and cultural pronunciations before live assembly events. See [asset credits](docs/ASSET_CREDITS.md) for photograph licences and map attribution.
