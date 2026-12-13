# Contributing

Open an issue first for anything larger than a small fix, so we can agree on the approach. This plugin does one thing; requests for more values, settings or commands are out of scope.

## Check

One command runs everything a change must pass: the manifest and version rules, the build, the tests and the official Obsidian lint.

```bash
npm ci
./scripts/check.sh
```

Enable the pre-push hook once per clone so the check runs before every push:

```bash
git config core.hooksPath .githooks
```

GitHub Actions is not in use for this repository. A pull request merges on a green local run of `./scripts/check.sh`, stated in the pull request.

## Rules

- Only the metadata cache of notes in open tabs is read. No file reads, no vault listing, no writes (see [how it works](docs/how-it-works.md)).
- The rule lives in `src/rule.ts`, free of Obsidian, with tests in `test/`.
- No runtime dependencies. TypeScript without `any`. No network access, no telemetry.

## Screenshot

The image in `docs/images/` is a real capture from a test vault with a made-up note; see [docs/screenshots.md](docs/screenshots.md) to make it again.
