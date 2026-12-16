/**
 * A képernyő ébren tartása (Screen Wake Lock API), hogy sütés közben, lisztes kézzel
 * ne kelljen felébreszteni a telefont. Ahol nem támogatott vagy nem engedélyezett,
 * csendben nem csinál semmit.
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

  // Váltás után a böngésző elengedi a zárat, visszatéréskor újra kérjük.
  document.addEventListener("visibilitychange", acquire);
  // Néhány böngésző csak felhasználói művelet után engedi.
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
