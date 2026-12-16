/** The UI's fixed strings, kept in one place. */

/** @type {Record<import("../core/account-sync.js").SyncStatus, string>} */
export const SYNC_MESSAGES = {
  local: "A pipák ezen az eszközön, a böngészőben mentődnek.",
  loading: "Mentés betöltése…",
  ok: "A pipák a fiókodban mentődnek, minden eszközön ugyanazok.",
  slow: "A fiókos mentés most nem érhető el, a pipák addig ezen az eszközön maradnak.",
  err: "Most nem sikerült menteni a fiókodba. A következő pipánál újra megpróbálom.",
};

export const RESET_TEXT = {
  button: "Pipák törlése ebben a receptben",
  question: "Biztosan törlöd a pipákat ebben a receptben?",
  confirm: "Igen, törlöm",
  cancel: "Mégse",
};
