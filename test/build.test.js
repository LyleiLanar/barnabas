import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build, bundle, readText } from "../scripts/build.js";

const root = new URL("../", import.meta.url);

test("the generated files are up to date (otherwise run: node scripts/build.js)", () => {
  const { page, fragment } = build();
  // Git may swap line endings on checkout (Windows), so they don't count as a difference.
  assert.equal(readText(new URL("index.html", root)), page);
  assert.equal(readText(new URL("dist/claude-artifact.html", root)), fragment);
});

test("module paths in the bundle use forward slashes on every OS", () => {
  const { page } = build();
  assert.match(page, /^\/\/ src\/js\/main\.js$/m);
  assert.doesNotMatch(page, /^\/\/ .*\\/m);
});

test("a CRLF source bundles the same as an LF one", () => {
  const dir = mkdtempSync(join(tmpdir(), "barnabas-build-"));
  try {
    const lf = 'import { a } from "./a.js";\n\nexport function b() {\n  return a + 1;\n}\n';
    writeFileSync(join(dir, "a.js"), "export const a = 1;\r\n");
    writeFileSync(join(dir, "lf.js"), lf);
    writeFileSync(join(dir, "crlf.js"), lf.replaceAll("\n", "\r\n"));
    const fromLf = bundle(join(dir, "lf.js"));
    const fromCrlf = bundle(join(dir, "crlf.js"));
    assert.doesNotMatch(fromCrlf, /\r/);
    assert.equal(fromCrlf.replace(/crlf/g, "lf"), fromLf);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("the built page is self-contained: no external script or local stylesheet", () => {
  const { page } = build();
  assert.doesNotMatch(page, /<script[^>]+src=/);
  assert.doesNotMatch(page, /href="styles\.css"/);
  assert.match(page, /^<!doctype html>/);
});

test("the claude.ai version has no <html>, <head> or <body> shell", () => {
  const { fragment } = build();
  assert.doesNotMatch(fragment, /<\/?(html|head|body)[\s>]/);
  assert.match(fragment, /<title>Házi cipó<\/title>/);
});
