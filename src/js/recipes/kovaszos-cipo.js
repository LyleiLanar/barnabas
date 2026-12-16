/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Sourdough loaf: a two-day process with an overnight rise in the fridge.
 * @type {Recipe}
 */
export const kovaszosCipo = {
  title:"Kovászos kenyér",
  lead:"Kétnapos menet: reggel felfrissíted a kovászt, délután bekevered a tésztát, éjjel a hűtőben kel, másnap reggel sütsz.",
  key:"kovaszos-v1",
  trouble:[
    ["Lapos lett, szétfolyt","Túl sokáig kelt az első kelesztésnél, vagy nem volt elég feszes a formázás."],
    ["Tömör, felül egy nagy lyukkal","Kevés volt a kelesztés, vagy a kovász még nem volt a csúcsán, amikor bekeverted."],
    ["Túl savanyú","Túlérett, már összeesett kovászt használtál, vagy túl sokáig volt a hűtőben."],
    ["Leragadt a szakajtóhoz","Kevés volt a liszt a ruhán. Legközelebb rizsliszttel vagy búzadarával keverd."],
    ["Sápadt a héja","Rövid volt a sütés. A búra levétele után merd sötétbarnára sütni."]
  ],
  steps:[
  {id:"s-frissites", name:"A kovász felfrissítése", time:"reggel · 4–8 óra",
   tasks:["Etesd meg a kovászt reggel, ahogy szoktad: 50 g kovász + 50 g liszt + 50 g víz.",
          "Húzd a gumit a szintjéhez, és várd meg, amíg a csúcsára ér.",
          {note:true, t:"Kész, ha a duplájára nőtt, a teteje domború és buborékos, és egy kanálnyi fennmarad egy pohár víz tetején (úszópróba)."}],
   tips:["A csúcsán használd, ne akkor, amikor már összeesett. 24 °C-on ez általában 4–8 óra.",
         "A tésztához 100 g kell. Ami marad, az lesz a következő kovászod: ugyanúgy eteted tovább, vagy hűtőbe teszed.",
         "Ha az úszópróba nem sikerül, várj még 1 órát, és próbáld újra."]},

  {id:"s-hozzavalok", name:"Hozzávalók kikészítése", time:"5 perc",
   tasks:[
     {sub:"sh1", t:"100 g aktív kovász, a csúcsán"},
     {sub:"sh2", t:"450 g kenyérliszt (BL80)"},
     {sub:"sh3", t:"50 g teljes kiőrlésű liszt"},
     {sub:"sh4", t:"320 g langyos víz"},
     {sub:"sh5", t:"10 g só"}
   ],
   tips:["Ez egy kezdőbarát, nem túl lágy tészta. Ha később lyukacsosabb bélzetet szeretnél, emeld a vizet 340–350 g-ra.",
         "A teljes kiőrlésű liszt elhagyható, akkor 500 g kenyérliszt kell.",
         "Ide nem kell élesztő, cukor és olaj sem."]},

  {id:"s-bekeveres", name:"Bekeverés és pihentetés", time:"5 perc + 30 perc",
   tasks:["A gép táljába önts 300 g vizet, add hozzá a kovászt, és kanállal keverd el, amíg nagyjából feloldódik. A maradék 20 g vizet tedd félre.",
          "Add hozzá a liszteket, és a dagasztókarral, a legalacsonyabb fokozaton keverd 1–2 percig, amíg nem marad száraz liszt. Most még nem kell simának lennie.",
          "Takard le a tálat, és pihentesd 30 percig. A gépen is maradhat.",
          "Szórd rá a sót, és öntsd rá a félretett 20 g vizet. Ezeket a dagasztás dolgozza bele."],
   tips:["Kézzel is megy: egy nagy tálban keverd össze, a pihentetés után pedig a sót a 20 g vízzel nyomkodd, gyúrd bele.",
         "A 30 perces pihenő alatt a liszt magába szívja a vizet, és a sikér magától fejlődni kezd. Így kevesebbet kell dagasztani.",
         "A só azért megy bele később, mert lassítja a kovászt és a sikér fejlődését."]},

  {id:"s-dagasztas", name:"Rövid dagasztás", time:"5–6 perc",
   tasks:["Indítsd el a gépet közepes fokozaton, és dagaszd 5–6 percig, amíg a só és a víz teljesen beledolgozódik, és a tészta egy gombócba áll.",
          "Kaparj le mindent a tál faláról, és tedd a tésztát enyhén olajozott tálba vagy dobozba."],
   tips:["Nem kell tökéletesen simának lennie, a hajtogatás befejezi a munkát.",
         "Ha nagyon ragad, inkább vizes kézzel dolgozz, mint hogy lisztet adj hozzá.",
         "Átlátszó, egyenes falú dobozban sokkal könnyebb látni, mennyit nőtt."]},

  {id:"s-hajtogatas", name:"Első kelesztés hajtogatással", time:"4–5 óra · 24 °C",
   tasks:[{note:true, t:"Hajtogatás: vizes kézzel nyúlj a tészta alá, húzd fel az egyik szélét, és hajtsd át a túloldalára. Fordítsd el a tálat negyed fordulattal, és ismételd meg négyszer."},
          {sub:"sf1", t:"1. hajtogatás – 30 perc után", wait:30},
          {sub:"sf2", t:"2. hajtogatás – 60 perc után", wait:30},
          {sub:"sf3", t:"3. hajtogatás – 90 perc után", wait:30},
          {sub:"sf4", t:"4. hajtogatás – 120 perc után", wait:30},
          "Az utolsó hajtogatás után hagyd letakarva békén kelni.",
          {note:true, t:"Kész, ha kb. másfélszeresére (50–75%-kal) nőtt, a teteje domború, a szélén és a tetején buborékok látszanak, és ha megmozdítod a tálat, a tészta rezeg, mint a kocsonya."}],
   tips:["Kovászos tésztánál ne várd meg a duplázást, mert a hűtőben még tovább kel, és szétfolyhat.",
         "24 fokon nagyjából 4–5 óra. Hidegebben tovább tart, melegebben gyorsabban.",
         "Ez a legfontosabb lépés. Inkább a tésztát figyeld, ne az órát.",
         "Megjelölheted a doboz oldalán a kezdő szintet, így könnyebb látni a növekedést."]},

  {id:"s-eloformazas", name:"Előformázás", time:"+ 20–30 perc pihentetés",
   tasks:["Óvatosan borítsd ki lisztezetlen pultra, hogy a buborékok bent maradjanak.",
          "Hajtsd a széleit középre, fordítsd meg, és a pulton magad felé húzva kerekítsd gömbbé.",
          "Letakarva pihentesd 20–30 percig."],
   tips:["Ugyanaz a mozdulat, mint az élesztős cipónál.",
         "Ha pihentetés közben nagyon szétterül, a végleges formázásnál feszítsd erősebben."]},

  {id:"s-formazas", name:"Formázás és szakajtóba tétel", time:"5 perc",
   tasks:["Formázz szoros, feszes tetejű cipót.",
          "Tedd a bőven lisztezett szűrős-konyharuhás szakajtóba, slusszal felfelé.",
          "A tetejét is szórd meg kevés liszttel, és hajtsd rá a ruha végeit."],
   tips:["A kovászos tészta lágyabb és ragadósabb, mint az élesztős, ezért a ruhát még bővebben lisztezd.",
         "Rizsliszttel vagy búzadarával keverve biztosan nem ragad le."]},

  {id:"s-hutos", name:"Hűtős kelesztés éjszakára", time:"10–14 óra",
   tasks:["Tedd a szakajtót egy nagy zacskóba, vagy borítsd le, hogy ne száradjon ki.",
          "Tedd a hűtőbe reggelig."],
   tips:["A hideg lassítja a kelést, közben pedig kialakul a kovászos kenyér jellegzetes íze.",
         "10 és 16 óra között bármikor megsütheted, nem kell pontosnak lenned.",
         "Minél tovább van bent, annál savanyúbb lesz."]},

  {id:"s-elomelegites", name:"A sütő előmelegítése", time:"45 perc",
   tasks:["Reggel kapcsold be a sütőt 250 °C-ra, alsó-felső sütésre.",
          "Tedd bele a fém tortaformát, amire a kenyér kerül. A jénai búra maradjon kint, szobahőmérsékleten.",
          "A tésztát addig hagyd a hűtőben."],
   tips:["A hideg tésztát könnyebb bevágni, és jobban megtartja a formáját, ezért egyenesen a hűtőből megy a sütőbe.",
         "Ha az ujjpróbánál túl lassan jön vissza, és még nem tűnik megkeltnek, hagyd szobahőn még 30–60 percig."]},

  {id:"s-gozzel", name:"Bevágás és sütés búra alatt", time:"20 perc · 250 °C",
   tasks:["Borítsd a cipót sütőpapírra, és söpörd le róla a felesleges lisztet.",
          "Vágd be pengével egy határozott, ferde mozdulattal, kb. 1 cm mélyen.",
          "Tedd a forró formára, borítsd rá a jénait, és tedd be a sütőbe.",
          "Süsd 20 percig 250 °C-on letakarva."],
   tips:["Egyetlen hosszú, ferde vágással szép „fül” nyílik a kenyéren.",
         "A cipó és a búra teteje között legyen legalább 3–4 cm hely.",
         "Búra nélkül: tepsi alul, és egy bögre forró víz bele, amikor beteszed a kenyeret."]},

  {id:"s-kisutes", name:"Kisütés búra nélkül", time:"20–25 perc · 230 °C",
   tasks:["Vedd le a búrát, és tedd fa deszkára vagy száraz ruhára, ne a hideg pultra.",
          "Vedd le a tortaforma peremét.",
          "Vedd vissza a sütőt 230 °C-ra, és süsd mély, sötétbarnára.",
          "Kopogtasd meg az alját: ha kong, kész."],
   tips:["A kovászos kenyér héja sötétebben szép. Ne vedd ki aranyszínűen.",
         "Ha lassan barnul, kapcsold be a légkeverést az utolsó 10 percre.",
         "Maghőmérővel mérve a belseje legyen kb. 96–98 °C."]},

  {id:"s-hutes", name:"Hűtés", time:"legalább 2 óra",
   tasks:["Tedd rácsra fedetlenül.",
          "Várj legalább 2 órát, mielőtt felvágod."],
   tips:["A kovászos kenyér belseje lassabban áll össze, mint az élesztősé, ezért kell neki több idő.",
         "Vászonzacskóban vagy vágott felével lefelé a deszkán 3–4 napig is friss marad."]}
  ]
};
