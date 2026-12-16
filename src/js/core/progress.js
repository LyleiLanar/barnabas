/**
 * A pipák állapota egy recepthez. Minden függvény új objektumot ad vissza,
 * a bemenetet nem módosítja, ezért könnyen tesztelhető.
 *
 * @typedef {object} Progress
 * @property {Record<string, boolean>} done  Kész lépések (lépés id → igaz).
 * @property {Record<string, boolean>} sub   Kipipált tételek (sub id → igaz).
 * @property {string | null} open           A lenyitott lépés, vagy null.
 * @property {Record<string, number>} doneAt  Mikor lett kész egy lépés (ms időbélyeg).
 * @property {Record<string, number>} subAt   Mikor lett kipipálva egy tétel (ms időbélyeg).
 */
/** @typedef {import("../recipes/types.js").Recipe} Recipe */

/**
 * Bármilyen mentett értékből (localStorage, fiók) érvényes állapotot készít.
 * Az ismeretlen vagy hibás mezőket eldobja.
 * @param {unknown} value
 * @returns {Progress}
 */
export function normalizeProgress(value) {
  const o = value && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {};
  return {
    done: booleanMap(o.done),
    sub: booleanMap(o.sub),
    open: typeof o.open === "string" ? o.open : null,
    doneAt: timeMap(o.doneAt),
    subAt: timeMap(o.subAt),
  };
}

/**
 * Böngészőből betöltött állapot: ha nincs lenyitott lépés, az első még nem kész lépés nyílik le.
 * @param {Recipe} recipe
 * @param {unknown} saved
 * @returns {Progress}
 */
export function restoreProgress(recipe, saved) {
  const p = normalizeProgress(saved);
  return p.open === null ? { ...p, open: firstOpenStep(recipe, p.done, 0) } : p;
}

/**
 * Üres állapot, az első lépés lenyitva.
 * @param {Recipe} recipe
 * @returns {Progress}
 */
export function emptyProgress(recipe) {
  return { done: {}, sub: {}, open: recipe.steps[0]?.id ?? null, doneAt: {}, subAt: {} };
}

/**
 * Lépés kész/nem kész. Ha kész lett, a következő, még nem kész lépés nyílik le.
 * @param {Recipe} recipe
 * @param {Progress} p
 * @param {string} stepId
 * @param {number} [now]  Az időbélyeg, alapból a mostani idő.
 * @returns {{ progress: Progress, opened: string | null }}  `opened`: az újonnan lenyitott lépés.
 */
export function toggleStep(recipe, p, stepId, now = Date.now()) {
  const nowDone = !p.done[stepId];
  const done = { ...p.done, [stepId]: nowDone };
  const doneAt = stamp(p.doneAt, stepId, nowDone, now);
  if (!nowDone) return { progress: { ...p, done, doneAt }, opened: null };
  const index = recipe.steps.findIndex(s => s.id === stepId);
  const next = firstOpenStep(recipe, done, index + 1);
  return { progress: { ...p, done, doneAt, open: next }, opened: next };
}

/**
 * @param {Progress} p
 * @param {string} subId
 * @param {number} [now]
 * @returns {Progress}
 */
export function toggleSub(p, subId, now = Date.now()) {
  const on = !p.sub[subId];
  return { ...p, sub: { ...p.sub, [subId]: on }, subAt: stamp(p.subAt, subId, on, now) };
}

/**
 * Lenyitja a lépést, vagy ha már nyitva volt, becsukja.
 * @param {Progress} p
 * @param {string} stepId
 * @returns {Progress}
 */
export function toggleOpen(p, stepId) {
  return { ...p, open: p.open === stepId ? null : stepId };
}

/**
 * @param {Recipe} recipe
 * @param {Progress} p
 * @returns {{ done: number, total: number }}
 */
export function countDone(recipe, p) {
  return { done: recipe.steps.filter(s => p.done[s.id]).length, total: recipe.steps.length };
}

/**
 * @param {Progress} p
 * @returns {boolean}  Van-e bármilyen pipa.
 */
export function hasProgress(p) {
  return Object.values(p.done).some(Boolean) || Object.values(p.sub).some(Boolean);
}

/** @param {unknown} x @returns {Record<string, boolean>} */
function booleanMap(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return {};
  return Object.fromEntries(Object.entries(x).filter(([, v]) => typeof v === "boolean"));
}

/** @param {unknown} x @returns {Record<string, number>} */
function timeMap(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return {};
  return Object.fromEntries(Object.entries(x).filter(([, v]) => Number.isFinite(v) && /** @type {number} */ (v) > 0));
}

/** Időbélyeg beírása vagy törlése. @param {Record<string, number>} map @param {string} id @param {boolean} on @param {number} now */
function stamp(map, id, on, now) {
  const next = { ...map };
  if (on) next[id] = now;
  else delete next[id];
  return next;
}

/** @param {Recipe} recipe @param {Record<string, boolean>} done @param {number} from */
function firstOpenStep(recipe, done, from) {
  return recipe.steps.slice(from).find(s => !done[s.id])?.id ?? null;
}
