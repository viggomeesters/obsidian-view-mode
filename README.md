# View Mode

Notes you mark for reading open in reading view.

![One note in two panes: on the left its source with the line obsidianUIMode: preview in the frontmatter, on the right the same note as it opens, in reading view](docs/images/reading-view.png)

> Version 0.1.0, not released yet: install it from source (below). Tested on desktop (Linux); not tested on mobile.

## See it

The picture above is one note, twice. On the right is how it opens: in reading view, because its frontmatter says so. On the left the same tab was switched to editing by hand, which shows the one line that does it:

```yaml
---
obsidianUIMode: preview
---
```

## Who it is for

Some notes are finished: a reference page, an archived mail, a log you only look things up in. Opening them in the editor means a stray keystroke can change them, and you see markup instead of the page. Mark those notes once and they open ready to read, wherever you open them from.

- **Reading first.** A marked note opens in reading view from a link, the quick switcher, the file explorer and after a restart.
- **Your other notes stay yours.** The plugin never touches a note without the mark. (A tab keeps its view from note to note, so after a marked note the next one is in reading view too, until you switch.)
- **Editing is one switch away.** Switch a marked note to editing and it stays there until you open the note again.

## Get started

1. Build the plugin: `npm ci && npm run build`.
2. Copy `main.js` and `manifest.json` to `<your vault>/.obsidian/plugins/view-mode/`.
3. Turn on **View Mode** under *Settings → Community plugins* and add `obsidianUIMode: preview` to the frontmatter of a note.

There are no settings and no commands. The key is case-sensitive and `preview` is the only value the plugin acts on.

## Under the hood

When a tab shows a note it did not show before, the plugin looks up that note's frontmatter in the metadata cache and, if it is marked, sets the tab to reading view. It never reads or writes a note and never goes through the vault, so the size of the vault does not matter.

- [How it works, what it leaves alone and what it costs](docs/how-it-works.md)
- [Development](CONTRIBUTING.md) and [how the screenshot is made](docs/screenshots.md)

## Status and privacy

Version 0.1.0 is the first version and has no release yet; see the [changelog](CHANGELOG.md). It uses the same key and value as the *Force note view mode* plugin (`obsidian-view-mode-by-frontmatter`), so notes marked for that plugin work unchanged; its other values and options are deliberately not here.

No network access, no telemetry, no settings file. The plugin writes nothing.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
