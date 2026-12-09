# Architecture

Static HTML/CSS/JavaScript with no production dependencies. This deliberately avoids a framework migration during setup.

- index.html loads assets/catalog.js and shared engine; region tabs and search link to a child index.html.
- Each child HTML loads state.js and ../../assets/presentation.js and presentation.css. Classic scripts work from file:// without fetch or a build server. State script declares const DATA with exactly one object; catalog DATA has navigation fields only.
- Shared engine owns six layouts, controls, theme, facts, quiz, narration, settings and local preferences. State entry starts at slide 1. Home cancels narration and returns to root. Fullscreen may need to be re-entered across page navigation.
- IDs 0–35 are stable. Use lowercase kebab-case paths. Catalog fields: id, name, ut, region, colors, path. Content fields: id, name, ut, region, capital, languages, greeting, roman, tagline, colors (three six-digit hex values without #), motif, women, men, festivals, dance, craft, music, places (name/description pairs), food, product, person, quiz (question, options, correct zero-based index).
- Names, user-selected images, reviewed local translation overrides and motion preferences use browser localStorage where supported. file:// behavior may vary; use localhost for consistent same-origin storage.
- No backend, keys or external packages. Optional source links and device voices can need network. Local music can be selected in settings.
- Future assets live inside each region or assets/ for shared files; record author, licence, URL and attribution in ASSET_CREDITS.md.
- A future PWA must be tested under repository base path; do not require service workers for opening extracted files.
