/**
 * Tabs and variant pickers. The UI is built from this, and it decides which
 * recipe is shown.
 *
 * `uiKey`: the field of the UI state that stores the variant chosen on the tab.
 * It matches existing saved state, so do not rename it.
 *
 * @typedef {{ id: string, label: string, recipe: string }} Variant
 * @typedef {object} Tab
 * @property {string} id          Also the #hash in the URL.
 * @property {string} label
 * @property {string} title       The main heading while the tab is active.
 * @property {string} groupLabel  Accessible name of the variant picker.
 * @property {string} uiKey
 * @property {Variant[]} variants The first one is the default.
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
 * Old links (#kovaszos, #eleszto, #barnabas) from when these were separate tabs.
 * @type {Readonly<Record<string, { tab: string, variant: string }>>}
 */
export const LEGACY_ROUTES = Object.freeze({
  kovaszos: { tab: "cipo", variant: "kovaszos" },
  eleszto: { tab: "cipo", variant: "eleszto" },
  barnabas: { tab: "cipo", variant: "barnabas" },
});
