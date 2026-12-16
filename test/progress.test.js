import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeProgress, restoreProgress, emptyProgress, toggleStep, toggleSub, toggleOpen, countDone, hasProgress } from "../src/js/core/progress.js";

const recipe = { steps: [{ id: "a" }, { id: "b" }, { id: "c" }] };

test("normalizeProgress eldobja a hibás mezőket", () => {
  assert.deepEqual(normalizeProgress(null), { done: {}, sub: {}, open: null });
  assert.deepEqual(
    normalizeProgress({ done: { a: true, b: "igen" }, sub: [1], open: 5, extra: 1 }),
    { done: { a: true }, sub: {}, open: null },
  );
});

test("restoreProgress az első még nem kész lépést nyitja le", () => {
  assert.equal(restoreProgress(recipe, { done: { a: true } }).open, "b");
  assert.equal(restoreProgress(recipe, { open: "c" }).open, "c");
  assert.equal(restoreProgress(recipe, { done: { a: true, b: true, c: true } }).open, null);
});

test("toggleStep: kipipálva a következő nem kész lépés nyílik le", () => {
  const p = { done: { b: true }, sub: {}, open: "a" };
  const { progress, opened } = toggleStep(recipe, p, "a");
  assert.equal(opened, "c");
  assert.deepEqual(progress, { done: { a: true, b: true }, sub: {}, open: "c" });
  assert.deepEqual(p.done, { b: true }, "a bemenet nem változhat");
});

test("toggleStep: a pipa levétele nem nyit le semmit", () => {
  const { progress, opened } = toggleStep(recipe, { done: { a: true }, sub: {}, open: "b" }, "a");
  assert.equal(opened, null);
  assert.deepEqual(progress, { done: { a: false }, sub: {}, open: "b" });
});

test("toggleSub, toggleOpen, countDone, hasProgress, emptyProgress", () => {
  const p = toggleSub(emptyProgress(recipe), "s1");
  assert.equal(p.sub.s1, true);
  assert.equal(p.open, "a");
  assert.equal(toggleOpen(p, "a").open, null);
  assert.equal(toggleOpen(p, "b").open, "b");
  assert.deepEqual(countDone(recipe, { done: { a: true, c: true }, sub: {}, open: null }), { done: 2, total: 3 });
  assert.equal(hasProgress(p), true);
  assert.equal(hasProgress(emptyProgress(recipe)), false);
});
