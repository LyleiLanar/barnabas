import { test } from "node:test";
import assert from "node:assert/strict";
import { deriveRecipe, replaceSubTexts, insertAt } from "../src/js/recipes/derive.js";

const base = {
  title: "Alap", lead: "L", key: "alap-v1",
  trouble: [["a", "b"]],
  steps: [
    { id: "x-egy", name: "Egy", time: "1", tasks: [{ sub: "s1", t: "régi" }, "szöveg"], tips: [] },
    { id: "x-ketto", name: "Kettő", time: "2", tasks: ["t"], tips: ["tipp"] },
  ],
};

test("deriveRecipe: renames the id prefix and leaves the base recipe unchanged", () => {
  const before = structuredClone(base);
  const r = deriveRecipe(base, {
    title: "Új", key: "uj-v1", lead: "U", renameIds: ["x-", "y-"],
    prepend: [{ id: "y-elso", name: "Első", time: "0", tasks: ["p"], tips: [] }],
    patch: { "y-ketto": s => ({ ...s, name: "Módosított" }) },
    extraTrouble: [["c", "d"]],
  });
  assert.deepEqual(base, before);
  assert.deepEqual(r.steps.map(s => s.id), ["y-elso", "y-egy", "y-ketto"]);
  assert.equal(r.steps[2].name, "Módosított");
  assert.deepEqual(r.trouble, [["a", "b"], ["c", "d"]]);
  r.steps[1].tasks.push("x");
  assert.equal(base.steps[0].tasks.length, 2, "must be a deep copy");
});

test("deriveRecipe: a patch for an unknown step throws", () => {
  assert.throws(
    () => deriveRecipe(base, { title: "", key: "k", lead: "", renameIds: ["x-", "y-"], patch: { "x-egy": s => s } }),
    /no such step: x-egy/,
  );
});

test("replaceSubTexts and insertAt", () => {
  assert.deepEqual(replaceSubTexts(base.steps[0].tasks, { s1: "új" }), [{ sub: "s1", t: "új" }, "szöveg"]);
  assert.deepEqual(insertAt([1, 3], 1, 2), [1, 2, 3]);
});
