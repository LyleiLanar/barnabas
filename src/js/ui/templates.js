import { escapeHtml as e, flag, ICONS } from "./html.js";
import { RESET_TEXT } from "./text.js";
import { formatWhen, formatRemaining } from "../core/timing.js";

/** @typedef {import("../recipes/types.js").Recipe} Recipe */
/** @typedef {import("../recipes/types.js").Step} Step */
/** @typedef {import("../recipes/types.js").Task} Task */
/** @typedef {import("../core/progress.js").Progress} Progress */
/** @typedef {import("../config/navigation.js").Tab} Tab */

/**
 * Minden, amire a lépések kirajzolásához szükség van.
 * @typedef {object} StepView
 * @property {Progress} progress
 * @property {(stepId: string) => boolean} tipsOpen
 * @property {(text: string) => string} say   A kovász nevét a felhasználóéra cseréli.
 * @property {Record<string, number>} due     Esedékes tételek (id → időbélyeg).
 * @property {number} now
 */

/** @param {readonly Tab[]} tabs */
export function tabsHtml(tabs) {
  return tabs
    .map(t => `<button class="tab" role="tab" id="tab-${e(t.id)}" data-tab="${e(t.id)}" type="button">${e(t.label)}</button>`)
    .join("");
}

/** @param {Tab} tab @param {(text: string) => string} say */
export function variantGroupHtml(tab, say) {
  const buttons = tab.variants
    .map(v => `<button class="seg-btn" data-variant="${e(v.id)}" type="button" aria-pressed="false">${e(say(v.label))}</button>`)
    .join("");
  return `<div class="seg" role="group" aria-label="${e(tab.groupLabel)}" data-group="${e(tab.id)}">${buttons}</div>`;
}

/** @param {Recipe} recipe @param {StepView} view */
export function stepsHtml(recipe, view) {
  return recipe.steps.map((step, i) => stepHtml(step, i, view)).join("");
}

/** @param {Recipe} recipe @param {(text: string) => string} say */
export function troubleHtml(recipe, say) {
  return recipe.trouble.map(([symptom, fix]) => `<div><dt>${e(say(symptom))}</dt><dd>${e(say(fix))}</dd></div>`).join("");
}

/** @param {boolean} confirming */
export function resetHtml(confirming) {
  return confirming
    ? `<span>${e(RESET_TEXT.question)}</span>` +
        `<button class="btn primary" data-reset="confirm" type="button">${e(RESET_TEXT.confirm)}</button>` +
        `<button class="btn" data-reset="cancel" type="button">${e(RESET_TEXT.cancel)}</button>`
    : `<button class="btn" data-reset="ask" type="button">${e(RESET_TEXT.button)}</button>`;
}

/** @param {string} message */
export function undoToastHtml(message) {
  return `<span>${e(message)}</span><button class="btn" data-undo type="button">Visszavonás</button>`;
}

/** @param {Step} step @param {number} index @param {StepView} view */
function stepHtml(step, index, view) {
  const { progress, say } = view;
  const id = e(step.id);
  const done = Boolean(progress.done[step.id]);
  const open = progress.open === step.id;
  const tipsOpen = view.tipsOpen(step.id);
  const finishedAt = done ? progress.doneAt[step.id] : undefined;
  const time = e(finishedAt ? `kész · ${formatWhen(finishedAt, view.now)}` : step.time);
  const name = e(say(step.name));
  return `<section class="step${done ? " is-done" : ""}" id="step-${id}">
  <div class="head">
    <button type="button" class="check" data-action="step" data-id="${id}" aria-pressed="${done}" aria-label="${name} kész"><span class="box">${ICONS.check}</span></button>
    <button type="button" class="toggle" data-action="open" data-id="${id}" aria-expanded="${open}" aria-controls="body-${id}">
      <span class="ttl"><span class="num">${index + 1}. lépés</span><span class="name">${name}</span><span class="time-inline">${time}</span></span>
      <span class="time">${time}</span>${ICONS.chevron}
    </button>
  </div>
  <div class="body" id="body-${id}"${flag("hidden", !open)}>
    <div class="body-top">
      <ul class="tasks">${step.tasks.map(task => taskHtml(task, view)).join("")}</ul>
      <button type="button" class="info" data-action="tips" data-id="${id}" aria-expanded="${tipsOpen}" aria-controls="tips-${id}" aria-label="Tippek: ${name}">i</button>
    </div>
    <div class="tips" id="tips-${id}"${flag("hidden", !tipsOpen)}>
      <h3>Tippek</h3>
      <ul>${step.tips.map(tip => `<li>${e(say(tip))}</li>`).join("")}</ul>
    </div>
  </div>
</section>`;
}

/** @param {Task} task @param {StepView} view */
function taskHtml(task, view) {
  const { progress, say } = view;
  if (typeof task === "string") return `<li>${e(say(task))}</li>`;
  if ("note" in task) return `<li class="note">${e(say(task.t))}</li>`;
  const on = Boolean(progress.sub[task.sub]);
  return `<li class="sub"><button type="button" class="subcheck" data-action="sub" data-id="${e(task.sub)}" aria-pressed="${on}"><span class="box">${ICONS.check}</span><span class="lbl">${e(say(task.t))}</span>${subMeta(task.sub, on, view)}</button></li>`;
}

/** Kipipálás ideje, vagy ha várni kell rá, mikorra esedékes. @param {string} sub @param {boolean} on @param {StepView} view */
function subMeta(sub, on, { progress, due, now }) {
  const at = progress.subAt[sub];
  if (on && at) return `<span class="meta stamp">${e(formatWhen(at, now))}</span>`;
  const when = due[sub];
  if (!when) return "";
  const ready = when <= now;
  const text = ready ? `esedékes (${formatWhen(when, now)})` : `kb. ${formatWhen(when, now)} · ${formatRemaining(when, now)}`;
  return `<span class="meta due${ready ? " is-ready" : ""}">${e(text)}</span>`;
}
