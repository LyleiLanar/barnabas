import { deriveRecipe, insertAt } from "./derive.js";
import { kovaszosCipo } from "./kovaszos-cipo.js";

/**
 * Barnabás kenyere: a kovászos cipó magvas, részben teljes kiőrlésű változata.
 * @type {import("./types.js").Recipe}
 */
export const barnabasKenyere = deriveRecipe(kovaszosCipo, {
  title: "Barnabás kenyere",
  key: "barnabas-v1",
  lead: "Magvas, félig teljes kiőrlésű kovászos cipó. Előző este beáztatod a magokat, reggel megeteted Barnabást, délután bekevered a tésztát, éjjel a hűtőben kel, másnap reggel sütsz.",
  renameIds: ["s-", "b-"],

  prepend: [
    {
      id: "b-magok", name: "Magok beáztatása", time: "előző este",
      tasks: [
        { sub: "bm1", t: "60 g magkeverék: lenmag, napraforgó, tökmag, szezám vagy zabpehely" },
        { sub: "bm2", t: "60 g víz" },
        "Keverd össze egy kis tálban, takard le, és hagyd reggelig szobahőn.",
      ],
      tips: [
        "A lenmag beáztatva nyálkás, kocsonyás lesz. Ez normális, ettől marad szaftos a kenyér.",
        "Ha előtte serpenyőben megpirítod a napraforgót és a tökmagot, sokkal ízesebb lesz.",
        "Ha elfelejtetted, forró vízzel 1 óra áztatás is elég.",
        "Beáztatás nélkül a magok kiszívnák a vizet a tésztából, és tömör lenne a kenyér.",
      ],
    },
  ],

  patch: {
    "b-frissites": step => ({ ...step, name: "Barnabás megetetése" }),

    "b-hozzavalok": step => ({
      ...step,
      tasks: [
        { sub: "bh1", t: "100 g aktív kovász (Barnabás), a csúcsán" },
        { sub: "bh2", t: "350 g kenyérliszt (BL80)" },
        { sub: "bh3", t: "150 g teljes kiőrlésű liszt" },
        { sub: "bh4", t: "350 g langyos víz" },
        { sub: "bh5", t: "9 g só" },
        { sub: "bh6", t: "a beáztatott magok" },
      ],
      tips: [
        "A teljes kiőrlésű liszt több vizet köt meg, ezért kell több víz, mint a sima kovászos kenyérbe.",
        "Ha bekeverés után még mindig keménynek érzed, adj hozzá 10–20 g vizet.",
        "A teljes kiőrlésű liszt lehet búza, tönköly vagy rozs is. Rozzsal ragacsosabb, de nagyon ízes lesz.",
      ],
    }),

    "b-bekeveres": step => ({
      ...step,
      tasks: step.tasks.map(task => (typeof task === "string" ? task.replace("300 g vizet", "330 g vizet") : task)),
    }),

    "b-hajtogatas": step => ({
      ...step,
      tasks: insertAt(step.tasks, 1, {
        note: true,
        t: "Az első hajtogatás előtt csorgasd le a magokat, terítsd szét a tészta tetején, és a hajtogatással dolgozd bele őket.",
      }),
      tips: [...step.tips, "A magoktól a tészta kicsit lassabban kel, ezért ne siettesd."],
    }),
  },

  extraTrouble: [
    ["A magok kipotyognak szeleteléskor", "Kevés ideig áztak, vagy nem keveredtek el egyenletesen. Legközelebb az első két hajtogatásnál is dolgozd őket."],
  ],
});
