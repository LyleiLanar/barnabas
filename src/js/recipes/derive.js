/** @typedef {import("./types.js").Recipe} Recipe */
/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Task} Task */
/** @typedef {import("./types.js").Trouble} Trouble */

/**
 * Új receptet készít egy meglévőből úgy, hogy az alaprecept változatlan marad.
 *
 * A lépések azonosítóinak előtagja kicserélődik (pl. "s-" → "b-"), hogy a két recept
 * pipái külön mentődjenek. A `patch` kulcsai már az új azonosítók.
 *
 * @param {Recipe} base
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.key
 * @param {string} options.lead
 * @param {[string, string]} options.renameIds  [régi előtag, új előtag]
 * @param {Step[]} [options.prepend]           Az elejére beszúrt új lépések.
 * @param {Record<string, (step: Step) => Step>} [options.patch]  Lépésenkénti módosítás.
 * @param {Trouble[]} [options.extraTrouble]   A hibakereső végére kerülő új sorok.
 * @returns {Recipe}
 */
export function deriveRecipe(base, { title, key, lead, renameIds, prepend = [], patch = {}, extraTrouble = [] }) {
  const [from, to] = renameIds;
  const renamed = structuredClone(base.steps).map(step => ({
    ...step,
    id: step.id.startsWith(from) ? to + step.id.slice(from.length) : step.id,
  }));

  const unknown = Object.keys(patch).filter(id => !renamed.some(step => step.id === id));
  if (unknown.length) throw new Error(`deriveRecipe(${key}): nincs ilyen lépés: ${unknown.join(", ")}`);

  return {
    title,
    lead,
    key,
    trouble: [...structuredClone(base.trouble), ...extraTrouble],
    steps: [...prepend, ...renamed.map(step => (patch[step.id] ? patch[step.id](step) : step))],
  };
}

/**
 * A kipipálható tételek szövegét cseréli `sub` azonosító alapján.
 * @param {Task[]} tasks
 * @param {Record<string, string>} texts  sub → új szöveg
 * @returns {Task[]}
 */
export function replaceSubTexts(tasks, texts) {
  return tasks.map(task =>
    typeof task === "object" && "sub" in task && task.sub in texts ? { sub: task.sub, t: texts[task.sub] } : task,
  );
}

/**
 * Elemet szúr be egy tömb adott pozíciójára, új tömbként.
 * @template T
 * @param {T[]} list
 * @param {number} index
 * @param {T} item
 * @returns {T[]}
 */
export function insertAt(list, index, item) {
  return [...list.slice(0, index), item, ...list.slice(index)];
}
