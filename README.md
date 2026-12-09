# Incredible India — One Nation, Many Cultures

Interactive cultural showcase for Classes 5–7: 28 states, 8 Union Territories and 216 cultural slides. Each region has its own directory, HTML entry page, data and README. The shared runtime avoids duplicate code.

## Run
Download or clone the repository, extract the entire folder, and open `index.html` in Chrome or Edge. Alternatively, run `python -m http.server 8000` in the root and open http://localhost:8000/. Choose a region, then use arrow keys, F for fullscreen and Escape/Home to return. Core content works offline; source links and some device voices may need internet. Audio starts off.

Validate with `node scripts/validate.mjs` (Node 20+, no install needed).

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
- [AGENTS.md](AGENTS.md) — the single coding-agent instruction file for the entire repository. Ask any agent to read it before editing if it is not loaded automatically.
- [Project specification](docs/PROJECT_SPEC.md), [architecture](docs/ARCHITECTURE.md), [content guide](docs/CONTENT_GUIDE.md), [testing](docs/TESTING.md), [roadmap](docs/ROADMAP.md) and [asset credits](docs/ASSET_CREDITS.md).
- assets/ — shared CSS, JS, navigation catalog.
- scripts/validate.mjs — dependency-free checks.

## GitHub Pages
Repository Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save. .nojekyll and relative links are included. Open the URL shown after deployment succeeds. This does not itself enable Pages.

## Current limits
Inherited cultural draft requires teacher/source review. Home is a regional index, not official boundary map. Artwork is not photography. Complete multilingual content and bundled voice/music remain planned. Browser, projector and accessibility testing is required. Do not commit real student names. No project-wide licence chosen; see asset credits and roadmap.
