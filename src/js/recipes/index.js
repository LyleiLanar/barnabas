import { elesztosCipo } from "./elesztos-cipo.js";
import { kovaszosCipo } from "./kovaszos-cipo.js";
import { barnabasKenyere } from "./barnabas-kenyere.js";
import { kovaszInditas } from "./kovasz-inditas.js";
import { kovaszGondozas } from "./kovasz-gondozas.js";
import { bejgli } from "./bejgli.js";
import { kovaszosBejgli } from "./kovaszos-bejgli.js";
import { kalacs } from "./kalacs.js";
import { csiga } from "./csiga.js";
import { sajtosKeksz } from "./sajtos-keksz.js";

/**
 * Az összes recept azonosító szerint.
 *
 * A kulcsok a fiókos mentésben is szerepelnek (`states.<kulcs>`), ezért egy meglévő
 * kulcsot ne nevezz át. Új receptet nyugodtan hozzáadhatsz.
 *
 * @type {Readonly<Record<string, import("./types.js").Recipe>>}
 */
export const RECIPES = Object.freeze({
  cipo: elesztosCipo,
  kovasz: kovaszInditas,
  kovaszos: kovaszosCipo,
  barnabas: barnabasKenyere,
  bejgli,
  bejgliKovasz: kovaszosBejgli,
  kalacs,
  csiga,
  keksz: sajtosKeksz,
  gondozas: kovaszGondozas,
});

/** @type {string[]} */
export const RECIPE_IDS = Object.keys(RECIPES);
