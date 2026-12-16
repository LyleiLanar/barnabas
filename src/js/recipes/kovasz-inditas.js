/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Starting a sourdough starter from scratch, in about two weeks.
 * @type {Recipe}
 */
export const kovaszInditas = {
  title:"Kovász indítása",
  lead:"Napi 5 perc munka és 1–2 hét türelem. Pipáld ki az etetéseket, hogy lásd, hol tartasz.",
  key:"kovasz-v1",
  trouble:[
    ["Szürkés folyadék a tetején","Csak éhes. Öntsd le a folyadékot, és etesd meg."],
    ["Aceton- vagy körömlakklemosó-szaga van","Éhes. Etesd rendszeresebben, vagy naponta kétszer."],
    ["Napok óta nem mozdul","Vagy hideg van, vagy a 4–7. napi csendes szakaszban van. Tedd melegebb helyre, és etesd tovább."],
    ["Kimaradt egy etetés","Nem baj, a következőnél folytasd ugyanúgy. Egy kihagyástól nem pusztul el."],
    ["Rózsaszín, narancssárga vagy szőrös folt","Ez penész. Ilyenkor dobd ki, és kezdd újra tiszta üvegben."]
  ],
  steps:[
  {id:"k-eszkoz", name:"Eszközök és hozzávalók", time:"5 perc",
   tasks:[
     {sub:"ke1", t:"Befőttesüveg (0,5–1 literes), lazán ráhelyezett tetővel"},
     {sub:"ke2", t:"Konyhai mérleg"},
     {sub:"ke3", t:"Rozsliszt vagy teljes kiőrlésű búzaliszt"},
     {sub:"ke4", t:"Langyos víz"},
     {sub:"ke5", t:"Befőttesgumi a szint jelöléséhez"}
   ],
   tips:["Rozs- vagy teljes kiőrlésű liszttel sokkal könnyebben indul be, mint fehér liszttel.",
         "Ha a csapvíz erősen klóros szagú, hagyd előtte pár órát állni nyitott edényben.",
         "Az üveg legyen tiszta, de fertőtleníteni nem kell."]},

  {id:"k-nap1", name:"1. nap: indítás", time:"5 perc + 24 óra",
   tasks:["Keverj össze 50 g lisztet és 50 g langyos vizet sűrű, sima péppé.",
          "Kaparj le mindent az üveg faláról.",
          "Takard le lazán, és hagyd szobahőn 24 órát."],
   tips:["24–26 °C-on indul be a leggyorsabban. Hideg lakásban keress neki meleg helyet, például a hűtő tetejét.",
         "A tetőt ne csavard rá szorosan, mert a gáznak ki kell tudnia jönni."]},

  {id:"k-nap2", name:"2. nap: első etetés", time:"5 perc + 24 óra",
   tasks:["Adj hozzá 50 g lisztet és 50 g langyos vizet.",
          "Keverd simára, kaparj le az üveg faláról, és takard le lazán.",
          "Hagyd szobahőn 24 órát."],
   tips:["Lehet, hogy még semmi nem látszik rajta. Ez normális.",
         "Ma még nem kell kidobni belőle semmit."]},

  {id:"k-het1", name:"3–7. nap: napi etetés", time:"naponta 5 perc",
   tasks:[{note:true, t:"Minden nap nagyjából ugyanakkor: tarts meg kb. 50 g kovászt, a többit dobd ki. Adj hozzá 50 g lisztet és 50 g vizet, keverd simára, és jelöld meg a szintjét befőttesgumival."},
          {sub:"kd3", t:"3. nap", wait:1440},
          {sub:"kd4", t:"4. nap", wait:1440},
          {sub:"kd5", t:"5. nap", wait:1440},
          {sub:"kd6", t:"6. nap", wait:1440},
          {sub:"kd7", t:"7. nap", wait:1440}],
   tips:["A 2–4. nap körül gyakran nagyon felpezseg. Ezt még nem az élesztők csinálják, ezért nem jelenti, hogy kész.",
         "A 4–7. nap körül sokszor elcsendesedik, mintha meghalt volna. Etesd tovább, ez a legfontosabb szakasz.",
         "Ettől kezdve a liszt fele lehet sima kenyérliszt is.",
         "A kidobott részből süthetsz palacsintát vagy lepényt."]},

  {id:"k-het2", name:"8–14. nap: napi etetés", time:"naponta 5 perc",
   tasks:[{note:true, t:"Ugyanúgy, mint eddig: 50 g kovász + 50 g liszt + 50 g víz, naponta egyszer."},
          {sub:"kd8", t:"8. nap", wait:1440},
          {sub:"kd9", t:"9. nap", wait:1440},
          {sub:"kd10", t:"10. nap", wait:1440},
          {sub:"kd11", t:"11. nap", wait:1440},
          {sub:"kd12", t:"12. nap", wait:1440},
          {sub:"kd13", t:"13. nap", wait:1440},
          {sub:"kd14", t:"14. nap", wait:1440}],
   tips:["Ilyenkor újra beindul, és egyre kiszámíthatóbban dolgozik.",
         "Ha 4 óránál hamarabb éri el a csúcsát, és utána összeesik, etesd naponta kétszer.",
         "Hidegebb lakásban tovább tarthat, akár 3 hétig is. Ez sem baj.",
         "Ha korábban átmegy az érettségi próbán, ezt a lépést nyugodtan zárd le."]},

  {id:"k-erett", name:"Érettségi próba", time:"4–8 óra etetés után",
   tasks:[{sub:"kr1", t:"Etetés után 4–8 órán belül a duplájára nő"},
          {sub:"kr2", t:"Ezt több napig egymás után megcsinálja"},
          {sub:"kr3", t:"Savanykás, joghurtos az illata, nem aceton- vagy zoknis"},
          {sub:"kr4", t:"Úszópróba: egy kanálnyi kovász fennmarad a víz tetején"}],
   tips:["Az úszópróbát a csúcsán csináld, amikor a teteje domború és tele van buborékkal.",
         "Ha már összeesett, és a falán látszik, meddig ért fel, kicsit túlérett. Lehet vele sütni, csak savanyúbb lesz a kenyér."]},

  {id:"k-tartas", name:"Tartás hűtőben", time:"hetente 5 perc",
   tasks:["Etetés után 1–2 órával tedd a hűtőbe.",
          "Hetente egyszer etesd: tarts meg 1 evőkanálnyit, és adj hozzá 50 g lisztet és 50 g vizet.",
          "Sütés előtt 1–2 nappal vedd ki, és szobahőn etesd meg 1–2-szer, amíg újra a duplájára nő."],
   tips:["Ha hetente többször sütsz, szobahőn is tarthatod, de akkor napi 1–2 etetés kell.",
         "A sűrűbb kovász (kétszer annyi liszt, mint víz) lassabban dolgozik, ezért tovább bírja étlen.",
         "Tartaléknak szárítsd meg egy részét: kend ki vékonyan sütőpapírra, hagyd megszáradni, és tedd el befőttesüvegben. Hónapokig eláll."]}
  ]
};
