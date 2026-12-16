/**
 * Minimális HTML-sablonozás. Minden dinamikus érték a `escapeHtml`-en megy át,
 * így a receptek szövege nem tud HTML-t injektálni.
 */

const ENTITIES = /** @type {const} */ ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" });

/** @param {unknown} value @returns {string} */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ENTITIES[/** @type {keyof typeof ENTITIES} */ (ch)]);
}

/** Feltételes attribútum: `attr("hidden", !open)` → ` hidden` vagy üres. */
export function flag(/** @type {string} */ name, /** @type {boolean} */ on) {
  return on ? ` ${name}` : "";
}

export const ICONS = {
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevron: '<svg class="chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
