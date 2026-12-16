/**
 * Keeps the screen awake (Screen Wake Lock API) so nobody has to wake the phone
 * with floury hands while baking. Where it is unsupported or not allowed, it
 * silently does nothing.
 */
export function createWakeLock() {
  const api = /** @type {any} */ (navigator).wakeLock;
  let wanted = false;
  /** @type {any} */
  let sentinel = null;

  async function acquire() {
    if (!api || !wanted || sentinel || document.visibilityState !== "visible") return;
    try {
      sentinel = await api.request("screen");
      sentinel.addEventListener("release", () => { sentinel = null; });
    } catch {
      sentinel = null;
    }
  }

  // The browser releases the lock when the page is hidden; request it again on return.
  document.addEventListener("visibilitychange", acquire);
  // Some browsers only grant it after a user gesture.
  document.addEventListener("pointerdown", acquire, { passive: true });

  return {
    supported: Boolean(api),
    /** @param {boolean} on */
    set(on) {
      wanted = on;
      if (on) acquire();
      else {
        sentinel?.release?.();
        sentinel = null;
      }
    },
  };
}
