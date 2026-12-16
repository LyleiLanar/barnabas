/**
 * Fiókos mentés a claude.ai oldalon (`db` képesség).
 *
 * A pipák a bejelentkezett néző saját, privát dokumentumába kerülnek:
 * `data/users/<azonosító>/progress` → `{ v: 1, states: { <receptId>: Progress } }`.
 * Ha ez nem érhető el (kijelentkezve, GitHub Pages, helyi fájl), csak a böngésző tárol.
 */

/** @typedef {"local" | "loading" | "ok" | "slow" | "err"} SyncStatus */

const PUSH_DELAY_MS = 700;
const SLOW_AFTER_MS = 10_000;
const FATAL_CODES = new Set(["invalid_argument", "revoked", "not_granted"]);

/**
 * @param {object} options
 * @param {() => Record<string, unknown>} options.collect       Az összes recept aktuális állapota.
 * @param {(remote: Record<string, unknown>) => void} options.apply  Távoli állapot betöltése.
 * @param {() => boolean} options.hasLocalProgress              Van-e már pipa a böngészőben.
 * @param {(status: SyncStatus) => void} options.onStatus
 * @returns {{ schedulePush: () => void }}
 */
export function connectAccountSync({ collect, apply, hasLocalProgress, onStatus }) {
  /** @type {any} */
  let docRef = null;
  let writing = false;
  let dirty = false;
  let migrated = false;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let pushTimer;

  function fallBackToLocal() {
    docRef = null;
    onStatus("local");
  }

  function schedulePush() {
    if (!docRef) return;
    dirty = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flush, PUSH_DELAY_MS);
  }

  async function flush() {
    if (writing || !dirty || !docRef) return;
    writing = true;
    dirty = false;
    try {
      await docRef.set(JSON.parse(JSON.stringify({ v: 1, states: collect() })));
      onStatus("ok");
    } catch (e) {
      if (FATAL_CODES.has(/** @type {any} */ (e)?.code)) fallBackToLocal();
      else onStatus("err");
    }
    writing = false;
    if (dirty) flush();
  }

  /** @param {any} snap */
  function onSnapshot(snap) {
    const fresh = !snap.metadata.fromCache;
    if (snap.exists) {
      // Saját, még úton lévő írás közben nem írjuk felül a helyi állapotot.
      if (dirty || (writing && !snap.metadata.hasPendingWrites)) return;
      apply(snap.data()?.states ?? {});
      if (fresh) onStatus("ok");
    } else if (fresh) {
      onStatus("ok");
      // Első belépés: a böngészőben már meglévő pipák feltöltése.
      if (!migrated) {
        migrated = true;
        if (hasLocalProgress()) schedulePush();
      }
    }
  }

  async function start() {
    const claude = /** @type {any} */ (globalThis).claude;
    if (typeof claude?.use !== "function") return onStatus("local");
    onStatus("loading");
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    const uid = user ? await user.id() : null;
    if (!db || !uid) return onStatus("local");

    docRef = db.doc(`data/users/${uid}/progress`);
    const slow = setTimeout(() => onStatus("slow"), SLOW_AFTER_MS);
    docRef.onSnapshot(
      /** @param {any} snap */ snap => {
        if (!snap.metadata.fromCache) clearTimeout(slow);
        onSnapshot(snap);
      },
      () => {
        clearTimeout(slow);
        fallBackToLocal();
      },
    );
  }

  start().catch(fallBackToLocal);
  return { schedulePush };
}
