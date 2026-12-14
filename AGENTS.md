# Agent notes

- Obsidian plugin in TypeScript, bundled with esbuild into `main.js` (not tracked). No `styles.css`.
- One purpose: a note with `obsidianUIMode: preview` in its frontmatter opens in reading view. No settings, no commands, no other values. Do not add any.
- No runtime dependencies: `dependencies` in `package.json` stays empty. Only the Obsidian API.
- The one check: `./scripts/check.sh` (shared `check-obsidian.sh`: manifest, versions, build, `node --test`, official lint, bundle and footprint). The pre-push hook runs it too. `check-obsidian.sh`, `.githooks/pre-push` and `scripts/build.mjs` are shared files: replace them with a newer copy, never edit them here. The check stops on a machine whose `~/.config/obsidian-plugin/dev-host` names another host (optional: without that file nothing changes).
- The plugin reads the metadata cache for open tabs only and writes nothing. Never add a file read, a vault or folder listing, or a write; see `docs/how-it-works.md`.
- It never sets a tab to editing: a note without the key is left alone.
- The rule lives in `src/rule.ts`, free of Obsidian, and is tested in `test/`.
- TypeScript without `any`. UI text in English. No network access, no telemetry.
- Work goes Issue → branch → pull request → merge. GitHub Actions is not in use: merge on a green local `./scripts/check.sh` and say so in the pull request. Add no workflows.
- Releases and the community submission only on the maintainer's instruction: `RELEASING.md`.
