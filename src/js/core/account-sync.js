/**
 * Account-backed saving on claude.ai (the `db` capability).
 *
 * Ticks go into the signed-in viewer's own private document:
 * `data/users/<id>/progress` → `{ v: 1, states: { <recipeId>: Progress } }`.
 * When that is unavailable (signed out, GitHub Pages, local file), only the browser stores them.
 */

/** @typedef {"local" | "loading" | "ok" | "slow" | "err"} SyncStatus */

const PUSH_DELAY_MS = 700;
const SLOW_AFTER_MS = 10_000;
const FATAL_CODES = new Set(["invalid_argument", "revoked", "not_granted"]);

/**
 * @param {object} options
 * @param {() => Record<string, unknown>} options.collect
 * @param {(remote: Record<string, unknown>) => void} options.apply
 * @param {() => boolean} options.hasLocalProgress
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
      // Don't overwrite local state while our own write is still in flight.
      if (dirty || (writing && !snap.metadata.hasPendingWrites)) return;
      apply(snap.data()?.states ?? {});
      if (fresh) onStatus("ok");
    } else if (fresh) {
      onStatus("ok");
      // First sign-in: upload the ticks already stored in the browser.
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
