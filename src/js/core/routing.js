import { TABS, LEGACY_ROUTES } from "../config/navigation.js";

/** @typedef {import("../config/navigation.js").Tab} Tab */
/** @typedef {{ tab: string } & Record<string, string>} UiState */

/** @returns {UiState} */
export function defaultUi() {
  /** @type {UiState} */
  const ui = { tab: TABS[0].id };
  for (const tab of TABS) ui[tab.uiKey] = tab.variants[0].id;
  return ui;
}

/**
 * Builds a valid state from a saved one, which may be incomplete or malformed.
 * @param {unknown} saved
 * @returns {UiState}
 */
export function normalizeUi(saved) {
  const ui = defaultUi();
  if (!saved || typeof saved !== "object") return ui;
  const s = /** @type {Record<string, unknown>} */ (saved);
  if (TABS.some(t => t.id === s.tab)) ui.tab = /** @type {string} */ (s.tab);
  for (const tab of TABS) {
    const v = s[tab.uiKey];
    if (tab.variants.some(x => x.id === v)) ui[tab.uiKey] = /** @type {string} */ (v);
  }
  return ui;
}

/**
 * @param {string} tabId
 * @returns {Tab}
 */
export function findTab(tabId) {
  return TABS.find(t => t.id === tabId) ?? TABS[0];
}

/**
 * The next state for a #hash. An unknown name falls back to the first tab.
 * @param {UiState} ui
 * @param {string} name  The hash without the "#".
 * @returns {UiState}
 */
export function navigate(ui, name) {
  const legacy = LEGACY_ROUTES[name];
  if (legacy) {
    const tab = findTab(legacy.tab);
    return { ...ui, tab: tab.id, [tab.uiKey]: legacy.variant };
  }
  return { ...ui, tab: findTab(name).id };
}

/**
 * @param {UiState} ui
 * @param {string} variantId
 * @returns {UiState}
 */
export function selectVariant(ui, variantId) {
  const tab = findTab(ui.tab);
  return tab.variants.some(v => v.id === variantId) ? { ...ui, [tab.uiKey]: variantId } : ui;
}

/**
 * @param {UiState} ui
 * @returns {{ tab: Tab, variantId: string, recipeId: string }}
 */
export function resolveView(ui) {
  const tab = findTab(ui.tab);
  const variant = tab.variants.find(v => v.id === ui[tab.uiKey]) ?? tab.variants[0];
  return { tab, variantId: variant.id, recipeId: variant.recipe };
}
