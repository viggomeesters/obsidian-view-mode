# Screenshots

`docs/images/reading-view.png` is a capture of the running plugin in a test vault with a made-up note, never of a personal vault.

## Make it again

1. Build the plugin, copy `main.js` and `manifest.json` into the test vault's `.obsidian/plugins/view-mode/` and enable it there.
2. Add a note `Trip to Lisbon.md` with `obsidianUIMode: preview` in its frontmatter and a few headings and list items.
3. Collapse both sidebars and size the window to 1100 × 520.
4. Open the note, split the tab to the right and open the note there too. Both open in reading view.
5. Switch the left tab to source mode, so it shows the frontmatter, and capture the window.

The capture in the repository was made in Obsidian 1.15.1 with the default dark theme, through the Chrome DevTools protocol (`Page.captureScreenshot`) of an Obsidian started with `--remote-debugging-port`. Look at the image before committing it.
