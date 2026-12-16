import { RECIPES, RECIPE_IDS } from "./recipes/index.js";
import { TABS } from "./config/navigation.js";
import { normalizeUi, navigate, selectVariant, resolveView } from "./core/routing.js";
import { restoreProgress, normalizeProgress, emptyProgress, toggleStep, toggleSub, toggleOpen, countDone, hasProgress } from "./core/progress.js";
import { dueTimes } from "./core/timing.js";
import { personalize } from "./core/naming.js";
import { loadPrefs, savePrefs } from "./core/prefs.js";
import { readJson, writeJson } from "./core/storage.js";
import { connectAccountSync } from "./core/account-sync.js";
import { createWakeLock } from "./ui/wake-lock.js";
import { tabsHtml, variantGroupHtml, stepsHtml, troubleHtml, resetHtml, undoToastHtml } from "./ui/templates.js";
import { SYNC_MESSAGES } from "./ui/text.js";

/** @typedef {import("./core/progress.js").Progress} Progress */

/** UI state (active tab and variants). The key is shared with the old page. */
const UI_STORAGE_KEY = "kenyer-ui-v1";
const UNDO_MS = 8_000;
const CLOCK_TICK_MS = 30_000;

const $ = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));
const dom = {
  h1: $("h1"), tabs: $("tabs"), variants: $("variants"), lead: $("lead"),
  bar: $("bar"), count: $("count"), jump: $("jump"), sync: $("sync"),
  list: $("list"), trouble: $("trouble"), reset: $("resetRow"), toast: $("toast"),
  help: /** @type {HTMLDialogElement} */ ($("helpDialog")),
  settings: /** @type {HTMLDialogElement} */ ($("settingsDialog")),
  settingsForm: /** @type {HTMLFormElement} */ ($("settingsForm")),
  starterName: /** @type {HTMLInputElement} */ ($("starterName")),
  keepAwake: /** @type {HTMLInputElement} */ ($("keepAwake")),
  keepAwakeNote: $("keepAwakeNote"),
};

const state = {
  ui: normalizeUi(readJson(UI_STORAGE_KEY)),
  /** @type {Record<string, Progress>} */
  progress: Object.fromEntries(RECIPE_IDS.map(id => [id, restoreProgress(RECIPES[id], readJson(RECIPES[id].key))])),
  prefs: loadPrefs(),
  /** Open tip panels, as "recipeId:stepId". Not saved. */
  tipsOpen: new Set(),
  confirmingReset: false,
  /** The tab whose variant picker is currently rendered. */
  renderedGroup: "",
  /** @type {{ recipeId: string, previous: Progress, stepId: string, timer: ReturnType<typeof setTimeout> } | null} */
  undo: null,
};

const say = (/** @type {string} */ text) => personalize(text, state.prefs.starterName);
const wakeLock = createWakeLock();
wakeLock.set(state.prefs.keepAwake);

const sync = connectAccountSync({
  collect: () => ({ ...state.progress }),
  apply: remote => {
    for (const id of RECIPE_IDS) {
      if (!remote[id]) continue;
      state.progress[id] = normalizeProgress(remote[id]);
      writeJson(RECIPES[id].key, state.progress[id]);
    }
    render();
  },
  hasLocalProgress: () => Object.values(state.progress).some(hasProgress),
  onStatus: status => {
    dom.sync.textContent = SYNC_MESSAGES[status];
    dom.sync.dataset.mode = status;
  },
});

/* ---------- State changes ---------- */

/** @param {string} recipeId @param {Progress} progress */
function setProgress(recipeId, progress) {
  state.progress[recipeId] = progress;
  writeJson(RECIPES[recipeId].key, progress);
  sync.schedulePush();
}

/** @param {(p: Progress) => Progress} change */
function updateProgress(change) {
  const { recipeId } = resolveView(state.ui);
  setProgress(recipeId, change(state.progress[recipeId]));
}

/** @param {import("./core/routing.js").UiState} ui */
function setUi(ui) {
  state.ui = ui;
  state.confirmingReset = false;
  writeJson(UI_STORAGE_KEY, ui);
  render();
}

/**
 * @param {string} name  Tab id or legacy link (e.g. "kovaszos").
 * @param {{ updateHash?: boolean }} [options]
 */
function goTo(name, { updateHash = true } = {}) {
  const ui = navigate(state.ui, name);
  if (updateHash && location.hash !== `#${ui.tab}`) {
    try { history.replaceState(null, "", `#${ui.tab}`); } catch { location.hash = ui.tab; }
  }
  setUi(ui);
}

/* ---------- Undo ---------- */

/** @param {string} recipeId @param {Progress} previous @param {string} stepId */
function offerUndo(recipeId, previous, stepId) {
  if (state.undo) clearTimeout(state.undo.timer);
  const step = RECIPES[recipeId].steps.find(s => s.id === stepId);
  state.undo = { recipeId, previous, stepId, timer: setTimeout(hideUndo, UNDO_MS) };
  dom.toast.innerHTML = undoToastHtml(`Kész: ${say(step?.name ?? "")}`);
  dom.toast.hidden = false;
}

function hideUndo() {
  if (state.undo) clearTimeout(state.undo.timer);
  state.undo = null;
  dom.toast.hidden = true;
  dom.toast.innerHTML = "";
}

function applyUndo() {
  if (!state.undo) return;
  const { recipeId, previous, stepId } = state.undo;
  setProgress(recipeId, { ...previous, open: stepId });
  hideUndo();
  render();
  scrollToStep(stepId);
}

/* ---------- Rendering ---------- */

function render() {
  const { tab, variantId, recipeId } = resolveView(state.ui);
  const recipe = RECIPES[recipeId];
  const progress = state.progress[recipeId];
  const now = Date.now();

  dom.h1.textContent = tab.title;
  dom.lead.textContent = say(recipe.lead);
  document.title = `${say(recipe.title)} · Házi cipó`;

  for (const button of dom.tabs.querySelectorAll("[data-tab]")) {
    button.setAttribute("aria-selected", String(/** @type {HTMLElement} */ (button).dataset.tab === tab.id));
  }
  if (state.renderedGroup !== tab.id) {
    dom.variants.innerHTML = variantGroupHtml(tab, say);
    state.renderedGroup = tab.id;
  }
  for (const button of dom.variants.querySelectorAll("[data-variant]")) {
    button.setAttribute("aria-pressed", String(/** @type {HTMLElement} */ (button).dataset.variant === variantId));
  }

  keepFocus(dom.list, () => {
    dom.list.setAttribute("aria-labelledby", `tab-${tab.id}`);
    dom.list.innerHTML = stepsHtml(recipe, {
      progress,
      tipsOpen: stepId => state.tipsOpen.has(`${recipeId}:${stepId}`),
      say,
      due: dueTimes(recipe, progress),
      now,
    });
  });
  dom.trouble.innerHTML = troubleHtml(recipe, say);

  const { done, total } = countDone(recipe, progress);
  dom.count.textContent = `${done} / ${total} kész`;
  dom.bar.style.width = `${total ? (done / total) * 100 : 0}%`;

  const openIndex = recipe.steps.findIndex(s => s.id === progress.open);
  dom.jump.hidden = !(done > 0 && openIndex > 0);
  dom.jump.textContent = `Itt tartasz: ${openIndex + 1}. lépés`;

  keepFocus(dom.reset, () => { dom.reset.innerHTML = resetHtml(state.confirmingReset); });
}

/**
 * After a re-render, focus returns to the same button, so keyboard users can keep
 * checking items without losing their place.
 * @param {HTMLElement} container
 * @param {() => void} draw
 */
function keepFocus(container, draw) {
  const active = /** @type {HTMLElement | null} */ (document.activeElement);
  const selector = active && container.contains(active) ? focusSelector(active) : null;
  draw();
  if (selector) /** @type {HTMLElement | null} */ (container.querySelector(selector))?.focus();
}

/** @param {HTMLElement} el */
function focusSelector(el) {
  const { action, id, reset } = el.dataset;
  if (action && id) return `[data-action="${action}"][data-id="${CSS.escape(id)}"]`;
  // When confirming, focus goes to "Mégse" (cancel), not to the delete button.
  if (reset) return `[data-reset="cancel"], [data-reset="ask"]`;
  return null;
}

/** @param {string} stepId @param {ScrollLogicalPosition} [block] */
function scrollToStep(stepId, block = "nearest") {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(`step-${stepId}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block });
}

/* ---------- Dialogs ---------- */

/** @param {HTMLDialogElement} dialog */
function openDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

/** @param {HTMLDialogElement} dialog */
function closeDialog(dialog) {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function openSettings() {
  dom.starterName.value = state.prefs.starterName;
  dom.keepAwake.checked = state.prefs.keepAwake;
  dom.keepAwake.disabled = !wakeLock.supported;
  dom.keepAwakeNote.hidden = wakeLock.supported;
  openDialog(dom.settings);
}

/* ---------- Events ---------- */

dom.tabs.innerHTML = tabsHtml(TABS);

dom.tabs.addEventListener("click", event => {
  const button = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target).closest("[data-tab]"));
  if (button) goTo(/** @type {string} */ (button.dataset.tab));
});

dom.variants.addEventListener("click", event => {
  const button = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target).closest("[data-variant]"));
  if (button) setUi(selectVariant(state.ui, /** @type {string} */ (button.dataset.variant)));
});

dom.list.addEventListener("click", event => {
  const button = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target).closest("[data-action]"));
  if (!button) return;
  const { action, id = "" } = button.dataset;
  const { recipeId } = resolveView(state.ui);

  if (action === "step") {
    const previous = state.progress[recipeId];
    const { progress, opened } = toggleStep(RECIPES[recipeId], previous, id);
    setProgress(recipeId, progress);
    if (progress.done[id]) offerUndo(recipeId, previous, id);
    else hideUndo();
    render();
    if (opened) scrollToStep(opened);
    return;
  }
  if (action === "open") updateProgress(p => toggleOpen(p, id));
  if (action === "sub") updateProgress(p => toggleSub(p, id));
  if (action === "tips") {
    const key = `${recipeId}:${id}`;
    if (!state.tipsOpen.delete(key)) state.tipsOpen.add(key);
  }
  render();
});

dom.reset.addEventListener("click", event => {
  const button = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target).closest("[data-reset]"));
  if (!button) return;
  const choice = button.dataset.reset;
  if (choice === "confirm") {
    const { recipeId } = resolveView(state.ui);
    updateProgress(() => emptyProgress(RECIPES[recipeId]));
    hideUndo();
  }
  state.confirmingReset = choice === "ask";
  render();
});

dom.toast.addEventListener("click", event => {
  if (/** @type {HTMLElement} */ (event.target).closest("[data-undo]")) applyUndo();
});

dom.jump.addEventListener("click", () => {
  const { recipeId } = resolveView(state.ui);
  const open = state.progress[recipeId].open;
  if (open) scrollToStep(open, "start");
});

$("helpBtn").addEventListener("click", () => openDialog(dom.help));
$("settingsBtn").addEventListener("click", openSettings);
for (const button of document.querySelectorAll("[data-close]")) {
  button.addEventListener("click", () => closeDialog(/** @type {HTMLDialogElement} */ (button.closest("dialog"))));
}

dom.help.addEventListener("close", () => {
  if (!state.prefs.helpSeen) {
    state.prefs.helpSeen = true;
    savePrefs({ helpSeen: true });
  }
});

dom.settingsForm.addEventListener("submit", event => {
  event.preventDefault();
  savePrefs({ starterName: dom.starterName.value, keepAwake: dom.keepAwake.checked });
  state.prefs = loadPrefs();
  wakeLock.set(state.prefs.keepAwake);
  state.renderedGroup = ""; // variant labels may contain the starter's name too
  closeDialog(dom.settings);
  render();
});

window.addEventListener("hashchange", () => goTo(location.hash.slice(1), { updateHash: false }));

// Refresh the due times ("még 12 perc") periodically, and right away when the page becomes visible again.
setInterval(() => {
  if (document.visibilityState !== "visible") return;
  const { recipeId } = resolveView(state.ui);
  if (Object.keys(dueTimes(RECIPES[recipeId], state.progress[recipeId])).length) render();
}, CLOCK_TICK_MS);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") render(); });

/* ---------- Startup ---------- */

goTo(location.hash.slice(1) || state.ui.tab, { updateHash: false });
{
  // On a return visit, jump to the step the user is on.
  const { recipeId } = resolveView(state.ui);
  const { open } = state.progress[recipeId];
  if (open && open !== RECIPES[recipeId].steps[0].id) scrollToStep(open, "start");
}
if (!state.prefs.helpSeen) openDialog(dom.help);
