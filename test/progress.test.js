import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeProgress, restoreProgress, emptyProgress, toggleStep, toggleSub, toggleOpen, countDone, hasProgress } from "../src/js/core/progress.js";

const recipe = { steps: [{ id: "a" }, { id: "b" }, { id: "c" }] };
const blank = { done: {}, sub: {}, open: null, doneAt: {}, subAt: {} };

test("normalizeProgress drops invalid fields", () => {
  assert.deepEqual(normalizeProgress(null), blank);
  assert.deepEqual(
    normalizeProgress({ done: { a: true, b: "igen" }, sub: [1], open: 5, doneAt: { a: 1700, b: "x", c: -1 }, extra: 1 }),
    { ...blank, done: { a: true }, doneAt: { a: 1700 } },
  );
});

test("an old save without timestamps still loads", () => {
  assert.deepEqual(normalizeProgress({ done: { a: true }, sub: {}, open: "b" }), { ...blank, done: { a: true }, open: "b" });
});

test("restoreProgress expands the first step that is not done yet", () => {
  assert.equal(restoreProgress(recipe, { done: { a: true } }).open, "b");
  assert.equal(restoreProgress(recipe, { open: "c" }).open, "c");
  assert.equal(restoreProgress(recipe, { done: { a: true, b: true, c: true } }).open, null);
});

test("toggleStep: checking a step expands the next step not done yet and records the time", () => {
  const p = { ...blank, done: { b: true }, open: "a" };
  const { progress, opened } = toggleStep(recipe, p, "a", 1000);
  assert.equal(opened, "c");
  assert.deepEqual(progress, { ...blank, done: { a: true, b: true }, open: "c", doneAt: { a: 1000 } });
  assert.deepEqual(p.done, { b: true }, "the input must not change");
});

test("toggleStep: unchecking a step expands nothing and clears the time", () => {
  const { progress, opened } = toggleStep(recipe, { ...blank, done: { a: true }, open: "b", doneAt: { a: 5 } }, "a", 9);
  assert.equal(opened, null);
  assert.deepEqual(progress, { ...blank, done: { a: false }, open: "b" });
});

test("toggleSub with timestamps, toggleOpen, countDone, hasProgress, emptyProgress", () => {
  const p = toggleSub(emptyProgress(recipe), "s1", 42);
  assert.equal(p.sub.s1, true);
  assert.equal(p.subAt.s1, 42);
  assert.equal(toggleSub(p, "s1", 50).subAt.s1, undefined);
  assert.equal(p.open, "a");
  assert.equal(toggleOpen(p, "a").open, null);
  assert.equal(toggleOpen(p, "b").open, "b");
  assert.deepEqual(countDone(recipe, { ...blank, done: { a: true, c: true } }), { done: 2, total: 3 });
  assert.equal(hasProgress(p), true);
  assert.equal(hasProgress(emptyProgress(recipe)), false);
});
