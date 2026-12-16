/**
 * The sourdough starter's name. In the recipe text, „Barnabás” (and its forms „Barnabást”,
 * „Barnabással”, „Barnabásé”) is replaced with the user's chosen name, inflected per Hungarian grammar.
 */

export const DEFAULT_STARTER_NAME = "Barnabás";

const VOWELS = "aáeéiíoóöőuúüű";
const BACK = "aáoóuú";
const FRONT_ROUNDED = "öőüű";
const DIGRAPHS = ["dzs", "sz", "zs", "cs", "gy", "ly", "ny", "ty", "dz"];
/** After these finals the accusative -t attaches without a linking vowel (Pál → Pált, Barnabás → Barnabást). */
const BARE_T = ["j", "l", "ly", "n", "ny", "r", "s", "sz", "z", "zs"];

/** @typedef {"" | "t" | "val" | "é"} Case */

/**
 * @param {string} name
 * @param {Case} kase  "" nominative, "t" accusative, "val" instrumental, "é" possessive
 * @returns {string}
 */
export function inflect(name, kase) {
  if (!kase) return name;
  const lower = name.toLowerCase();
  const last = lower.at(-1) ?? "";
  const harmony = vowelHarmony(lower);

  if (VOWELS.includes(last)) {
    const stem = name.slice(0, -1) + lengthen(name.at(-1) ?? "");
    if (kase === "t") return `${stem}t`;
    if (kase === "é") return `${stem}é`;
    return `${stem}${harmony === "back" ? "val" : "vel"}`;
  }

  const final = DIGRAPHS.find(d => lower.endsWith(d)) ?? last;
  if (kase === "é") return `${name}é`;
  if (kase === "t") {
    if (BARE_T.includes(final)) return `${name}t`;
    return `${name}${{ back: "o", front: "e", rounded: "ö" }[harmony]}t`;
  }
  // Instrumental: the v assimilates, doubling the final consonant (Barnabás → Barnabással, sz → ssz).
  const stem = name.slice(0, name.length - final.length);
  const ending = name.slice(stem.length);
  return `${stem}${ending[0]}${ending}${harmony === "back" ? "al" : "el"}`;
}

/**
 * @param {string} text
 * @param {string} name
 */
export function personalize(text, name) {
  const clean = cleanName(name);
  if (clean === DEFAULT_STARTER_NAME) return text;
  return text.replace(/Barnabás(sal|t|é)?/g, (_, ending = "") =>
    inflect(clean, /** @type {Case} */ (ending === "sal" ? "val" : ending)));
}

/** @param {unknown} value */
export function cleanName(value) {
  const name = typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, 24) : "";
  return name || DEFAULT_STARTER_NAME;
}

/** @param {string} lower @returns {"back" | "front" | "rounded"} */
function vowelHarmony(lower) {
  const vowels = [...lower].filter(ch => VOWELS.includes(ch));
  const last = vowels.at(-1) ?? "e";
  if (BACK.includes(last)) return "back";
  if (FRONT_ROUNDED.includes(last)) return "rounded";
  // i/í/e/é are neutral: after a back vowel earlier in the word (e.g. „Bodri”) the name stays back.
  return vowels.some(v => BACK.includes(v)) && "ií".includes(last) ? "back" : "front";
}

/** A word-final a/e lengthens before a suffix (Anna → Annát). @param {string} ch */
function lengthen(ch) {
  return { a: "á", e: "é", A: "Á", E: "É" }[ch] ?? ch;
}
