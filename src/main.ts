import { MarkdownView, Plugin, type WorkspaceLeaf } from "obsidian";
import { wantsReadingView } from "./rule.ts";

export default class ViewMode extends Plugin {
	/** The note each tab was last checked for: a tab is checked once per note it shows. */
	private checked = new WeakMap<WorkspaceLeaf, string>();
	/** Open notes the metadata cache had not indexed yet when their tab was checked. */
	private waiting = new Set<string>();

	onload(): void {
		const { workspace, metadataCache, vault } = this.app;
		const check = (): void => this.checkTabs();
		workspace.onLayoutReady(check);
		this.registerEvent(workspace.on("file-open", check));
		this.registerEvent(workspace.on("active-leaf-change", check));
		this.registerEvent(workspace.on("layout-change", check));
		this.registerEvent(
			metadataCache.on("changed", (file) => {
				if (this.waiting.delete(file.path)) check();
			}),
		);
		// A renamed note is still the same note: keep a manual switch to editing.
		this.registerEvent(
			vault.on("rename", (file, oldPath) => {
				if (this.waiting.delete(oldPath)) this.waiting.add(file.path);
				workspace.iterateAllLeaves((leaf) => {
					if (this.checked.get(leaf) === oldPath) this.checked.set(leaf, file.path);
				});
			}),
		);
	}

	/**
	 * Puts every tab that newly shows a marked note in reading view. Reads only the
	 * metadata cache, never a file, and looks at open tabs only.
	 */
	private checkTabs(): void {
		this.app.workspace.iterateAllLeaves((leaf) => {
			const view = leaf.view;
			if (!(view instanceof MarkdownView) || !view.file) {
				// The tab shows something else now; a note that comes back to it is checked again.
				this.checked.delete(leaf);
				return;
			}
			const path = view.file.path;
			if (this.checked.get(leaf) === path) return;
			const cache = this.app.metadataCache.getFileCache(view.file);
			if (!cache) {
				this.waiting.add(path);
				return;
			}
			this.checked.set(leaf, path);
			if (!wantsReadingView(cache.frontmatter) || view.getMode() === "preview") return;
			// Through the view itself: while a tab is still opening the note, a state set on the tab is dropped.
			void view.setState({ ...view.getState(), mode: "preview" }, { history: false });
		});
	}
}
