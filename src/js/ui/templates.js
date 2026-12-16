import { escapeHtml as e, flag, ICONS } from "./html.js";
import { RESET_TEXT } from "./text.js";

/** @typedef {import("../recipes/types.js").Recipe} Recipe */
/** @typedef {import("../recipes/types.js").Step} Step */
/** @typedef {import("../recipes/types.js").Task} Task */
/** @typedef {import("../core/progress.js").Progress} Progress */
/** @typedef {import("../config/navigation.js").Tab} Tab */

/** @param {readonly Tab[]} tabs */
export function tabsHtml(tabs) {
  return tabs
    .map(t => `<button class="tab" role="tab" id="tab-${e(t.id)}" data-tab="${e(t.id)}" type="button">${e(t.label)}</button>`)
    .join("");
}

/** @param {Tab} tab */
export function variantGroupHtml(tab) {
  const buttons = tab.variants
    .map(v => `<button class="seg-btn" data-variant="${e(v.id)}" type="button" aria-pressed="false">${e(v.label)}</button>`)
    .join("");
  return `<div class="seg" role="group" aria-label="${e(tab.groupLabel)}" data-group="${e(tab.id)}">${buttons}</div>`;
}

/**
 * @param {Recipe} recipe
 * @param {Progress} progress
 * @param {(stepId: string) => boolean} tipsOpen
 */
export function stepsHtml(recipe, progress, tipsOpen) {
  return recipe.steps.map((step, i) => stepHtml(step, i, progress, tipsOpen(step.id))).join("");
}

/** @param {Recipe} recipe */
export function troubleHtml(recipe) {
  return recipe.trouble.map(([symptom, fix]) => `<div><dt>${e(symptom)}</dt><dd>${e(fix)}</dd></div>`).join("");
}

/** @param {boolean} confirming */
export function resetHtml(confirming) {
  return confirming
    ? `<span>${e(RESET_TEXT.question)}</span>` +
        `<button class="btn primary" data-reset="confirm" type="button">${e(RESET_TEXT.confirm)}</button>` +
        `<button class="btn" data-reset="cancel" type="button">${e(RESET_TEXT.cancel)}</button>`
    : `<button class="btn" data-reset="ask" type="button">${e(RESET_TEXT.button)}</button>`;
}

/**
 * @param {Step} step
 * @param {number} index
 * @param {Progress} progress
 * @param {boolean} tipsOpen
 */
function stepHtml(step, index, progress, tipsOpen) {
  const id = e(step.id);
  const done = Boolean(progress.done[step.id]);
  const open = progress.open === step.id;
  return `<section class="step${done ? " is-done" : ""}" id="step-${id}">
  <div class="head">
    <button type="button" class="check" data-action="step" data-id="${id}" aria-pressed="${done}" aria-label="${e(step.name)} kész"><span class="box">${ICONS.check}</span></button>
    <button type="button" class="toggle" data-action="open" data-id="${id}" aria-expanded="${open}" aria-controls="body-${id}">
      <span class="ttl"><span class="num">${index + 1}. lépés</span><span class="name">${e(step.name)}</span><span class="time-inline">${e(step.time)}</span></span>
      <span class="time">${e(step.time)}</span>${ICONS.chevron}
    </button>
  </div>
  <div class="body" id="body-${id}"${flag("hidden", !open)}>
    <div class="body-top">
      <ul class="tasks">${step.tasks.map(task => taskHtml(task, progress)).join("")}</ul>
      <button type="button" class="info" data-action="tips" data-id="${id}" aria-expanded="${tipsOpen}" aria-controls="tips-${id}" aria-label="Tippek">i</button>
    </div>
    <div class="tips" id="tips-${id}"${flag("hidden", !tipsOpen)}>
      <h3>Tippek</h3>
      <ul>${step.tips.map(tip => `<li>${e(tip)}</li>`).join("")}</ul>
    </div>
  </div>
</section>`;
}

/** @param {Task} task @param {Progress} progress */
function taskHtml(task, progress) {
  if (typeof task === "string") return `<li>${e(task)}</li>`;
  if ("note" in task) return `<li class="note">${e(task.t)}</li>`;
  const on = Boolean(progress.sub[task.sub]);
  return `<li class="sub"><button type="button" class="subcheck" data-action="sub" data-id="${e(task.sub)}" aria-pressed="${on}"><span class="box">${ICONS.check}</span><span class="lbl">${e(task.t)}</span></button></li>`;
}
