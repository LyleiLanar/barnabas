/**
 * Recipe data model. Type definitions only (JSDoc), no runtime code.
 *
 * @typedef {string} PlainTask
 *   A plain to-do, rendered as a bulleted list item.
 * @typedef {{ note: true, t: string }} NoteTask
 *   A dimmed note or subheading between the tasks.
 * @typedef {{ sub: string, t: string, wait?: number }} CheckTask
 *   A separately checkable item (e.g. an ingredient). `sub` is unique within the recipe.
 *   `wait`: minutes after the previous item (or after the previous step was finished) when it is due.
 *   When set, the page shows the expected time.
 * @typedef {PlainTask | NoteTask | CheckTask} Task
 *
 * @typedef {object} Step
 * @property {string} id      Unique within the recipe. Saved checkmarks refer to it, so do not rename it.
 * @property {string} name
 * @property {string} time    Short duration or point in time (e.g. "15 perc · 180 °C").
 * @property {Task[]} tasks
 * @property {string[]} tips  Tips shown behind the "i" button.
 *
 * @typedef {[string, string]} Trouble  [symptom, explanation]
 *
 * @typedef {object} Recipe
 * @property {string} title
 * @property {string} lead      Intro sentence in the header.
 *
 * In the texts the word "Barnabás" (and its inflected forms: -t, -sal, -é) is the starter's name:
 * the user can rename it in Settings, and the UI substitutes their chosen name.
 * @property {string} key       localStorage key for in-browser saving. Do not change it, or saved checkmarks are lost.
 * @property {Trouble[]} trouble  Troubleshooting rows.
 * @property {Step[]} steps     In order.
 */
export {};
