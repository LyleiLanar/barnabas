/**
 * Felhasználói beállítások sütiben (és tartalékként a böngésző tárolójában, mert egyes
 * beágyazott nézetek a sütit nem engedik). A pipáktól függetlenek, nem szinkronizálódnak.
 */
import { cleanName } from "./naming.js";

const PREFIX = "barnabas_";
const MAX_AGE_S = 60 * 60 * 24 * 400; // a böngészők legfeljebb ~400 napig tartanak meg sütit

/**
 * @typedef {object} Prefs
 * @property {string} starterName  A kovász neve.
 * @property {boolean} keepAwake   Ne aludjon el a képernyő, amíg az oldal nyitva van.
 * @property {boolean} helpSeen    Látta-e már a súgót (első látogatáskor magától nyílik).
 */

/** @returns {Prefs} */
export function loadPrefs() {
  return {
    starterName: cleanName(read("kovasz_nev")),
    keepAwake: read("ebren") !== "0",
    helpSeen: read("sugo") === "1",
  };
}

/** @param {Partial<Prefs>} changes */
export function savePrefs(changes) {
  if ("starterName" in changes) write("kovasz_nev", cleanName(changes.starterName));
  if ("keepAwake" in changes) write("ebren", changes.keepAwake ? "1" : "0");
  if ("helpSeen" in changes) write("sugo", changes.helpSeen ? "1" : "0");
}

/**
 * @param {string} cookieString  A `document.cookie` értéke.
 * @returns {Record<string, string>}
 */
export function parseCookies(cookieString) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const part of cookieString.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim();
    try { out[key] = decodeURIComponent(part.slice(eq + 1).trim()); } catch { /* hibás érték: kihagyjuk */ }
  }
  return out;
}

/** @param {string} key @returns {string | null} */
function read(key) {
  try {
    const value = parseCookies(document.cookie)[PREFIX + key];
    if (value !== undefined) return value;
  } catch { /* a süti nem elérhető */ }
  try { return localStorage.getItem(PREFIX + key); } catch { return null; }
}

/** @param {string} key @param {string} value */
function write(key, value) {
  try {
    const path = location.pathname.replace(/[^/]*$/, "") || "/";
    document.cookie = `${PREFIX}${key}=${encodeURIComponent(value)}; max-age=${MAX_AGE_S}; path=${path}; SameSite=Lax`;
  } catch { /* a süti nem elérhető */ }
  try { localStorage.setItem(PREFIX + key, value); } catch { /* tárolás nélkül is működik */ }
}
