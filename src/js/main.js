import { RECIPES, RECIPE_IDS } from "./recipes/index.js";
import { TABS } from "./config/navigation.js";
import { normalizeUi, navigate, selectVariant, resolveView } from "./core/routing.js";
import { restoreProgress, normalizeProgress, emptyProgress, toggleStep, toggleSub, toggleOpen, countDone, hasProgress } from "./core/progress.js";
import { readJson, writeJson } from "./core/storage.js";
import { connectAccountSync } from "./core/account-sync.js";
import { tabsHtml, variantGroupHtml, stepsHtml, troubleHtml, resetHtml } from "./ui/templates.js";
import { SYNC_MESSAGES } from "./ui/text.js";

/** @typedef {import("./core/progress.js").Progress} Progress */

/** A felület állapota (aktív fül és változatok). A kulcs a régi oldallal közös. */
const UI_STORAGE_KEY = "kenyer-ui-v1";

const $ = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));
const dom = {
  h1: $("h1"), tabs: $("tabs"), variants: $("variants"), lead: $("lead"),
  bar: $("bar"), count: $("count"), sync: $("sync"),
  list: $("list"), trouble: $("trouble"), reset: $("resetRow"),
};

const state = {
  ui: normalizeUi(readJson(UI_STORAGE_KEY)),
  /** @type {Record<string, Progress>} */
  progress: Object.fromEntries(RECIPE_IDS.map(id => [id, restoreProgress(RECIPES[id], readJson(RECIPES[id].key))])),
  /** Lenyitott tipp-panelek, „receptId:lépésId” formában. Nem mentődik. */
  tipsOpen: new Set(),
  confirmingReset: false,
  /** Melyik fül változatválasztója van épp kirajzolva. */
  renderedGroup: "",
};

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

/* ---------- Állapotváltások ---------- */

/** @param {(p: Progress) => Progress} change */
function updateProgress(change) {
  const { recipeId } = resolveView(state.ui);
  state.progress[recipeId] = change(state.progress[recipeId]);
  writeJson(RECIPES[recipeId].key, state.progress[recipeId]);
  sync.schedulePush();
}

/** @param {import("./core/routing.js").UiState} ui */
function setUi(ui) {
  state.ui = ui;
  state.confirmingReset = false;
  writeJson(UI_STORAGE_KEY, ui);
  render();
}

/**
 * @param {string} name  Fül azonosító vagy régi link (pl. „kovaszos”).
 * @param {{ updateHash?: boolean }} [options]
 */
function goTo(name, { updateHash = true } = {}) {
  const ui = navigate(state.ui, name);
  if (updateHash && location.hash !== `#${ui.tab}`) {
    try { history.replaceState(null, "", `#${ui.tab}`); } catch { location.hash = ui.tab; }
  }
  setUi(ui);
}

/* ---------- Kirajzolás ---------- */

function render() {
  const { tab, variantId, recipeId } = resolveView(state.ui);
  const recipe = RECIPES[recipeId];
  const progress = state.progress[recipeId];

  dom.h1.textContent = tab.title;
  dom.lead.textContent = recipe.lead;

  for (const button of dom.tabs.querySelectorAll("[data-tab]")) {
    button.setAttribute("aria-selected", String(/** @type {HTMLElement} */ (button).dataset.tab === tab.id));
  }
  if (state.renderedGroup !== tab.id) {
    dom.variants.innerHTML = variantGroupHtml(tab);
    state.renderedGroup = tab.id;
  }
  for (const button of dom.variants.querySelectorAll("[data-variant]")) {
    button.setAttribute("aria-pressed", String(/** @type {HTMLElement} */ (button).dataset.variant === variantId));
  }

  keepFocus(dom.list, () => {
    dom.list.setAttribute("aria-labelledby", `tab-${tab.id}`);
    dom.list.innerHTML = stepsHtml(recipe, progress, stepId => state.tipsOpen.has(`${recipeId}:${stepId}`));
  });
  dom.trouble.innerHTML = troubleHtml(recipe);

  const { done, total } = countDone(recipe, progress);
  dom.count.textContent = `${done} / ${total} kész`;
  dom.bar.style.width = `${total ? (done / total) * 100 : 0}%`;

  keepFocus(dom.reset, () => { dom.reset.innerHTML = resetHtml(state.confirmingReset); });
}

/**
 * Újrarajzolás után a fókusz ugyanarra a gombra kerül vissza, így billentyűzettel is
 * folyamatosan lehet pipálni.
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
  // A megerősítésnél a „Mégse” kapja a fókuszt, nem a törlés.
  if (reset) return `[data-reset="cancel"], [data-reset="ask"]`;
  return null;
}

/** @param {string} stepId */
function scrollToStep(stepId) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(`step-${stepId}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
}

/* ---------- Események ---------- */

dom.tabs.innerHTML = tabsHtml(TABS);

dom.tabs.addEventListener("click", event => {
  const button = /** @type {HTMLElement} */ (event.target).closest("[data-tab]");
  if (button) goTo(/** @type {string} */ (/** @type {HTMLElement} */ (button).dataset.tab));
});

dom.variants.addEventListener("click", event => {
  const button = /** @type {HTMLElement} */ (event.target).closest("[data-variant]");
  if (button) setUi(selectVariant(state.ui, /** @type {string} */ (/** @type {HTMLElement} */ (button).dataset.variant)));
});

dom.list.addEventListener("click", event => {
  const button = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target).closest("[data-action]"));
  if (!button) return;
  const { action, id = "" } = button.dataset;
  const { recipeId } = resolveView(state.ui);

  if (action === "step") {
    let opened = null;
    updateProgress(p => {
      const result = toggleStep(RECIPES[recipeId], p, id);
      opened = result.opened;
      return result.progress;
    });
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
  }
  state.confirmingReset = choice === "ask";
  render();
});

window.addEventListener("hashchange", () => goTo(location.hash.slice(1), { updateHash: false }));

/* ---------- Indulás ---------- */

goTo(location.hash.slice(1) || state.ui.tab, { updateHash: false });
