import { test } from "node:test";
import assert from "node:assert/strict";
import { RECIPES, RECIPE_IDS } from "../src/js/recipes/index.js";
import { TABS } from "../src/js/config/navigation.js";

for (const id of RECIPE_IDS) {
  const recipe = RECIPES[id];

  test(`${id}: required fields`, () => {
    for (const field of ["title", "lead", "key"]) assert.ok(recipe[field]?.trim(), `missing: ${field}`);
    assert.ok(recipe.steps.length > 0, "no steps at all");
    for (const [symptom, fix] of recipe.trouble) assert.ok(symptom && fix, "empty troubleshooting row");
  });

  test(`${id}: step and item ids are unique`, () => {
    const stepIds = recipe.steps.map(s => s.id);
    assert.equal(new Set(stepIds).size, stepIds.length, `duplicate step: ${stepIds}`);
    const subs = recipe.steps.flatMap(s => s.tasks.filter(t => typeof t === "object" && "sub" in t).map(t => t.sub));
    assert.equal(new Set(subs).size, subs.length, `duplicate item: ${subs}`);
  });

  test(`${id}: every step is complete`, () => {
    for (const step of recipe.steps) {
      assert.ok(step.name && step.time, `${step.id}: name or time missing`);
      assert.ok(step.tasks.length > 0, `${step.id}: no tasks`);
      assert.ok(Array.isArray(step.tips), `${step.id}: tips is not an array`);
    }
  });

  test(`${id}: wait times are positive minutes`, () => {
    for (const task of recipe.steps.flatMap(s => s.tasks)) {
      if (typeof task === "object" && "wait" in task) assert.ok(Number.isInteger(task.wait) && task.wait > 0, task.t);
    }
  });

  test(`${id}: quantities in grams (no dkg, dl, ml)`, () => {
    const text = JSON.stringify(recipe);
    assert.doesNotMatch(text, /\d\s?(dkg|dl|ml)\b/, "an old unit of measure is left in");
  });
}

test("the localStorage keys are unique", () => {
  const keys = RECIPE_IDS.map(id => RECIPES[id].key);
  assert.equal(new Set(keys).size, keys.length);
});

test("every tab variant points to an existing recipe, and every recipe is reachable", () => {
  const reachable = new Set();
  for (const tab of TABS) {
    for (const v of tab.variants) {
      assert.ok(RECIPES[v.recipe], `${tab.id}/${v.id}: no such recipe: ${v.recipe}`);
      reachable.add(v.recipe);
    }
  }
  assert.deepEqual([...reachable].sort(), [...RECIPE_IDS].sort());
});

test("the saved recipe ids have not changed (compatibility with saves in the account)", () => {
  assert.deepEqual(RECIPE_IDS, ["cipo", "kovasz", "kovaszos", "barnabas", "bejgli", "bejgliKovasz", "kalacs", "csiga", "keksz", "gondozas"]);
});
