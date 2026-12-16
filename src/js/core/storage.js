/**
 * Browser storage. In private windows, with cookies blocked or in embedded views
 * localStorage may throw; the page then keeps working without storage.
 */

/**
 * @param {string} key
 * @returns {unknown}  The saved value, or null if it is missing or unreadable.
 */
export function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * @param {string} key
 * @param {unknown} value
 */
export function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* the page works without storage */
  }
}
