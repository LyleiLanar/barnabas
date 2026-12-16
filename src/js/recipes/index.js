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
 * The keys also appear in the account save (`states.<key>`), so never rename an
 * existing key. Adding new recipes is fine.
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
