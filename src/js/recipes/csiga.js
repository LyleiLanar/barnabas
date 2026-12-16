/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Sourdough cinnamon rolls, with an overnight rest in the fridge.
 * @type {Recipe}
 */
export const csiga = {
  title:"Kovászos fahéjas csiga",
  lead:"12 fahéjas csiga ünnepi reggelire. Este feltekered és a hűtőbe teszed, reggel csak kelni hagyod és kisütöd.",
  key:"csiga-v1",
  trouble:[
    ["Kifolyt a töltelék","Túl puha vagy olvadt volt a vaj, vagy lazán tekerted fel."],
    ["Szétnyíltak a csigák","Nem elég szorosan tekerted, vagy túl korán vágtad fel. A hideg tekercset könnyebb szépen vágni."],
    ["Tömör, nem kelt meg","Kevés ideig kelt reggel. A hűtőből kivéve idő kell neki, amíg újra beindul."],
    ["Kemény lett az alja","Túlsütötted, vagy túl alacsonyra tetted a tepsit. Középső sínen süsd."]
  ],
  steps:[
  {id:"cs-barnabas", name:"Barnabás megetetése", time:"reggel · 4–8 óra",
   tasks:["Etesd meg a finomlisztes Barnabást: 50 g kovász + 60 g liszt + 60 g víz.",
          "Várd meg, amíg a csúcsára ér."],
   tips:["A tésztához 100 g kell, a maradékot eteted tovább."]},

  {id:"cs-hozzavalok", name:"Hozzávalók kikészítése", time:"5 perc",
   tasks:[
     {note:true, t:"Tészta"},
     {sub:"csh1", t:"100 g aktív Barnabás (finomlisztes), a csúcsán"},
     {sub:"csh2", t:"400 g finomliszt (BL55)"},
     {sub:"csh3", t:"150 g langyos tej"},
     {sub:"csh4", t:"1 tojás"},
     {sub:"csh5", t:"50 g cukor"},
     {sub:"csh6", t:"60 g puha vaj"},
     {sub:"csh7", t:"6 g só"},
     {note:true, t:"Töltelék"},
     {sub:"csh8", t:"70 g puha vaj"},
     {sub:"csh9", t:"100 g barna cukor"},
     {sub:"csh10", t:"15 g őrölt fahéj"},
     {note:true, t:"Máz"},
     {sub:"csh11", t:"100 g porcukor + 30 g tej vagy citromlé, vagy 80 g krémsajt porcukorral"}
   ],
   tips:["A töltelékhez a vaj legyen puha és kenhető, de ne olvadt, mert kifolyik.",
         "Kb. 20 × 30 cm-es tepsi vagy 26 cm-es tortaforma kell hozzá."]},

  {id:"cs-dagasztas", name:"Dagasztás", time:"15 perc",
   tasks:["A gép táljában keverd simára Barnabást a langyos tejjel.",
          "Add hozzá a lisztet, a cukrot, a sót és a tojást, és dagaszd 5 percig.",
          "A vajat apránként add hozzá, és dagaszd tovább 5–8 percig, amíg sima és fényes nem lesz."],
   tips:["Ugyanaz a tészta, mint a kalácsé, csak kevesebb."]},

  {id:"cs-keleszt", name:"Kelesztés", time:"3–4 óra",
   tasks:["Tedd olajozott tálba, takard le, és hagyd szobahőn, amíg kb. másfélszeresére nő."],
   tips:["Ha korán kezdted, a végén tehetsz rá egy órát a hűtőben. A hideg tésztát könnyebb nyújtani."]},

  {id:"cs-tekeres", name:"Nyújtás, töltés, vágás", time:"20 perc",
   tasks:["Enyhén lisztezett pulton nyújtsd ki kb. 40 × 30 cm-es téglalappá.",
          "Kend meg egyenletesen a puha vajjal, és szórd meg a fahéjas cukorral.",
          "A hosszabb oldaláról kezdve tekerd fel szorosan, és a végét csípd hozzá.",
          "Vágd 12 egyforma szeletre, és tedd őket kibélelt formába, kis hézaggal egymás mellé."],
   tips:["Cérnával vágd: csúsztasd a tekercs alá, keresztezd fölötte a végeit, és húzd meg. Így nem nyomódik össze.",
         "Előbb vágd félbe, aztán a feleket megint félbe, így egyformák lesznek."]},

  {id:"cs-huto", name:"Hűtő éjszakára", time:"8–14 óra",
   tasks:["Takard le fóliával, és tedd a hűtőbe reggelig."],
   tips:["Ha még aznap sütnéd, hagyd szobahőn kelni 2–3 órát, és utána mehet a sütőbe."]},

  {id:"cs-reggel", name:"Reggeli kelesztés", time:"1–2 óra",
   tasks:["Vedd ki a hűtőből, és hagyd langyos helyen kelni, amíg a csigák megpuffadnak és összeérnek.",
          "Közben melegítsd elő a sütőt 180 °C-ra."],
   tips:["Ha még kicsik és tömörek, adj nekik több időt."]},

  {id:"cs-sutes", name:"Sütés és máz", time:"22–28 perc · 180 °C",
   tasks:["Süsd a középső sínen aranybarnára.",
          "Keverd ki a mázat, és még melegen csorgasd a csigákra."],
   tips:["Ha a tetejük túl gyorsan barnul, takard le alufóliával.",
         "Melegen a legfinomabb, de másnap pár másodperc mikróval újra puha lesz."]}
  ]
};
