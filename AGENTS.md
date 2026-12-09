# AGENTS.md — Incredible India

## Single source of agent instructions
This root AGENTS.md applies to the entire repository and every coding agent. Do not create CLAUDE.md, GEMINI.md, Copilot-specific instructions, nested AGENTS.md or other duplicate agent instruction files. Start each coding session by reading this file. Codex, Cursor, and supported Copilot and Claude Code versions can discover it; for a tool that does not load it automatically, explicitly request that it read AGENTS.md before doing any work. Gemini CLI can use a local user setting `context.fileName` set to `AGENTS.md`; confirm loaded context with `/memory show`. Keep tool-specific configuration outside the repository. Never assume that automatic discovery works in every version or client. Choose an available coding model appropriate for the task; do not pin model versions in this repository.

## Purpose
Build an offline-friendly, projector-ready cultural presentation for students in Classes 5–7. Preserve all 28 states and 8 optional Union Territories, six slides each. Make the audience experience respectful, clear, vivid and reliable. Read README.md, then the relevant document in docs/; do not load every state into context for a local edit.

## Architecture and commands
- Root index.html is the searchable national home; assets/catalog.js contains navigation metadata only.
- Each states/<slug>/ and union-territories/<slug>/ has index.html, state.js and README.md. One state.js owns one region's cultural data. Keep names, IDs, paths, filenames and regional palettes stable. Read the content guide before changing facts, greetings, attire, art, language or quizzes. Update catalog metadata only when navigation metadata changes.
- Shared presentation behavior lives in assets/presentation.js; visual rules in assets/presentation.css. Do not duplicate the engine or create one giant HTML file.
- Use plain HTML, CSS and browser JavaScript for this baseline. No build step or external runtime dependencies. Use relative URLs so the project works under a GitHub Pages subpath and from an extracted offline folder.
- Run `node scripts/validate.mjs` (Node 20+) before reporting completion. Serve locally with `python -m http.server 8000`; open http://localhost:8000/. Test direct state URLs and returning home.
- No claim of a passed check without running it. See docs/TESTING.md for browser and projector checks.

## Working rules
- Inspect existing code, relevant region README and this file first. Make a small plan for cross-cutting changes; work in focused commits.
- Keep cultural facts in region data, not shared templates. Synchronize the region README and catalog metadata when relevant. Preserve the six-slide sequence and original functionality.
- Use semantic HTML, readable text, keyboard-operable controls, clear focus, reduced motion and text alternatives. Avoid rapid flashing. Test 1280×720, 1920×1080 and 1024×768 with long Indian-script text.
- English is initial. Hindi labels and regional greetings are partial support, not full translations. Use reviewed translations; keep the selected slide on language changes. Never pretend a missing language, recording or photograph exists.
- Audio is off initially. Cancel speech on slide/state changes or mute; no forced playback. Use user-selected audio and device voices only where supported; label fallbacks.
- Keep student names local to the browser/session. Do not add personal data, secrets, trackers, API keys or unlicensed media. Escape user-controlled content and avoid executing data as code.
- Verify capitals, official language claims, names, heritage and quiz answers against reliable sources. Distinguish spoken languages from official languages; avoid stereotypes and note community variation. Record source URLs, review date and photo licence/author. Never invent claims, translations, links or rights.
- Use local licensed assets with descriptive alt text, credit records and graceful fallbacks. Do not hotlink as the only stage asset. Do not label abstract art as a photo or unofficial index as a map.
- Preserve current work, review the diff, and avoid destructive Git operations or changes to repository settings unless requested. Ask before adding dependencies, paid services, broad architectural changes or changing licensing.

## Read on demand
- docs/PROJECT_SPEC.md: six-slide experience and acceptance criteria.
- docs/ARCHITECTURE.md: state data contract and offline navigation.
- docs/CONTENT_GUIDE.md: fact-checking, translation and assets.
- docs/TESTING.md: verification steps.
- docs/ROADMAP.md: known gaps; distinguish shipped work from planned features.
- docs/ASSET_CREDITS.md: asset licences and attribution.

## Instruction discovery references
- [Codex](https://developers.openai.com/codex/guides/agents-md)
- [Claude Code](https://code.claude.com/docs/en/overview)
- [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/)
- [GitHub Copilot](https://docs.github.com/en/copilot/reference/custom-instructions-support)
- [Cursor](https://cursor.com/docs/rules)

## Done means
Run structural validation, inspect changed regions in a browser when available, test affected controls, and report exactly what passed, what was not tested, and remaining gaps. Update documentation when behavior changes. Prefer a working, reviewed improvement over a speculative rewrite.
