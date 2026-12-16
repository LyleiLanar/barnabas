/**
 * Böngészős tárolás. Privát ablakban, letiltott sütiknél vagy beágyazott nézetben a
 * localStorage hibát dobhat, ilyenkor az oldal tárolás nélkül is működik tovább.
 */

/**
 * @param {string} key
 * @returns {unknown}  A mentett érték, vagy null, ha nincs vagy nem olvasható.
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
    /* tárolás nélkül is működik */
  }
}
