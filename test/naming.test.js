import { test } from "node:test";
import assert from "node:assert/strict";
import { inflect, personalize, cleanName } from "../src/js/core/naming.js";

test("inflection: accusative, instrumental, possessive", () => {
  const cases = {
    Barnabás: ["Barnabást", "Barnabással", "Barnabásé"],
    Anna: ["Annát", "Annával", "Annáé"],
    Bubi: ["Bubit", "Bubival", "Bubié"],
    Gizi: ["Gizit", "Gizivel", "Gizié"],
    Kristóf: ["Kristófot", "Kristóffal", "Kristófé"],
    Ödön: ["Ödönt", "Ödönnel", "Ödöné"],
    Kósz: ["Kószt", "Kósszal", "Kószé"],
    Kenyérke: ["Kenyérkét", "Kenyérkével", "Kenyérkéé"],
    Pöttyös: ["Pöttyöst", "Pöttyössel", "Pöttyösé"],
  };
  for (const [name, [t, val, e]] of Object.entries(cases)) {
    assert.deepEqual([inflect(name, "t"), inflect(name, "val"), inflect(name, "é")], [t, val, e], name);
  }
});

test("personalize replaces every form of the name in the text", () => {
  assert.equal(
    personalize("Etesd meg Barnabást. Bejgli Barnabással. Barnabás kenyere.", "Anna"),
    "Etesd meg Annát. Bejgli Annával. Anna kenyere.",
  );
  assert.equal(personalize("Barnabást", ""), "Barnabást");
});

test("cleanName", () => {
  assert.equal(cleanName("  Bubi   Mama "), "Bubi Mama");
  assert.equal(cleanName(""), "Barnabás");
  assert.equal(cleanName(null), "Barnabás");
  assert.equal(cleanName("x".repeat(40)).length, 24);
});
