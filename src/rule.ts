// The one rule of this plugin, free of Obsidian so it can be tested on its own.

/** The frontmatter key, case-sensitive. */
export const KEY = "obsidianUIMode";
/** The only value this plugin acts on. */
export const VALUE = "preview";

/** True when a note's frontmatter asks for reading view. */
export function wantsReadingView(frontmatter: Readonly<Record<string, unknown>> | null | undefined): boolean {
	return frontmatter != null && Object.prototype.hasOwnProperty.call(frontmatter, KEY) && frontmatter[KEY] === VALUE;
}
