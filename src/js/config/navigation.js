/**
 * A fülek és a változatválasztók leírása. A felület ebből épül fel,
 * és ebből dől el, melyik recept látszik.
 *
 * `uiKey`: melyik mezőben tárolódik a fülön kiválasztott változat a felület
 * állapotában. A meglévő mentett állapottal kompatibilis, ezért ne nevezd át.
 *
 * @typedef {{ id: string, label: string, recipe: string }} Variant
 * @typedef {object} Tab
 * @property {string} id          A fül azonosítója, egyben az URL-ben a #hash.
 * @property {string} label       A fül felirata.
 * @property {string} title       A nagy cím, amikor a fül aktív.
 * @property {string} groupLabel  A változatválasztó akadálymentes neve.
 * @property {string} uiKey
 * @property {Variant[]} variants Az első az alapértelmezett.
 */

/** @type {readonly Tab[]} */
export const TABS = Object.freeze([
  {
    id: "cipo", label: "Házi cipó", title: "Házi cipó", groupLabel: "Recept változat", uiKey: "variant",
    variants: [
      { id: "kovaszos", label: "Kovászos", recipe: "kovaszos" },
      { id: "barnabas", label: "Barnabás", recipe: "barnabas" },
      { id: "eleszto", label: "Élesztős", recipe: "cipo" },
    ],
  },
  {
    id: "kovasz", label: "Kovász", title: "Kovász", groupLabel: "Kovász", uiKey: "ovariant",
    variants: [
      { id: "gondozas", label: "Gondozás", recipe: "gondozas" },
      { id: "inditas", label: "Indítás", recipe: "kovasz" },
    ],
  },
  {
    id: "bejgli", label: "Bejgli", title: "Bejgli", groupLabel: "Bejgli változat", uiKey: "bvariant",
    variants: [
      { id: "eleszto", label: "Élesztős", recipe: "bejgli" },
      { id: "kovasz", label: "Kovászos", recipe: "bejgliKovasz" },
    ],
  },
  {
    id: "karacsony", label: "Karácsony", title: "Karácsony", groupLabel: "Karácsonyi recept", uiKey: "kvariant",
    variants: [
      { id: "kalacs", label: "Kalács", recipe: "kalacs" },
      { id: "csiga", label: "Csiga", recipe: "csiga" },
      { id: "keksz", label: "Keksz", recipe: "keksz" },
    ],
  },
]);

/**
 * Régi linkek (#kovaszos, #eleszto, #barnabas), amelyek még az önálló fülek idejéből valók.
 * @type {Readonly<Record<string, { tab: string, variant: string }>>}
 */
export const LEGACY_ROUTES = Object.freeze({
  kovaszos: { tab: "cipo", variant: "kovaszos" },
  eleszto: { tab: "cipo", variant: "eleszto" },
  barnabas: { tab: "cipo", variant: "barnabas" },
});
