/**
 * User preferences in a cookie (with localStorage as a fallback, because some embedded
 * views block cookies). They are independent of the ticks and are not synced.
 */
import { cleanName } from "./naming.js";

const PREFIX = "barnabas_";
const MAX_AGE_S = 60 * 60 * 24 * 400; // browsers keep a cookie for at most ~400 days

/**
 * @typedef {object} Prefs
 * @property {string} starterName
 * @property {boolean} keepAwake   Keep the screen awake while the page is open.
 * @property {boolean} helpSeen    Help opens by itself until it has been seen once.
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
 * @param {string} cookieString  The value of `document.cookie`.
 * @returns {Record<string, string>}
 */
export function parseCookies(cookieString) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const part of cookieString.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim();
    try { out[key] = decodeURIComponent(part.slice(eq + 1).trim()); } catch { /* malformed value: skip it */ }
  }
  return out;
}

/** @param {string} key @returns {string | null} */
function read(key) {
  try {
    const value = parseCookies(document.cookie)[PREFIX + key];
    if (value !== undefined) return value;
  } catch { /* cookies unavailable */ }
  try { return localStorage.getItem(PREFIX + key); } catch { return null; }
}

/** @param {string} key @param {string} value */
function write(key, value) {
  try {
    const path = location.pathname.replace(/[^/]*$/, "") || "/";
    document.cookie = `${PREFIX}${key}=${encodeURIComponent(value)}; max-age=${MAX_AGE_S}; path=${path}; SameSite=Lax`;
  } catch { /* cookies unavailable */ }
  try { localStorage.setItem(PREFIX + key, value); } catch { /* the page works without storage */ }
}
