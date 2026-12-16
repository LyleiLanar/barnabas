/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Starter care: feeding, timing, keeping it in the fridge, backup.
 * @type {Recipe}
 */
export const kovaszGondozas = {
  title:"Kovász gondozása",
  lead:"Hogyan tartsd életben és erőben a kovászt: napi etetés, időzítés a sütéshez, takarékos és hűtős tartás, tartalék szabadság idejére.",
  key:"kovasz-gondozas-v1",
  trouble:[
    ["Szürkés folyadék a tetején","Éhes. Öntsd le, vagy keverd bele (attól savanyúbb lesz), és etesd meg."],
    ["Aceton- vagy körömlakklemosó-szaga van","Éhes. Etesd gyakrabban, vagy etetéskor tarts meg kevesebb kovászt, hogy több liszt jusson neki."],
    ["Nem nő meg etetés után","Hideg van, vagy még lusta a hűtő után. Tedd melegebb helyre, és etesd meg 1–2-szer egymás után."],
    ["Gyorsan nő, aztán hamar összeesik","Erős, csak gyorsan elfogy a tápláléka. Etesd 1:2:2 aránnyal, vagy tartsd hűvösebb helyen."],
    ["Túl híg, folyós","Túlérett, vagy sok benne a víz. Etess kevesebb vízzel, például 50 g liszttel és 40 g vízzel."],
    ["Rózsaszín, narancssárga csík vagy szőrös penész","Ez fertőzés. Dobd ki az egészet az üveggel együtt, ne próbáld megmenteni."]
  ],
  steps:[
  {id:"g-napi", name:"Napi etetés szobahőn", time:"naponta 5 perc",
   tasks:["Keverd át, és tarts meg belőle 50 g-ot. A többi a felesleg.",
          "Add hozzá az 50 g lisztet és az 50 g vizet, és keverd simára.",
          "Kaparj le mindent az üveg faláról, húzd a gumit a szintjéhez, és takard le lazán."],
   tips:["24 fokon, 1:1:1 aránnyal kb. 3,5–4 óra alatt éri el a csúcsát, utána lassan visszaesik.",
         "Nagyjából mindig ugyanakkor etesd, így kiszámítható marad.",
         "A tetőt ne csavard rá szorosan, mert a gáznak ki kell tudnia jönni.",
         "Erősen klóros csapvizet hagyj előtte pár órát állni nyitott edényben."]},

  {id:"g-arany", name:"Etetési arány és időzítés", time:"a sütéshez igazítva",
   tasks:["1:1:1 (50 g kovász + 50 g liszt + 50 g víz): csúcs kb. 4 óra múlva.",
          "1:2:2 (25 g kovász + 50 g liszt + 50 g víz): csúcs kb. 6–8 óra múlva.",
          "1:5:5 (10 g kovász + 50 g liszt + 50 g víz): csúcs kb. 10–12 óra múlva, éjszakára jó."],
   tips:["Minél kevesebb kovászt tartasz meg etetéskor, annál lassabban éri el a csúcsot.",
         "Hidegebb helyen minden lassabb, melegebben gyorsabb.",
         "Ha reggel sütnél, este 1:5:5 aránnyal etesd, és reggelre a csúcsán lesz."]},

  {id:"g-csucs", name:"A csúcs felismerése", time:"4–8 óra etetés után",
   tasks:["A duplájára nőtt, a teteje domború, és tele van buborékkal.",
          "Ha a teteje ellaposodik vagy behorpad, és az üveg falán csík mutatja, meddig ért fel, már túl van a csúcson.",
          "Úszópróba: egy kanálnyi kovász fennmarad egy pohár víz tetején."],
   tips:["Kenyérhez, kalácshoz és bejglihez a csúcson használd.",
         "Kicsivel a csúcs után még bátran használható, csak kicsit savanyúbb.",
         "Palacsintához, lepényhez, kekszhez az összeesett kovász is jó."]},

  {id:"g-sutes", name:"Etetés sütés előtt", time:"a sütés napján",
   tasks:["Nézd meg, mennyi kovász kell a tésztához, és 30–50 g-mal többet etess, hogy a folytatáshoz is maradjon.",
          "Például 200 g-hoz: 80 g kovász + 80 g liszt + 80 g víz.",
          "A csúcson keverd a tésztába, a maradékot pedig etesd tovább."],
   tips:["Több üvegből is összeszedheted a szükséges mennyiséget.",
         "Édes, vajas tésztához a finomlisztes kovász a legenyhébb.",
         "Teljes kiőrlésű kovásztól ízesebb, savanyúbb lesz a kenyér."]},

  {id:"g-takarekos", name:"Takarékos etetés", time:"nem sütős napokon",
   tasks:["Ha aznap nem sütsz, kevesebbel is etetheted: 20 g kovász + 20 g liszt + 20 g víz.",
          "A sütés előtti napon etesd újra a szokott mennyiséggel."],
   tips:["A kovász így is ugyanolyan erős marad, csak kevesebb van belőle.",
         "Kevesebb felesleg keletkezik, és kevesebb liszt fogy."]},

  {id:"g-huto", name:"Tartás hűtőben", time:"hetente 5 perc",
   tasks:["Etetés után hagyd 1–2 órát szobahőn, aztán tedd a hűtőbe.",
          "Hetente egyszer vedd ki: tarts meg 20 g-ot, etesd meg 50 g liszttel és 50 g vízzel, és 1–2 óra múlva tedd vissza.",
          "Sütés előtt 1–2 nappal vedd ki, és szobahőn etesd meg 1–2-szer, amíg újra a duplájára nő."],
   tips:["Ha ritkán sütsz, így sokkal kevesebb vele a munka és a felesleg.",
         "A hűtőből kivett kovász az első etetés után még lusta, a második után lesz újra a régi.",
         "Sűrűbben etetve (50 g liszt + 25 g víz) lassabban dolgozik, és tovább bírja étlen."]},

  {id:"g-felesleg", name:"A felesleg", time:"legfeljebb egy hétig",
   tasks:["Gyűjtsd egy üvegben a hűtőben, legfeljebb egy hétig.",
          "Süss belőle palacsintát, serpenyős lepényt vagy sajtos kekszet (Karácsony fül)."],
   tips:["Ezekhez nem kell aktívnak lennie, az összeesett kovász is jó.",
         "Ha penészes vagy rózsaszínes lett, dobd ki."]},

  {id:"g-uveg", name:"Üvegcsere", time:"hetente egyszer",
   tasks:["Etetéskor tedd át a megtartott kovászt egy tiszta üvegbe.",
          "A régi üveget hideg vízben áztasd be, utána mosd el."],
   tips:["Meleg víztől a kovász ráragad az üvegre, mint a csiriz.",
         "A falra száradt kovász idővel penészedhet, ezért érdemes hetente cserélni.",
         "Fertőtleníteni nem kell, elég a tiszta üveg."]},

  {id:"g-tartalek", name:"Tartalék és szabadság", time:"ha elutazol",
   tasks:["1–2 hétre: etesd meg sűrűbben (20 g kovász + 50 g liszt + 25 g víz), és tedd a hűtőbe.",
          "Hosszabb időre: kenj vékonyan sütőpapírra egy kevés kovászt, hagyd megszáradni, morzsold össze, és tedd el befőttesüvegben.",
          "Visszaélesztés: a száraz morzsát áztasd be egy kevés vízbe, aztán pár napig etesd naponta."],
   tips:["A szárított kovász hónapokig eláll.",
         "Érdemes mindig tartani egy kis szárított tartalékot, ha a kovásszal baj lenne.",
         "Ha valaki vigyáz rá, adj neki egy kis üveggel és ezt az oldalt."]}
  ]
};
