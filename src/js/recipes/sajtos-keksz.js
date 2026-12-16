/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Sajtos keksz a felesleg (kidobott) kovászból.
 * @type {Recipe}
 */
export const sajtosKeksz = {
  title:"Sajtos kovászkeksz",
  lead:"Ropogós sajtos keksz a kidobott kovászból. Nem kell aktívnak lennie, egy hétig gyűjtheted a hűtőben. Szép ajándék egy üvegben.",
  key:"keksz-v1",
  trouble:[
    ["Nem lett ropogós","Túl vastagra nyújtottad, vagy kevés ideig sült. Tedd vissza még 5 percre."],
    ["A széle megégett, a közepe puha","A szélső darabok hamarabb sülnek. Szedd ki őket előbb, a többit süsd tovább."],
    ["Tárolás közben megpuhult","Nem volt légmentes az üveg. 150 °C-on 5 perc alatt újra ropogós lesz."]
  ],
  steps:[
  {id:"kk-gyujtes", name:"Kovász gyűjtése", time:"pár nap",
   tasks:["Az etetéseknél kimaradó kovászt gyűjtsd egy üvegben a hűtőben, amíg összejön 200 g."],
   tips:["Ha több kovászod van, mindegyikből mehet bele, akár vegyesen is.",
         "Egy hétnél tovább ne tárold, és ha penészes, dobd ki."]},

  {id:"kk-hozzavalok", name:"Hozzávalók kikészítése", time:"5 perc",
   tasks:[
     {sub:"kkh1", t:"200 g kidobott kovász"},
     {sub:"kkh2", t:"100 g liszt (lehet teljes kiőrlésű is)"},
     {sub:"kkh3", t:"50 g puha vaj vagy 40 g olívaolaj"},
     {sub:"kkh4", t:"60 g reszelt sajt (parmezán, trappista vagy cheddar)"},
     {sub:"kkh5", t:"4 g só + a tetejére pelyhes só"},
     {sub:"kkh6", t:"ízlés szerint: szezám, köménymag, rozmaring vagy chilipehely"}
   ],
   tips:["Minél savanyúbb a kovász, annál karakteresebb lesz a keksz.",
         "Teljes kiőrlésű liszttel ízesebb és rusztikusabb."]},

  {id:"kk-teszta", name:"A tészta összeállítása", time:"5 perc + 30 perc",
   tasks:["Keverd össze az összes hozzávalót sima, gyúrható tésztává.",
          "Csomagold fóliába, és tedd a hűtőbe legalább 30 percre."],
   tips:["Ha ragad, adj hozzá egy kevés lisztet, ha morzsás, egy kanál vizet.",
         "Akár egy éjszakára is hűtőben hagyhatod."]},

  {id:"kk-nyujtas", name:"Nyújtás és vágás", time:"15 perc",
   tasks:["Nyújtsd ki sütőpapíron nagyon vékonyra, kb. 2 mm-esre.",
          "Derelyevágóval vagy késsel vágd kockákra, és villával szurkáld meg.",
          "Szórd meg pelyhes sóval és magokkal, és nyomkodd őket bele kicsit.",
          "Melegítsd elő a sütőt 180 °C-ra."],
   tips:["Minél vékonyabb, annál ropogósabb lesz.",
         "Nem kell szétszedni a darabokat, sülés közben szétválnak."]},

  {id:"kk-sutes", name:"Sütés", time:"18–25 perc · 180 °C",
   tasks:["Süsd a sütőpapírral együtt tepsin, amíg aranyszínű és ropogós nem lesz.",
          "A szélső darabokat, ha hamarabb megbarnulnak, szedd ki előbb."],
   tips:["Kihűlve lesz igazán ropogós, ezért ne ijedj meg, ha melegen még kicsit hajlik."]},

  {id:"kk-tarolas", name:"Hűtés és tárolás", time:"30 perc",
   tasks:["Hagyd rácson teljesen kihűlni.",
          "Tedd légmentesen záródó üvegbe vagy dobozba."],
   tips:["Így 1–2 hétig ropogós marad.",
         "Ajándéknak szép egy befőttesüvegben, masnival."]}
  ]
};
