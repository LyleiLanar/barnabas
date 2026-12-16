import { test } from "node:test";
import assert from "node:assert/strict";
import { RECIPES, RECIPE_IDS } from "../src/js/recipes/index.js";
import { TABS } from "../src/js/config/navigation.js";

for (const id of RECIPE_IDS) {
  const recipe = RECIPES[id];

  test(`${id}: kötelező mezők`, () => {
    for (const field of ["title", "lead", "key"]) assert.ok(recipe[field]?.trim(), `hiányzik: ${field}`);
    assert.ok(recipe.steps.length > 0, "nincs egy lépés sem");
    for (const [symptom, fix] of recipe.trouble) assert.ok(symptom && fix, "üres hibakereső sor");
  });

  test(`${id}: lépések és tételek azonosítói egyediek`, () => {
    const stepIds = recipe.steps.map(s => s.id);
    assert.equal(new Set(stepIds).size, stepIds.length, `ismétlődő lépés: ${stepIds}`);
    const subs = recipe.steps.flatMap(s => s.tasks.filter(t => typeof t === "object" && "sub" in t).map(t => t.sub));
    assert.equal(new Set(subs).size, subs.length, `ismétlődő tétel: ${subs}`);
  });

  test(`${id}: minden lépés teljes`, () => {
    for (const step of recipe.steps) {
      assert.ok(step.name && step.time, `${step.id}: név vagy idő hiányzik`);
      assert.ok(step.tasks.length > 0, `${step.id}: nincs teendő`);
      assert.ok(Array.isArray(step.tips), `${step.id}: tips nem tömb`);
    }
  });

  test(`${id}: a várakozási idők pozitív percek`, () => {
    for (const task of recipe.steps.flatMap(s => s.tasks)) {
      if (typeof task === "object" && "wait" in task) assert.ok(Number.isInteger(task.wait) && task.wait > 0, task.t);
    }
  });

  test(`${id}: mennyiségek grammban (nincs dkg, dl, ml)`, () => {
    const text = JSON.stringify(recipe);
    assert.doesNotMatch(text, /\d\s?(dkg|dl|ml)\b/, "régi mértékegység maradt benne");
  });
}

test("a localStorage-kulcsok egyediek", () => {
  const keys = RECIPE_IDS.map(id => RECIPES[id].key);
  assert.equal(new Set(keys).size, keys.length);
});

test("minden fül-változat létező receptre mutat, és minden recept elérhető", () => {
  const reachable = new Set();
  for (const tab of TABS) {
    for (const v of tab.variants) {
      assert.ok(RECIPES[v.recipe], `${tab.id}/${v.id}: nincs ilyen recept: ${v.recipe}`);
      reachable.add(v.recipe);
    }
  }
  assert.deepEqual([...reachable].sort(), [...RECIPE_IDS].sort());
});

test("a mentett recept-azonosítók nem változtak (fiókos mentés kompatibilitás)", () => {
  assert.deepEqual(RECIPE_IDS, ["cipo", "kovasz", "kovaszos", "barnabas", "bejgli", "bejgliKovasz", "kalacs", "csiga", "keksz", "gondozas"]);
});
