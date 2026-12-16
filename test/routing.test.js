import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultUi, normalizeUi, navigate, selectVariant, resolveView } from "../src/js/core/routing.js";

test("the default state matches the old page's", () => {
  assert.deepEqual(defaultUi(), { tab: "cipo", variant: "kovaszos", ovariant: "gondozas", bvariant: "eleszto", kvariant: "kalacs" });
});

test("normalizeUi keeps valid values and drops invalid ones", () => {
  const ui = normalizeUi({ tab: "bejgli", bvariant: "kovasz", kvariant: "nincs", tab2: 1 });
  assert.equal(ui.tab, "bejgli");
  assert.equal(ui.bvariant, "kovasz");
  assert.equal(ui.kvariant, "kalacs");
  assert.deepEqual(normalizeUi("szemét"), defaultUi());
});

test("tabs and variants resolve to the right recipe", () => {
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

test("navigate: old links and unknown hash", () => {
  const ui = defaultUi();
  assert.deepEqual(resolveView(navigate(ui, "barnabas")).recipeId, "barnabas");
  assert.equal(navigate(ui, "karacsony").tab, "karacsony");
  assert.equal(navigate({ ...ui, tab: "bejgli" }, "ilyen-nincs").tab, "cipo");
});

test("selectVariant only accepts an existing variant of the active tab", () => {
  const ui = { ...defaultUi(), tab: "bejgli" };
  assert.equal(selectVariant(ui, "kovasz").bvariant, "kovasz");
  assert.equal(selectVariant(ui, "csiga"), ui);
});
