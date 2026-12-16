import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultUi, normalizeUi, navigate, selectVariant, resolveView } from "../src/js/core/routing.js";

test("az alapállapot a régi oldaléval egyezik", () => {
  assert.deepEqual(defaultUi(), { tab: "cipo", variant: "kovaszos", ovariant: "gondozas", bvariant: "eleszto", kvariant: "kalacs" });
});

test("normalizeUi megtartja az érvényes és eldobja az érvénytelen értékeket", () => {
  const ui = normalizeUi({ tab: "bejgli", bvariant: "kovasz", kvariant: "nincs", tab2: 1 });
  assert.equal(ui.tab, "bejgli");
  assert.equal(ui.bvariant, "kovasz");
  assert.equal(ui.kvariant, "kalacs");
  assert.deepEqual(normalizeUi("szemét"), defaultUi());
});

test("a fülek és változatok a megfelelő receptet adják", () => {
  const cases = [
    [{ tab: "cipo", variant: "eleszto" }, "cipo"],
    [{ tab: "cipo", variant: "barnabas" }, "barnabas"],
    [{ tab: "kovasz", ovariant: "inditas" }, "kovasz"],
    [{ tab: "kovasz" }, "gondozas"],
    [{ tab: "bejgli", bvariant: "kovasz" }, "bejgliKovasz"],
    [{ tab: "karacsony", kvariant: "keksz" }, "keksz"],
  ];
  for (const [saved, recipe] of cases) assert.equal(resolveView(normalizeUi(saved)).recipeId, recipe, JSON.stringify(saved));
});

test("navigate: régi linkek és ismeretlen hash", () => {
  const ui = defaultUi();
  assert.deepEqual(resolveView(navigate(ui, "barnabas")).recipeId, "barnabas");
  assert.equal(navigate(ui, "karacsony").tab, "karacsony");
  assert.equal(navigate({ ...ui, tab: "bejgli" }, "ilyen-nincs").tab, "cipo");
});

test("selectVariant csak az aktív fül létező változatát fogadja el", () => {
  const ui = { ...defaultUi(), tab: "bejgli" };
  assert.equal(selectVariant(ui, "kovasz").bvariant, "kovasz");
  assert.equal(selectVariant(ui, "csiga"), ui);
});
