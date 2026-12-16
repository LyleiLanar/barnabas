/** @typedef {import("./types.js").Recipe} Recipe */

/**
 * Braided sourdough kalács, made with the white-flour starter.
 * @type {Recipe}
 */
export const kalacs = {
  title:"Kovászos fonott kalács",
  lead:"Egy nagy fonott kalács a finomlisztes Barnabással. Este bekevered, éjjel a hűtőben érik, reggel megfonod, és délre kész.",
  key:"kalacs-v1",
  trouble:[
    ["Tömör lett, alig nőtt meg","Kevés ideig kelt. A vajas, cukros tészta lassan kel kovásszal, legközelebb adj neki több időt meleg helyen."],
    ["Szétnyílt vagy elmosódott a fonás","Túlkelt, vagy túl lazán fontad. A második kelésnél ne hagyd túl sokáig."],
    ["Kívül sötét, belül nyers","Túl magas volt a hő. Ha gyorsan barnul, takard le alufóliával, és süsd tovább."],
    ["Száraz lett","Túlsütötted, vagy kevés volt benne a vaj és a tej."]
  ],
  steps:[
  {id:"kl-barnabas", name:"Barnabás megetetése", time:"reggel · 4–8 óra",
   tasks:["Etesd meg a finomlisztes Barnabást: 50 g kovász + 60 g liszt + 60 g víz.",
          "Várd meg, amíg a csúcsára ér: a duplájára nő, domború és buborékos."],
   tips:["A finomlisztes kovász enyhe, ezért a kalács nem lesz savanyú.",
         "A tésztához 100 g kell, a maradékot ugyanúgy eteted tovább."]},

  {id:"kl-hozzavalok", name:"Hozzávalók kikészítése", time:"5 perc",
   tasks:[
     {sub:"klh1", t:"100 g aktív Barnabás (finomlisztes), a csúcsán"},
     {sub:"klh2", t:"450 g finomliszt (BL55)"},
     {sub:"klh3", t:"170 g langyos tej"},
     {sub:"klh4", t:"2 tojás a tésztába + 1 tojás a kenéshez"},
     {sub:"klh5", t:"60 g cukor"},
     {sub:"klh6", t:"70 g puha vaj"},
     {sub:"klh7", t:"8 g só"},
     {sub:"klh8", t:"1 citrom reszelt héja vagy 1 csomag vaníliás cukor"}
   ],
   tips:["A vaj legyen szobahőmérsékletű, puha, de ne olvadt.",
         "Ha biztosra mennél, tegyél bele 10 g friss élesztőt is. Így gyorsabban és biztosabban kel."]},

  {id:"kl-dagasztas", name:"Dagasztás", time:"15 perc",
   tasks:["A gép táljában keverd simára Barnabást a langyos tejjel.",
          "Add hozzá a lisztet, a cukrot, a sót, a 2 tojást és a citromhéjat, és dagaszd 5 percig, amíg összeáll.",
          "A vajat apránként add hozzá, és dagaszd tovább 5–8 percig, amíg sima, fényes és rugalmas nem lesz."],
   tips:["Akkor jó, ha elválik a tál falától, és a hártyapróbánál vékonyra nyúlik.",
         "A vajtól eleinte szétesik a tészta, de pár perc dagasztás után újra összeáll.",
         "Lágyabb tészta, mint a kenyérté. Ne adj hozzá sok lisztet."]},

  {id:"kl-keleszt", name:"Kelesztés, aztán hűtő", time:"3–4 óra + egy éjszaka",
   tasks:["Tedd olajozott tálba, takard le, és hagyd szobahőn 3–4 órát, amíg kb. másfélszeresére nő.",
          "Utána tedd a tálat a hűtőbe reggelig."],
   tips:["A vaj és a cukor lassítja a kovászt, ezért lassabban kel, mint a kenyér.",
         "A hideg tésztát reggel sokkal könnyebb fonni."]},

  {id:"kl-fonas", name:"Fonás", time:"20 perc",
   tasks:["Reggel vedd ki, és oszd 3 egyforma részre mérleggel.",
          "Mindegyikből sodorj kb. 40 cm-es rudat, és hagyd 10 percig pihenni.",
          "Fond össze középről kifelé, a végeit csípd össze, és hajtsd alá.",
          "Tedd sütőpapíros tepsire."],
   tips:["Ha sodrás közben visszaugrik, hagyd még pár percig pihenni.",
         "Középről indítva egyenletesebb lesz a fonás.",
         "Lisztet ne használj a pulton, mert a rudak megcsúsznak."]},

  {id:"kl-masodik", name:"Második kelesztés", time:"2–4 óra",
   tasks:["Kend meg vékonyan felvert tojással, takard le lazán, és hagyd langyos helyen kelni.",
          {note:true, t:"Kész, ha láthatóan megpuffadt, és az ujjpróbánál lassan, félig jön vissza."},
          "Az utolsó fél órában melegítsd elő a sütőt 170 °C-ra, alsó-felső sütésre."],
   tips:["A hideg tésztának idő kell, mire újra beindul. Ne siettesd.",
         "A kikapcsolt sütő égő lámpával jó meleg hely."]},

  {id:"kl-sutes", name:"Sütés", time:"30–35 perc · 170 °C",
   tasks:["Kend meg még egyszer tojással.",
          "Süsd mély aranybarnára.",
          "Kopogtasd meg az alját: ha kong, kész."],
   tips:["A kétszeri kenéstől lesz szép fényes.",
         "Ha 20 perc után már nagyon barna, takard le alufóliával.",
         "Maghőmérővel mérve a belseje legyen kb. 90 °C."]},

  {id:"kl-hutes", name:"Hűtés", time:"30 perc",
   tasks:["Tedd rácsra, és hagyd langyosra hűlni."],
   tips:["Langyosan is szeletelhető, vajjal, lekvárral isteni.",
         "Fóliába csomagolva 2–3 napig puha marad."]}
  ]
};
