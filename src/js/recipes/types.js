/**
 * Recept-adatmodell. Ez a fájl csak típusleírást tartalmaz (JSDoc), futó kódot nem.
 *
 * @typedef {string} PlainTask
 *   Egyszerű teendő, pöttyös listaelemként jelenik meg.
 * @typedef {{ note: true, t: string }} NoteTask
 *   Halványabb megjegyzés vagy alcím a teendők között.
 * @typedef {{ sub: string, t: string }} CheckTask
 *   Külön kipipálható tétel (pl. egy hozzávaló). A `sub` a recepten belül egyedi.
 * @typedef {PlainTask | NoteTask | CheckTask} Task
 *
 * @typedef {object} Step
 * @property {string} id      A recepten belül egyedi azonosító. A mentett pipák erre hivatkoznak, ne nevezd át.
 * @property {string} name    A lépés címe.
 * @property {string} time    Rövid időtartam vagy időpont (pl. "15 perc · 180 °C").
 * @property {Task[]} tasks   Teendők.
 * @property {string[]} tips  Az „i” gomb mögötti tippek.
 *
 * @typedef {[string, string]} Trouble  [tünet, magyarázat]
 *
 * @typedef {object} Recipe
 * @property {string} title     A recept címe.
 * @property {string} lead      Bevezető mondat a fejlécben.
 * @property {string} key       localStorage-kulcs a böngészős mentéshez. Ne változtasd meg, különben elvesznek a pipák.
 * @property {Trouble[]} trouble  Hibakereső.
 * @property {Step[]} steps     Lépések sorrendben.
 */
export {};
