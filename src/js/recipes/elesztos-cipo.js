/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Élesztős cipó: a legegyszerűbb, egynapos fehér kenyér.
 * @type {Recipe}
 */
export const elesztosCipo = {
  title:"Ropogós házi cipó",
  lead:"Pipáld ki a lépéseket menet közben. Koppints egy lépésre a teendőkért, az i ikonra a tippekért.",
  key:"hazi-cipo-v1",
  trouble:[
    ["Lapos lett, szétfolyt","Túlkelt, vagy nem volt elég feszes a formázás."],
    ["Tömör, nehéz lett","Kevés volt a kelesztés, vagy túl sok liszt került bele dagasztáskor."],
    ["Sápadt és puha a héja","Kevés volt a gőz vagy a hő, vagy túl korán került ki a sütőből."],
    ["Ragacsos a belseje","Melegen vágtad fel, vagy nem sült ki eléggé."],
    ["Összevissza repedt fel","Nem volt elég mély a bevágás, vagy kevés volt a gőz."]
  ],
  steps:[
  {id:"hozzavalok", name:"Hozzávalók kikészítése", time:"5 perc",
   tasks:[
     {sub:"h1", t:"500 g kenyérliszt (BL80 vagy BL55)"},
     {sub:"h2", t:"350 g langyos víz"},
     {sub:"h3", t:"20 g friss élesztő vagy 7 g szárított"},
     {sub:"h4", t:"10 g só"},
     {sub:"h5", t:"5 g cukor"},
     {sub:"h6", t:"15 g olívaolaj"}
   ],
   tips:["Mérj konyhai mérleggel, ne bögrével. A kenyérnél sokat számít a pontosság.",
         "Tegyél ki egy kis tál plusz lisztet is, ha lágyabb lenne a tészta."]},

  {id:"futtatas", name:"Az élesztő felfuttatása", time:"10–15 perc",
   tasks:["Egy bögrébe önts kb. 100 g-ot a langyos vízből.",
          "Morzsold bele az élesztőt, és add hozzá a cukrot.",
          "Várj 10–15 percet, amíg pezsegni vagy habozni kezd."],
   tips:["A víz kézmeleg legyen, nagyjából testhőmérsékletű. A forró víz megöli az élesztőt.",
         "Ha több vízben futtatod, nem lesz vastag hab, csak pezsgés. Ez is jó: az élesztő él.",
         "Ha 15 perc után sincs rajta egy buborék sem, az élesztő nem jó, kezdd újra frissel.",
         "Szárított élesztőt nem kell futtatni, mehet egyenesen a lisztbe."]},

  {id:"osszeallitas", name:"A tészta összeállítása", time:"5 perc",
   tasks:["A lisztet keverd össze a sóval a dagasztótálban.",
          "Öntsd hozzá a felfuttatott élesztőt és az olajat.",
          "A maradék vizet apránként add hozzá."],
   tips:["A só ne kerüljön közvetlenül az élesztőre, mert lassítja.",
         "A teljes vízmennyiség 350 g. Ha a futtatáshoz többet használtál, annyival kevesebb menjen a lisztbe.",
         "Ha a tészta már összeállt és csak kicsit ragad, ne önts bele több vizet."]},

  {id:"dagasztas", name:"Dagasztás", time:"8–10 perc",
   tasks:["Dagaszd géppel közepes fokozaton, vagy kézzel 8–10 percig.",
          "Akkor jó, ha a tészta elválik a tál falától, és egy gombócban rátekeredik a dagasztókarra.",
          "A tál faláról kaparj le mindent, és nyomkodd a tésztához."],
   tips:["Ha túl lágy és a tál aljához tapad, evőkanalanként szórj bele lisztet. Két kanál között hagyj fél percet.",
         "Ha 50 g-nál több plusz liszt kell bele, adj hozzá egy csipet sót is.",
         "Ha még szakadozik, de egy darabban marad, ne dagaszd tovább a gépben, mert csak túlmelegszik. A hajtogatás megerősíti.",
         "Kézi dagasztásnál vizes kézzel dolgozz, és ne lisztezd túl, mert tömör lesz tőle a kenyér."]},

  {id:"hajtogatas", name:"Kelesztés hajtogatással", time:"1,5 óra",
   tasks:["Tedd a tésztát olajozott tálba, és takard le folpackkal vagy nedves konyharuhával.",
          {note:true, t:"Hajtogatás: vizes kézzel nyúlj a tészta alá, húzd fel az egyik szélét, és hajtsd át a túloldalára. Fordítsd el a tálat negyed fordulattal, és ismételd meg négyszer."},
          {sub:"f1", t:"1. hajtogatás – 30 perc után", wait:30},
          {sub:"f2", t:"2. hajtogatás – 60 perc után", wait:30},
          {sub:"f3", t:"3. hajtogatás – 90 perc után", wait:30}],
   tips:["Az első hajtogatásnál még szakadozni fog, a harmadikra sima és rugalmas lesz.",
         "A sikér pihenés közben is erősödik, ezért nem kell tovább dagasztani.",
         "Langyos helyen (24–26 °C) kel a legjobban. Hideg lakásban jó hely a kikapcsolt sütő égő lámpával."]},

  {id:"hartya", name:"Hártyapróba", time:"1 perc",
   tasks:["A 3. hajtogatás után csípj le egy kis darabot, és húzd szét vékonyra az ujjaid között.",
          "Ha átlátszó hártyává nyúlik, kész.",
          "Ha nagyjából nyúlik és csak a végén szakad, az is elég.",
          "A lecsípett darabot nyomd vissza a tésztába."],
   tips:["Ha azonnal elszakad, hajtogasd át még egyszer, és várj 20 percet.",
         "A hártyapróba segédeszköz, nem feltétel. Egy egyszerű házi fehér kenyérnél nem kell tökéletesnek lennie."]},

  {id:"duplajara", name:"Kelesztés a duplájára", time:"30–60 perc",
   tasks:["Letakarva hagyd kelni, amíg a duplájára nő."],
   tips:["Nem az óra számít: hidegben tovább tart, melegben gyorsabban kel.",
         "Ízesebb lesz, ha most egy éjszakára hűtőbe teszed. Reggel hagyd 1 órát szobahőn, utána formázd."]},

  {id:"eloformazas", name:"Előformázás (kerekítés)", time:"+ 15–20 perc pihentetés",
   tasks:["Borítsd ki lisztezetlen pultra, és ne nyomkodd ki belőle az összes levegőt.",
          "Hajtsd a széleit középre, és fordítsd meg, hogy a hajtás alulra kerüljön.",
          "Tenyérrel a pulton magad felé húzva kerekítsd gömbbé.",
          "Letakarva pihentesd 15–20 percig ott a pulton."],
   tips:["A pult tapadása feszíti meg a tészta felszínét. Lisztes pulton csúszik, és nem feszül.",
         "Ettől nő majd felfelé a kenyér, és nem folyik szét.",
         "Takarásnak a legjobb egy ráborított tál. Meleg hely nem kell, a szobahő elég."]},

  {id:"formazas", name:"Formázás", time:"5 perc",
   tasks:["Ugyanígy, csak szorosabban formázz cipót.",
          "A teteje legyen sima és feszes.",
          "Tedd bőven lisztezett szakajtóba slusszal (a ráncos záródással) felfelé, vagy sütőpapírra slusszal lefelé."],
   tips:["Szakajtó helyett jó egy szűrő vagy tál, sima konyharuhával bélelve és nagyon bőven lisztezve.",
         "Rizsliszttel vagy búzadarával keverve a liszt biztosan nem ragad.",
         "A lényeg, hogy sütéskor a ráncos rész mindig alul legyen."]},

  {id:"masodik", name:"Második kelesztés, sütő előmelegítése", time:"kb. 45 perc",
   tasks:["Letakarva keleszd.",
          "Közben melegítsd elő a sütőt 240 °C-ra, alsó-felső sütésre, legalább 30–45 percig.",
          "Tegyél alulra egy üres tepsit, vagy melegítsd elő a fém formát, amire a cipó kerül.",
          {note:true, t:"Ujjpróba: lisztes ujjal nyomj bele 1 cm mélyen. Ha azonnal visszaugrik, még kell neki idő. Ha lassan, félig jön vissza, mehet a sütőbe. Ha a gödör megmarad, túlkelt."}],
   tips:["Ha túlkelt, ne várj tovább, azonnal süsd.",
         "Jénait üresen ne melegíts elő, mert a hideg tésztától megrepedhet. Búraként, szobahőmérsékletűen ráborítva viszont jó.",
         "Öntöttvas lábast nyugodtan előmelegíthetsz üresen."]},

  {id:"gozzel", name:"Bevágás és sütés gőzzel", time:"15 perc · 240 °C",
   tasks:["Borítsd a cipót sütőpapírra.",
          "Vágd be a tetejét pengével vagy éles késsel, kb. 1 cm mélyen, egy határozott mozdulattal.",
          "Tedd a forró formára, és borítsd rá a jénait. Vagy tedd a rácsra, és az alsó tepsibe önts egy bögre forró vizet.",
          "Süsd 15 percig 240 °C-on."],
   tips:["A gőz az elején puhán tartja a héjat, így a kenyér rendesen meg tud nőni. Ettől lesz ropogós és fényes.",
         "Közben ne nyitogasd a sütőt, mert kiszökik a gőz.",
         "A vizet sütőkesztyűben öntsd, és hajolj el a sütőtől, mert a gőz forró.",
         "A cipó és a búra teteje között legyen legalább 3–4 cm hely."]},

  {id:"kisutes", name:"Kisütés gőz nélkül", time:"25–35 perc · 210–230 °C",
   tasks:["Vedd le a búrát, vagy engedd ki a gőzt.",
          "A forró üveget fa deszkára vagy száraz ruhára tedd, ne a hideg pultra.",
          "Ha tortaformában sütöd, vedd le a peremét, hogy az oldala is barnuljon.",
          "Süsd sötét aranybarnára. A bevágások színét figyeld, ne a lisztes részekét.",
          "Kopogtasd meg az alját: ha kong, kész."],
   tips:["Ne félj a sötét héjtól. A sápadt kenyér íztelen, a sötétebb héjnak van íze.",
         "Ha lassan barnul, emeld 230 °C-ra, és kapcsold be a légkeverést.",
         "Ha van maghőmérőd, a belseje legyen kb. 96 °C."]},

  {id:"hutes", name:"Hűtés", time:"legalább 1 óra",
   tasks:["Tedd rácsra fedetlenül, hogy az alja ne izzadjon be.",
          "Várj legalább 1 órát, mielőtt felvágod."],
   tips:["Frissen a héja kemény. Hűlés közben kicsit megpuhul, de ropogós marad.",
         "Ha puhább héjat szeretnél, takard le konyharuhával, vagy kend meg vékonyan olajjal.",
         "Vászonzacskóban vagy kenyértartóban tárold, ne nejlonban. Szeletelve le is fagyaszthatod."]}
  ]
};
