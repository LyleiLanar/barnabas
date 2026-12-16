/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Classic yeasted bejgli with poppy seed and walnut fillings, 4 rolls.
 * @type {Recipe}
 */
export const bejgli = {
  title:"Bejgli",
  lead:"Klasszikus mákos és diós bejgli, 4 rúd. A tésztát és a töltelékeket előző nap is elkészítheted. A titok a hideg töltelék és a kétszeri kenés.",
  key:"bejgli-v1",
  trouble:[
    ["Megrepedt a teteje","Langyos vagy túl híg volt a töltelék, túl szorosan tekerted, vagy a tészta megkelt sütés előtt. A szurkálást se hagyd ki."],
    ["Üreg van a szeletben a töltelék és a tészta között","Túl vastagon vagy egyenetlenül kented a tölteléket. Kend vékonyan és egyenletesen, és tekerés közben kicsit nyomkodd a tésztához."],
    ["Nem lett márványos a teteje","Nem száradt meg eléggé a két kenés között, vagy meleg helyen állt."],
    ["Kemény, száraz lett a tészta","Túl sokáig gyúrtad, vagy túlsütötted. Aranybarnánál vedd ki."],
    ["Kifolyt a töltelék","Nem hajtottad be a rövid oldalakat, vagy túl sok töltelék került bele."]
  ],
  steps:[
  {id:"bj-hozzavalok", name:"Hozzávalók kikészítése", time:"10 perc",
   tasks:[
     {note:true, t:"Tészta (4 rúdhoz)"},
     {sub:"bjh1", t:"500 g finomliszt (BL55)"},
     {sub:"bjh2", t:"250 g hideg vaj"},
     {sub:"bjh3", t:"25 g friss élesztő"},
     {sub:"bjh4", t:"100 g langyos tej"},
     {sub:"bjh5", t:"30 g porcukor"},
     {sub:"bjh6", t:"1 tojássárgája"},
     {sub:"bjh7", t:"1 csipet só és 1 citrom reszelt héja"},
     {note:true, t:"Mákos töltelék (2 rúdhoz)"},
     {sub:"bjh8", t:"250 g darált mák"},
     {sub:"bjh9", t:"150–180 g cukor és 20 g méz"},
     {sub:"bjh10", t:"150 g tej"},
     {sub:"bjh11", t:"1 citrom reszelt héja, 50 g mazsola (elhagyható)"},
     {note:true, t:"Diós töltelék (2 rúdhoz)"},
     {sub:"bjh12", t:"250 g darált dió"},
     {sub:"bjh13", t:"150–180 g cukor"},
     {sub:"bjh14", t:"125 g tej"},
     {sub:"bjh15", t:"1 citrom reszelt héja, 1 csipet fahéj, 50 g mazsola (elhagyható)"},
     {note:true, t:"Kenéshez"},
     {sub:"bjh16", t:"2 tojás, a sárgája és a fehérje külön"}
   ],
   tips:["Ha csak mákosat vagy csak diósat szeretnél, a választott töltelékből készíts dupla adagot.",
         "A mazsolát előtte áztasd be langyos vízbe vagy egy kevés rumba, attól szaftosabb lesz.",
         "Mérj konyhai mérleggel, a bejglinél is sokat számít a pontosság."]},

  {id:"bj-teszta", name:"A tészta összeállítása", time:"15 perc",
   tasks:["Az élesztőt morzsold a langyos tejbe, adj hozzá egy kávéskanálnyit a porcukorból, és hagyd 10 percig felfutni.",
          "Egy tálban morzsold el a lisztet a hideg, kockára vágott vajjal, amíg morzsás nem lesz.",
          "Add hozzá a sót, a maradék porcukrot és a citromhéjat, majd a tojássárgáját és az élesztős tejet.",
          "Gyorsan gyúrd össze sima tésztává, csak addig, amíg összeáll."],
   tips:["A vaj legyen hideg, ettől lesz omlós a tészta.",
         "Géppel is megy: dagasztókarral, alacsony fokozaton 2–3 perc.",
         "Ha morzsás marad, adj hozzá 15–30 g tejet. Ha ragad, egy kevés lisztet.",
         "A sok gyúrástól rugós lesz, és nehezen nyújtható."]},

  {id:"bj-pihentetes", name:"Pihentetés hűtőben", time:"1 óra – egy éjszaka",
   tasks:["Oszd a tésztát 4 egyforma részre, lapítsd korongra, és csomagold fóliába.",
          "Tedd a hűtőbe legalább 1 órára."],
   tips:["Mérleggel oszd el, így egyforma rudak lesznek, és egyszerre sülnek meg.",
         "Előző nap is elkészítheted, egy éjszakát nyugodtan bírja a hűtőben."]},

  {id:"bj-toltelek", name:"A töltelékek főzése", time:"20 perc + hűlés",
   tasks:["Mákos: a tejet a cukorral és a mézzel forrald fel, keverd bele a mákot, a citromhéjat és a mazsolát, és kevergetve főzd 2–3 percig sűrűre.",
          "Diós: ugyanígy, a tejet a cukorral forrald fel, és keverd bele a diót, a citromhéjat, a fahéjat és a mazsolát.",
          "Hagyd mindkettőt teljesen kihűlni."],
   tips:["A töltelék legyen hideg és sűrű, jól kenhető. A meleg vagy híg töltelék megrepeszti a bejglit.",
         "Ha túl híg lett, keverj bele 1–2 evőkanál zsemlemorzsát vagy darált kekszet.",
         "A töltelékeket is elkészítheted előző nap, és hűtőben tarthatod."]},

  {id:"bj-tekeres", name:"Nyújtás, töltés, tekerés", time:"20 perc",
   tasks:["Egy tésztadarabot nyújts ki enyhén lisztezett pulton kb. 25 × 30 cm-es, 3–4 mm vastag téglalappá.",
          "Kend rá egyenletesen az egyik tölteléket, a széleken hagyj 1–2 cm-t szabadon.",
          "Hajtsd be a két rövidebb oldalát, és a hosszabb oldaláról kezdve tekerd fel lazán.",
          "Varrással lefelé tedd sütőpapíros tepsire. A többi rúddal ugyanígy, egymástól 5 cm-re."],
   tips:["Ne tekerd szorosan, mert a töltelék sütés közben dagad, és szétfeszíti a tésztát.",
         "A töltelékréteg legyen mindenhol egyforma vastag, így nem lesz üreg a szeletekben.",
         "Amíg az egyik rúddal dolgozol, a többi tészta maradjon a hűtőben."]},

  {id:"bj-kenes1", name:"Kenés tojássárgájával", time:"20–30 perc száradás",
   tasks:["Kend meg a rudak tetejét és oldalát a felvert tojássárgájával.",
          "Hagyd hűvös helyen száradni, amíg a felülete matt nem lesz."],
   tips:["Hűvös helyen száradjon, ne melegben, mert a tészta nem kelhet meg.",
         "Ecsettel vékonyan kend, ne álljon meg rajta a tojás."]},

  {id:"bj-kenes2", name:"Kenés tojásfehérjével", time:"30–60 perc száradás",
   tasks:["Kend meg a rudakat vékonyan a felvert tojásfehérjével.",
          "Hagyd újra száradni, amíg a felülete fényes és száraz nem lesz.",
          "Közben melegítsd elő a sütőt 180 °C-ra, alsó-felső sütésre."],
   tips:["A két kenés és a száradás adja a márványos, repedezett mintát a tetején.",
         "Ha a felülete még ragacsos, várj vele tovább."]},

  {id:"bj-szurkalas", name:"Szurkálás", time:"2 perc",
   tasks:["Hurkapálcával szurkáld meg a rudakat oldalt és felül, kb. 2 cm-enként, egészen a töltelékig."],
   tips:["A lyukakon át távozik a gőz, így a bejgli nem reped meg."]},

  {id:"bj-sutes", name:"Sütés", time:"25–35 perc · 180 °C",
   tasks:["Tedd a tepsit a sütő középső sínjére.",
          "Süsd aranybarnára, fényesre."],
   tips:["Közben ne nyitogasd a sütőt.",
         "Légkeveréssel 160–170 °C elég.",
         "Ha egyenetlenül barnul, félidőben fordítsd meg a tepsit."]},

  {id:"bj-hutes", name:"Hűtés és szeletelés", time:"legalább 2–3 óra",
   tasks:["Hagyd 10 percig a tepsiben, aztán tedd rácsra.",
          "Csak teljesen kihűlve szeleteld, éles, fogazott késsel."],
   tips:["Másnap a legfinomabb, addigra összeérnek az ízek.",
         "Fóliába vagy alufóliába csomagolva hűvös helyen 1–2 hétig eláll.",
         "Egészben vagy szeletelve le is fagyaszthatod."]}
  ]
};
