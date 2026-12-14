# How it works

## The rule

A note is marked when its frontmatter has the key `obsidianUIMode` with the value `preview`:

| Frontmatter | Marked |
| --- | --- |
| `obsidianUIMode: preview` | yes |
| `obsidianUIMode: "preview"` | yes (the same string) |
| `obsidianuimode: preview`, `ObsidianUIMode: preview` | no, the key is case-sensitive |
| `obsidianUIMode: Preview`, `source`, `live`, a list, empty | no |
| no frontmatter | no |

The rule is `wantsReadingView` in `src/rule.ts`, tested in `test/rule.test.ts`.

## When a tab is checked

Each tab is checked once for each note it comes to show: when a note is opened in it (link, quick switcher, file explorer, back and forward), when a tab is created or split, and at startup for the tabs that were open. A background tab that the app has not loaded yet is checked the moment it is first shown.

| Situation | Result |
| --- | --- |
| A marked note is shown in a tab | The tab is set to reading view |
| A note that is not marked is shown | Nothing: the tab keeps the view it has |
| You go from a marked note to an unmarked one in the same tab | Nothing: the app carries a tab's view to the next note, so it stays in reading view until you switch |
| You switch a marked note to editing by hand | It stays in editing until the note is shown in a tab again (opened in a new tab, or left and come back to) |
| You rename a marked note you switched to editing | It stays in editing: it is the same note |
| You type the key into a note you are editing | Nothing now; it opens in reading view the next time |
| You turn the plugin off and on again | Every open marked note is checked afresh and set to reading view |
| The note is not indexed yet (first start of a vault) | The tab is checked as soon as the metadata cache has the note |

The plugin never sets a tab to editing. That is why an unmarked note opened from a marked one is in reading view: the plugin leaves it alone, and the app keeps the tab's view.

## What it reads and writes

- Reads: the frontmatter of notes in open tabs, from the metadata cache.
- Never: reads a file, lists the vault or a folder, writes a note, stores settings, uses the network.

## Requirements

Obsidian 1.15.1 or later (`minAppVersion` in `manifest.json`). That is the version every case on this page was run on; older versions were never tried, and the manifest tells Obsidian not to offer the plugin there.

## Cost

Measured on 13 December 2026 in a test vault with 8,145 notes, 7,063 of them marked (Obsidian 1.15.1, Linux):

| What | Time |
| --- | --- |
| One check of all open tabs when nothing changed | 0.5 µs |
| Loading the plugin | under 4 ms (unload and load together 3.5 ms) |
| Metadata events for all 8,145 notes at once | 12.6 ms with the plugin, 11.7 ms without |
| Opening a marked note in a tab that is in editing view | about 9 ms extra, the time the app needs to switch that tab to reading view |

The first three do not grow with the number of marked notes: only open tabs are looked at.
