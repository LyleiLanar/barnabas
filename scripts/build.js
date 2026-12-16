/**
 * Függőség nélküli build: a src/ mappa ES moduljaiból és stíluslapjából egyetlen,
 * önálló HTML fájlt készít.
 *
 *   index.html                 teljes dokumentum, ezt szolgálja ki a GitHub Pages
 *   dist/claude-artifact.html  ugyanez a claude.ai oldalhoz, a <head>/<body> váz nélkül,
 *                              mert azt a claude.ai teszi köré
 *
 * Használat:
 *   node scripts/build.js           elkészíti a fájlokat
 *   node scripts/build.js --check   csak ellenőrzi, hogy a fájlok naprakészek-e
 *
 * A modulokból csak névvel ellátott importot és exportot fogad el
 * (`import { a } from "./x.js"`, `export const`, `export function`), mert a csomagoló
 * ezekre épül, és így egyszerű és kiszámítható marad.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const OUTPUTS = { page: join(ROOT, "index.html"), fragment: join(ROOT, "dist", "claude-artifact.html") };

const GENERATED_NOTE = "<!-- Generálva a src/ mappából: node scripts/build.js. Ne ezt a fájlt szerkeszd. -->";
const IMPORT_RE = /^import\s*\{([^}]*)\}\s*from\s*"(\.{1,2}\/[^"]+)";?[ \t]*$/gm;
const EXPORT_DECL_RE = /^export\s+(?:async\s+)?(?:const|let|function\*?|class)\s+([A-Za-z_$][\w$]*)/gm;

/**
 * ES modulokból egyetlen klasszikus scriptet készít. Minden modul saját függvény-hatókörbe
 * kerül, és csak az exportjait adja vissza, így a modulok belső nevei nem ütköznek.
 * @param {string} entry  A belépési modul abszolút útvonala.
 * @returns {string}
 */
export function bundle(entry) {
  /** @type {Map<string, { name: string, code: string }>} */
  const done = new Map();
  const visiting = new Set();

  /** @param {string} file */
  function visit(file) {
    if (done.has(file)) return done.get(file).name;
    if (visiting.has(file)) throw new Error(`Körkörös import: ${fromRoot(file)}`);
    visiting.add(file);

    const source = readText(file);
    assertSupported(file, source);

    const imports = [...source.matchAll(IMPORT_RE)].map(([, names, spec]) => ({
      bindings: names.split(",").map(n => n.trim()).filter(Boolean).map(n => n.replace(/\s+as\s+/, ": ")),
      module: visit(resolve(dirname(file), spec)),
    }));
    const exports = [...source.matchAll(EXPORT_DECL_RE)].map(([, name]) => name);

    const body = source
      .replace(IMPORT_RE, "")
      .replace(/^export\s+\{\s*\};?[ \t]*$/gm, "")
      .replace(/^export\s+/gm, "")
      .trim();

    const name = `__${relative(SRC, file).replace(/\.js$/, "").replace(/[^A-Za-z0-9]+/g, "_")}`;
    const head = imports.map(i => `const { ${i.bindings.join(", ")} } = ${i.module};`).join("\n");
    const code = `// ${fromRoot(file)}\nconst ${name} = (() => {\n${head ? head + "\n\n" : ""}${body}\n\nreturn { ${exports.join(", ")} };\n})();`;

    visiting.delete(file);
    done.set(file, { name, code });
    return name;
  }

  visit(entry);
  return `(() => {\n"use strict";\n\n${[...done.values()].map(m => m.code).join("\n\n")}\n})();`;
}

/**
 * Reads a text file with LF line endings, whatever the checkout uses (Git on Windows may give CRLF).
 * @param {string | URL} file
 */
export function readText(file) {
  return readFileSync(file, "utf8").replace(/\r\n?/g, "\n");
}

/**
 * Path relative to the project root with forward slashes, so the output is the same on every OS.
 * @param {string} file
 */
function fromRoot(file) {
  return relative(ROOT, file).split(sep).join("/");
}

/** @param {string} file @param {string} source */
function assertSupported(file, source) {
  const where = fromRoot(file);
  const stray = source.match(/^import\s(?![^;]*\{[^}]*\}\s*from\s*"\.)/m);
  if (stray) throw new Error(`${where}: csak „import { … } from "./…"” alakú import támogatott: ${stray[0]}`);
  if (/^export\s+(default|\*|\{\s*[^}\s])/m.test(source)) {
    throw new Error(`${where}: csak „export const/function/class” támogatott`);
  }
}

/**
 * @returns {{ page: string, fragment: string }}
 */
export function build() {
  const template = readText(join(SRC, "index.html"));
  const css = readText(join(SRC, "styles.css")).trim();
  const js = bundle(join(SRC, "js", "main.js"));

  const inlined = replaceOnce(
    replaceOnce(template, '<link rel="stylesheet" href="styles.css">', () => `<style>\n${css}\n</style>`),
    '<script type="module" src="js/main.js"></script>',
    () => `<script>\n${js.replaceAll("</script", "<\\/script")}\n</script>`,
  );

  const [, fragment] = inlined.match(/<!-- build:fragment-start -->\n([\s\S]*?)<!-- build:fragment-end -->\n/) ?? [];
  if (!fragment) throw new Error("src/index.html: hiányzik a build:fragment-start/-end jelölés");

  const page = inlined
    .replace(/<!-- build:fragment-(start|end) -->\n/g, "")
    .replace("<!doctype html>\n", `<!doctype html>\n${GENERATED_NOTE}\n`);
  // A claude.ai saját <head>/<body> vázat tesz köré, ezért a fejléc vége és a törzs eleje kimarad.
  const body = replaceOnce(fragment, "</head>\n<body>\n", () => "");
  return { page, fragment: `${GENERATED_NOTE}\n${body}` };
}

/** @param {string} text @param {string} needle @param {() => string} replacement */
function replaceOnce(text, needle, replacement) {
  const at = text.indexOf(needle);
  if (at < 0 || text.indexOf(needle, at + 1) >= 0) throw new Error(`src/index.html: pontosan egy „${needle}” kell`);
  return text.slice(0, at) + replacement() + text.slice(at + needle.length);
}

function main() {
  const output = build();
  const check = process.argv.includes("--check");
  let stale = false;

  for (const [kind, file] of Object.entries(OUTPUTS)) {
    const next = output[/** @type {keyof typeof output} */ (kind)];
    let current = "";
    try { current = readText(file); } catch { /* még nincs */ }
    if (current === next) continue;
    if (check) {
      stale = true;
      console.error(`Elavult: ${fromRoot(file)}. Futtasd: node scripts/build.js`);
    } else {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, next);
      console.log(`Kész: ${fromRoot(file)} (${(Buffer.byteLength(next) / 1024).toFixed(1)} KB)`);
    }
  }
  if (stale) process.exit(1);
  if (check) console.log("A build naprakész.");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
