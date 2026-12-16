import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { build } from "../scripts/build.js";

const root = new URL("../", import.meta.url);

test("a generált fájlok naprakészek (különben: node scripts/build.js)", () => {
  const { page, fragment } = build();
  assert.equal(readFileSync(new URL("index.html", root), "utf8"), page);
  assert.equal(readFileSync(new URL("dist/claude-artifact.html", root), "utf8"), fragment);
});

test("a kész oldal önálló: nincs benne külső script vagy helyi stíluslap", () => {
  const { page } = build();
  assert.doesNotMatch(page, /<script[^>]+src=/);
  assert.doesNotMatch(page, /href="styles\.css"/);
  assert.match(page, /^<!doctype html>/);
});

test("a claude.ai-os változatban nincs <html>, <head> vagy <body> váz", () => {
  const { fragment } = build();
  assert.doesNotMatch(fragment, /<\/?(html|head|body)[\s>]/);
  assert.match(fragment, /<title>Házi cipó<\/title>/);
});
