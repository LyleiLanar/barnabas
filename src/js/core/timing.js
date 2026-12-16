/**
 * Várakozások: ha egy kipipálható tételnek van `wait` értéke (perc), kiszámoljuk, mikorra
 * esedékes az előző tétel, vagy az előző lépés befejezésének időpontjához képest.
 * Csak tiszta függvények, az idő mindig paraméterként érkezik.
 */

/** @typedef {import("../recipes/types.js").Recipe} Recipe */
/** @typedef {import("./progress.js").Progress} Progress */

const MINUTE = 60_000;

/**
 * @param {Recipe} recipe
 * @param {Progress} p
 * @returns {Record<string, number>}  tétel id → esedékesség (ms időbélyeg), csak a még nem kipipáltakra.
 */
export function dueTimes(recipe, p) {
  /** @type {Record<string, number>} */
  const due = {};
  recipe.steps.forEach((step, index) => {
    const prev = recipe.steps[index - 1];
    /** @type {number | null} */
    let reference = prev && p.done[prev.id] ? p.doneAt[prev.id] ?? null : null;
    for (const task of step.tasks) {
      if (typeof task !== "object" || !("sub" in task)) continue;
      if (p.sub[task.sub]) {
        reference = p.subAt[task.sub] ?? null;
        continue;
      }
      if (task.wait && reference !== null) due[task.sub] = reference + task.wait * MINUTE;
      // A következő tételek ehhez a még ki nem pipált tételhez igazodnak.
      reference = null;
    }
  });
  return due;
}

/**
 * Rövid magyar időpont: „14:05”, „holnap 9:30”, „tegnap 22:10” vagy „dec. 18. 9:30”.
 * @param {number} ts
 * @param {number} now
 */
export function formatWhen(ts, now) {
  const d = new Date(ts);
  const clock = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  const days = dayDiff(ts, now);
  if (days === 0) return clock;
  if (days === 1) return `holnap ${clock}`;
  if (days === -1) return `tegnap ${clock}`;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}. ${clock}`;
}

/**
 * Mennyi van még hátra: „még 25 perc”, „még 2 óra 5 perc”, vagy „most” ha már esedékes.
 * @param {number} ts
 * @param {number} now
 */
export function formatRemaining(ts, now) {
  const minutes = Math.ceil((ts - now) / MINUTE);
  if (minutes <= 0) return "most";
  if (minutes < 60) return `még ${minutes} perc`;
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return m ? `még ${h} óra ${m} perc` : `még ${h} óra`;
}

const MONTHS = ["jan.", "febr.", "márc.", "ápr.", "máj.", "jún.", "júl.", "aug.", "szept.", "okt.", "nov.", "dec."];

/** Naptári napok különbsége helyi idő szerint. @param {number} ts @param {number} now */
function dayDiff(ts, now) {
  const a = new Date(ts), b = new Date(now);
  const day = (/** @type {Date} */ x) => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  return Math.round((day(a) - day(b)) / 86_400_000);
}
