# Coding agent setup

Reviewed official documentation on 2026-12-09. Repository rules are model-independent.

## Discovery and size
- Codex: root AGENTS.md plus relevant nested AGENTS.md. Default combined project-document budget 32 KiB; nearer files add/override guidance. [Guide](https://developers.openai.com/codex/guides/agents-md).
- Claude Code: CLAUDE.md imports AGENTS.md. Anthropic targets under 200 lines per CLAUDE.md; imports still use context. Inspect /context or /memory. [Memory docs](https://code.claude.com/docs/en/memory).
- Gemini CLI: GEMINI.md imports shared rules; /memory show verifies context. [Context docs](https://geminicli.com/docs/cli/gemini-md/).
- Copilot: .github/copilot-instructions.md and .github/instructions/*.instructions.md; AGENTS.md support varies by client/feature. [Support](https://docs.github.com/en/copilot/reference/custom-instructions-support).
- Cursor: root AGENTS.md is supported instead of .cursor/rules/*.mdc; focused rules under 500 lines. [Rules](https://cursor.com/docs/rules).

No universal word count. Local target: 400–800 words in root AGENTS.md and 50–200 words in scoped rules. These are project targets, not vendor limits. Store detailed specs/status under docs/ and load on demand. Avoid duplicate conflicting instructions.

## Model selection
OpenAI's current guidance recommends GPT-6.2 Sol for most Codex tasks and Astra for difficult work where available. [Model selection](https://developers.openai.com/api/docs/guides/model-selection) · [Catalog](https://developers.openai.com/api/docs/models). Anthropic's current model overview lists Claude Opus 5.5 for long-running coding and Sonnet 5.5 for everyday work; select an available stable model via /model rather than hard-coding it. [Claude models](https://platform.claude.com/docs/en/models/overview) · [Settings](https://code.claude.com/docs/en/settings). Gemini CLI recommends Auto routing, Pro for complex work and Flash for faster tasks. [Selection](https://geminicli.com/docs/cli/model/). Check account availability. For Cursor/Copilot use their current model selector. Never commit API keys or private agent config.

## Start
Clone, start agent at root, ask it to summarize active instructions. Example: "Read AGENTS.md and docs/PROJECT_SPEC.md. Improve only states/maharashtra; preserve shared behavior. Verify new facts and media licences. Run node scripts/validate.mjs and report changed files, checks and limitations." Request a plan and regression tests for shared changes. Review diffs and use focused branches/PRs. Do not authorize arbitrary commands or secret access.
