# Contributing

Open an issue first for anything larger than a small fix, so we can agree on the approach. This plugin does one thing; requests for more values, settings or commands are out of scope.

## Build

`npm ci && npm run build` writes `main.js`; copy it with `manifest.json` to `<a test vault>/.obsidian/plugins/view-mode/`.

## Check

One command runs everything a change must pass: the manifest and version rules, the build, the tests, the official Obsidian lint and a look at what ends up in `main.js`.

```bash
npm ci
./scripts/check.sh
```

Enable the pre-push hook once per clone so the check runs before every push:

```bash
git config core.hooksPath .githooks
```

GitHub Actions is not in use for this repository. A pull request merges on a green local run of `./scripts/check.sh`, stated in the pull request.

Add a line under `[Unreleased]` in `CHANGELOG.md` for anything a user would notice. Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md).

## Rules

- Only the metadata cache of notes in open tabs is read. No file reads, no vault listing, no writes (see [how it works](docs/how-it-works.md)).
- The rule lives in `src/rule.ts`, free of Obsidian, with tests in `test/`.
- No runtime dependencies. TypeScript without `any`. No network access, no telemetry.

## Screenshot

The screenshot `docs/images/reading-view.png` is a real capture from a test vault with a made-up note; the hero is a designed image. See [docs/screenshots.md](docs/screenshots.md) to make either again.
