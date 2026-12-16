import { test } from "node:test";
import assert from "node:assert/strict";
import { dueTimes, formatWhen, formatRemaining } from "../src/js/core/timing.js";
import { emptyProgress, toggleStep, toggleSub } from "../src/js/core/progress.js";
import { RECIPES } from "../src/js/recipes/index.js";

const MIN = 60_000;
const recipe = {
  steps: [
    { id: "dagasztas", tasks: ["x"] },
    { id: "hajtogatas", tasks: ["y", { sub: "f1", t: "1.", wait: 30 }, { sub: "f2", t: "2.", wait: 30 }] },
  ],
};

test("the first fold is timed from when the previous step was finished", () => {
  const t0 = Date.UTC(2026, 11, 16, 14, 0);
  let p = toggleStep(recipe, emptyProgress(recipe), "dagasztas", t0).progress;
  assert.deepEqual(dueTimes(recipe, p), { f1: t0 + 30 * MIN });
});

test("the next fold is timed from when the previous one was checked", () => {
  const t0 = Date.UTC(2026, 11, 16, 14, 0);
  let p = toggleStep(recipe, emptyProgress(recipe), "dagasztas", t0).progress;
  p = toggleSub(p, "f1", t0 + 34 * MIN);
  assert.deepEqual(dueTimes(recipe, p), { f2: t0 + 64 * MIN });
});

test("nothing is due while the previous step is not done", () => {
  assert.deepEqual(dueTimes(recipe, emptyProgress(recipe)), {});
});

test("the sourdough loaf folds and the starter days have wait times", () => {
  const waits = id => RECIPES[id].steps.flatMap(s => s.tasks).filter(t => typeof t === "object" && t.wait).length;
  assert.equal(waits("kovaszos"), 4);
  assert.equal(waits("barnabas"), 4);
  assert.equal(waits("cipo"), 3);
  assert.equal(waits("kovasz"), 12);
});

test("formatWhen: today, tomorrow, yesterday, another day", () => {
  const now = new Date(2026, 11, 16, 15, 0).getTime();
  assert.equal(formatWhen(new Date(2026, 11, 16, 14, 5).getTime(), now), "14:05");
  assert.equal(formatWhen(new Date(2026, 11, 17, 9, 30).getTime(), now), "holnap 9:30");
  assert.equal(formatWhen(new Date(2026, 11, 15, 22, 10).getTime(), now), "tegnap 22:10");
  assert.equal(formatWhen(new Date(2026, 11, 20, 8, 0).getTime(), now), "dec. 20. 8:00");
});

test("formatRemaining", () => {
  assert.equal(formatRemaining(10 * MIN, 0), "még 10 perc");
  assert.equal(formatRemaining(125 * MIN, 0), "még 2 óra 5 perc");
  assert.equal(formatRemaining(120 * MIN, 0), "még 2 óra");
  assert.equal(formatRemaining(0, 5), "most");
});
