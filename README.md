# Barnabás

Házi sütés lépésről lépésre: kovászos és élesztős cipó, a kovász indítása és gondozása,
bejgli élesztővel vagy kovásszal, kalács, fahéjas csiga és sajtos keksz. Minden lépés
lenyitható és kipipálható, a tippek egy „i” gomb mögött vannak, alul hibakereső segít.

**Az oldal:** https://lyleilanar.github.io/barnabas/

A pipák a böngészőben mentődnek. A claude.ai-os változatban a bejelentkezett felhasználó
fiókjába is, így ott minden eszközön ugyanazok.

Sütés közben:
- **Időpontok:** kipipáláskor az oldal megjegyzi az időt, és ahol várni kell (hajtogatás,
  kovászetetés), kiírja, mikorra esedékes a következő.
- **Ébren tartott képernyő:** amíg az oldal nyitva van, a telefon nem alszik el.
- **Visszavonás:** véletlen pipa után 8 másodpercig visszacsinálható.
- **Ott folytatod, ahol tartottál:** betöltéskor az oldal az aktuális lépéshez ugrik.
- **Súgó** (?) és **Beállítások** (fogaskerék): a kovász neve és az ébren tartás. A beállítások
  sütiben tárolódnak (ahol a süti nem elérhető, a böngésző tárolójában).

## Felépítés

```
src/
  index.html              az oldal váza
  styles.css              stíluslap (világos és sötét téma)
  js/
    main.js               indulás, állapot, eseménykezelés, kirajzolás
    config/navigation.js  fülek és változatok → melyik recept látszik
    core/
      routing.js          fül/változat állapot és #hash kezelés (tiszta függvények)
      progress.js         pipák állapota és időbélyegei (tiszta függvények)
      timing.js           esedékességek és időpontok formázása (tiszta függvények)
      naming.js           a kovász nevének ragozása a szövegekben
      prefs.js            beállítások sütiben
      storage.js          biztonságos localStorage
      account-sync.js     fiókos mentés a claude.ai-on (db képesség)
    ui/
      templates.js        HTML-sablonok
      wake-lock.js        képernyő ébren tartása
      html.js             escape és ikonok
      text.js             állandó feliratok
    recipes/
      index.js            receptek nyilvántartása
      types.js            adatmodell (JSDoc)
      derive.js           recept változat készítése egy meglévőből
      *.js                egy fájl, egy recept
scripts/build.js          függőség nélküli build
test/                     node:test tesztek
index.html                GENERÁLT – ezt szolgálja ki a GitHub Pages
dist/claude-artifact.html GENERÁLT – ugyanez a claude.ai oldalhoz
```

## Fejlesztés

Nincs külső függőség, csak Node.js 20+ kell.

```sh
node scripts/build.js          # index.html és dist/claude-artifact.html elkészítése
node --test                    # tesztek, a build frissességét is ellenőrzik
node scripts/build.js --check  # csak azt nézi, naprakész-e a build
```

A forrás közvetlenül is futtatható, ES modulokkal (a modulok miatt helyi szerver kell):

```sh
npm start                      # majd: http://localhost:8000 (más port: PORT=3000 npm start)
```

## Új recept

1. Hozz létre egy fájlt a `src/js/recipes/` mappában (minta: `kalacs.js`), egyedi `key`-jel.
2. Vedd fel a `src/js/recipes/index.js` nyilvántartásba.
3. Tedd ki egy fülre a `src/js/config/navigation.js` fájlban.
4. `node scripts/build.js`, majd `node --test`.

Meglévő recept kulcsát (`key`), nyilvántartási nevét vagy lépésazonosítóit ne nevezd át,
mert azokhoz kötődnek a mentett pipák.
