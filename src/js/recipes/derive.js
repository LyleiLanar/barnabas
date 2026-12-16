/** @typedef {import("./types.js").Recipe} Recipe */
/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Task} Task */
/** @typedef {import("./types.js").Trouble} Trouble */

/**
 * Builds a new recipe from an existing one, leaving the base recipe unchanged.
 *
 * The step id prefix is swapped (e.g. "s-" → "b-") so the two recipes save their
 * checkmarks separately. The keys of `patch` are already the new ids.
 *
 * @param {Recipe} base
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.key
 * @param {string} options.lead
 * @param {[string, string]} options.renameIds  [old prefix, new prefix]
 * @param {Step[]} [options.prepend]           New steps inserted at the start.
 * @param {Record<string, (step: Step) => Step>} [options.patch]  Per-step changes.
 * @param {Trouble[]} [options.extraTrouble]   Rows appended to the troubleshooting list.
 * @returns {Recipe}
 */
export function deriveRecipe(base, { title, key, lead, renameIds, prepend = [], patch = {}, extraTrouble = [] }) {
  const [from, to] = renameIds;
  const renamed = structuredClone(base.steps).map(step => ({
    ...step,
    id: step.id.startsWith(from) ? to + step.id.slice(from.length) : step.id,
  }));

  const unknown = Object.keys(patch).filter(id => !renamed.some(step => step.id === id));
  if (unknown.length) throw new Error(`deriveRecipe(${key}): no such step: ${unknown.join(", ")}`);

  return {
    title,
    lead,
    key,
    trouble: [...structuredClone(base.trouble), ...extraTrouble],
    steps: [...prepend, ...renamed.map(step => (patch[step.id] ? patch[step.id](step) : step))],
  };
}

/**
 * Replaces the text of checkable items by their `sub` id.
 * @param {Task[]} tasks
 * @param {Record<string, string>} texts  sub → new text
 * @returns {Task[]}
 */
export function replaceSubTexts(tasks, texts) {
  return tasks.map(task =>
    typeof task === "object" && "sub" in task && task.sub in texts ? { sub: task.sub, t: texts[task.sub] } : task,
  );
}

/**
 * Returns a new array; the input is not mutated.
 * @template T
 * @param {T[]} list
 * @param {number} index
 * @param {T} item
 * @returns {T[]}
 */
export function insertAt(list, index, item) {
  return [...list.slice(0, index), item, ...list.slice(index)];
}
