/**
 * Tick state for one recipe. Every function returns a new object and never
 * mutates its input, which keeps them easy to test.
 *
 * @typedef {object} Progress
 * @property {Record<string, boolean>} done  Completed steps (step id → true).
 * @property {Record<string, boolean>} sub   Ticked items (sub id → true).
 * @property {string | null} open           The expanded step, or null.
 * @property {Record<string, number>} doneAt  When each step was completed (ms timestamp).
 * @property {Record<string, number>} subAt   When each item was ticked (ms timestamp).
 */
/** @typedef {import("../recipes/types.js").Recipe} Recipe */

/**
 * Builds a valid state from any saved value (localStorage, account).
 * Unknown or malformed fields are dropped.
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
 * State loaded from the browser: if no step is expanded, the first unfinished step opens.
 * @param {Recipe} recipe
 * @param {unknown} saved
 * @returns {Progress}
 */
export function restoreProgress(recipe, saved) {
  const p = normalizeProgress(saved);
  return p.open === null ? { ...p, open: firstOpenStep(recipe, p.done, 0) } : p;
}

/**
 * @param {Recipe} recipe
 * @returns {Progress}
 */
export function emptyProgress(recipe) {
  return { done: {}, sub: {}, open: recipe.steps[0]?.id ?? null, doneAt: {}, subAt: {} };
}

/**
 * Toggles a step's done state. When it becomes done, the next unfinished step opens.
 * @param {Recipe} recipe
 * @param {Progress} p
 * @param {string} stepId
 * @param {number} [now]
 * @returns {{ progress: Progress, opened: string | null }}  `opened`: the newly expanded step.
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
 * @returns {boolean}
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

/** @param {Record<string, number>} map @param {string} id @param {boolean} on @param {number} now */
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
