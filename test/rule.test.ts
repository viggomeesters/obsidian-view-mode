import assert from "node:assert/strict";
import { test } from "node:test";
import { wantsReadingView } from "../src/rule.ts";

test("the exact key and value ask for reading view", () => {
	assert.equal(wantsReadingView({ obsidianUIMode: "preview" }), true);
	assert.equal(wantsReadingView({ title: "x", obsidianUIMode: "preview", tags: ["a"] }), true);
});

test("a note without the key is left alone", () => {
	assert.equal(wantsReadingView(undefined), false);
	assert.equal(wantsReadingView(null), false);
	assert.equal(wantsReadingView({}), false);
	assert.equal(wantsReadingView({ title: "preview" }), false);
});

test("the key is case-sensitive", () => {
	assert.equal(wantsReadingView({ obsidianuimode: "preview" }), false);
	assert.equal(wantsReadingView({ ObsidianUIMode: "preview" }), false);
});

test("other values are not acted on", () => {
	for (const value of ["source", "live", "Preview", "preview ", "", true, 1, null, ["preview"]]) {
		assert.equal(wantsReadingView({ obsidianUIMode: value }), false, JSON.stringify(value));
	}
});

test("an inherited key does not count", () => {
	assert.equal(wantsReadingView(Object.create({ obsidianUIMode: "preview" }) as Record<string, unknown>), false);
});
