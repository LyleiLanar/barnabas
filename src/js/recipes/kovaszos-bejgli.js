import { deriveRecipe, replaceSubTexts } from "./derive.js";
import { bejgli } from "./bejgli.js";

/**
 * Sourdough bejgli: the same bejgli with starter instead of yeast, an overnight
 * cold rest and a long rise of about 5–6 hours.
 * @type {import("./types.js").Recipe}
 */
export const kovaszosBejgli = deriveRecipe(bejgli, {
  title: "Bejgli kovásszal",
  key: "bejgli-kovasz-v1",
  lead: "Bejgli Barnabással, bevált kovászos arányokkal. Este bekevered, éjjel a hűtőben érik, másnap töltöd, kb. 6 órát kel szobahőn, és sütöd.",
  renameIds: ["bj-", "bk-"],

  prepend: [
    {
      id: "bk-barnabas", name: "Barnabás megetetése", time: "a bekeverés napján · 4–8 óra",
      tasks: [
        "Etesd meg Barnabást bővebben: 80 g kovász + 80 g liszt + 80 g víz.",
        "Várd meg, amíg a csúcsára ér: a duplájára nő, domború és buborékos.",
      ],
      tips: [
        "Ha hűtőben tartod, előző este vedd ki, és szobahőn etesd meg egyszer.",
        "A tésztához 200 g kell, a maradékot ugyanúgy eteted tovább.",
        "Ha több üvegben tartod, két üvegből is összeszedheted a 200 g-ot.",
        "A csúcsán használd. Az összeesett kovásztól savanyúbb lesz a tészta.",
      ],
    },
  ],

  patch: {
    "bk-hozzavalok": step => ({
      ...step,
      tasks: replaceSubTexts(step.tasks, {
        bjh1: "500 g finomliszt (BL55)",
        bjh2: "200 g hideg vaj (vagy 130 g vaj + 70 g zsír)",
        bjh3: "200 g aktív Barnabás, a csúcsán",
        bjh4: "125 g hideg tej",
        bjh5: "50 g porcukor",
      }),
      tips: [
        "Az arányok egy bevált kovászos bejgli receptet követnek (Kovásztündér). Azért kell bele 200 g kovász, mert a vajas tésztában lassan dolgozik.",
        ...step.tips,
      ],
    }),

    "bk-teszta": step => ({
      ...step,
      tasks: step.tasks.map((task, i) =>
        i === 0 ? "Barnabást keverd simára a hideg tejjel és a tojássárgájával."
        : i === 2 ? "Add hozzá a sót, a porcukrot és a citromhéjat, majd a kovászos tejet."
        : task),
    }),

    "bk-pihentetes": step => ({
      ...step,
      name: "Érlelés hűtőben",
      time: "1–2 óra + egy éjszaka",
      tasks: [
        "Gyúrás után takard le, és hagyd 1–2 órát szobahőn pihenni.",
        "Oszd a tésztát 4 egyforma részre, lapítsd korongra, és csomagold fóliába.",
        "Tedd a hűtőbe egy éjszakára, 12–24 órára.",
      ],
      tips: [
        "A sok vaj lassítja a kovászt, ezért kell neki a hosszú érlelés.",
        "24 óránál tovább ne hagyd, mert savanyú lesz.",
        "Ha biztosra mennél, a kovász mellé tegyél 5–10 g friss élesztőt is.",
      ],
    }),

    "bk-kenes1": step => ({
      ...step,
      name: "Kenés sárgájával, kelesztés",
      time: "kb. 3 óra · 20–24 °C",
      tasks: [
        "Kend meg a rudak tetejét és oldalát a felvert tojássárgájával.",
        "Hagyd szobahőn, huzatmentes helyen kelni és száradni kb. 3 órát.",
      ],
      tips: [
        "A kovászos bejglinek sokkal hosszabb kelés kell, mint az élesztősnek: összesen kb. 6 óra. Ne tedd hűvös helyre.",
        "Ecsettel vékonyan kend, ne álljon meg rajta a tojás.",
        "20 foknál hűvösebb lakásban számolj több idővel.",
      ],
    }),

    "bk-kenes2": step => ({
      ...step,
      name: "Kenés fehérjével, tovább kelesztés",
      time: "kb. 2–3 óra",
      tasks: [
        "Ha a sárgája megszáradt és matt, kend meg vékonyan a felvert tojásfehérjével.",
        "Hagyd kelni még kb. 3 órát, amíg a rudak kicsit megpuffadnak, és a felületük száraz, finoman repedezett lesz.",
        "Az utolsó fél órában melegítsd elő a sütőt 180 °C-ra, alsó-felső sütésre.",
      ],
      tips: [
        "A márványos mintát a két tojásréteg száradása adja.",
        "Ha a felülete még ragacsos, várj vele tovább.",
        "24 fokon összesen kb. 5 óra kelés elég. Ha a teteje már repedezik, ne várj tovább, kapcsold be a sütőt, mert túlkelve sütés közben oldalt felnyílik.",
        "A mákos töltelék legyen kenhető, de ne nagyon nedves. A túl laza töltelék sütés közben gőzölög, és szétfeszíti a rudat.",
      ],
    }),
  },

  extraTrouble: [
    ["Tömör, kemény lett, alig nőtt", "Kevés ideig kelt formázás után. A kovászos bejglinek kb. 6 óra kell szobahőn."],
    ["Savanykás lett", "Túlérett, már összeesett kovászt használtál, vagy a tészta 24 óránál tovább érett a hűtőben."],
  ],
});
