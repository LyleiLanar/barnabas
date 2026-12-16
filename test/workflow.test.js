// The repository's instructions for Claude Code sessions: the push stays the owner's, the instructions load the
// shared workflow, the lessons and the vision, every open lesson keeps its format, and nothing meant for sessions
// is published.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const url = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(url(path), "utf8");

const CLAUDE_MD_LIMIT = 60;

// A permission rule such as `Bash(git push *)` matches the whole command, `*` standing for any characters.
const matches = (rule, tool, command) => {
  const found = /^(\w+)\((.*)\)$/s.exec(rule);
  if (!found || found[1] !== tool) return false;
  const pattern = found[2].split("*").map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*");
  return new RegExp(`^${pattern}$`, "s").test(command);
};

test("the settings deny every form of git push, in Bash and in PowerShell", () => {
  const deny = JSON.parse(read(".claude/settings.json")).permissions?.deny ?? [];
  const pushes = [
    "git push",
    "git push origin dev",
    "git push --force-with-lease origin 1-x",
    "git -C C:/DevSpace/Repos/barnabas push",
    "git -C .. push origin dev",
    "npx git push",
    "npx --yes git push origin dev",
  ];
  for (const tool of ["Bash", "PowerShell"]) {
    for (const command of pushes) {
      assert.ok(deny.some((rule) => matches(rule, tool, command)), `${tool} may run: ${command}`);
    }
  }
  assert.ok(deny.includes("mcp__git__git_push"));
});

test("the push rules leave the other git commands alone", () => {
  const deny = JSON.parse(read(".claude/settings.json")).permissions?.deny ?? [];
  for (const command of ["git status", 'git commit -m "x"', "git log --oneline -5", "git fetch origin"]) {
    assert.ok(!deny.some((rule) => matches(rule, "Bash", command)), `Bash may not run: ${command}`);
  }
});

// Imports in .claude/CLAUDE.md resolve against its own folder.
test("the instructions load the shared workflow, the lessons and the vision, and stay short enough to be read whole", () => {
  const lines = read(".claude/CLAUDE.md").trimEnd().split(/\r?\n/);
  assert.ok(lines.includes("@shared-workflow.md"));
  assert.ok(lines.includes("@lessons.md"));
  assert.ok(lines.includes("@vision.md"), "CLAUDE.md does not load the vision");
  assert.match(read(".claude/shared-workflow.md"), /^# Shared workflow\n/);
  assert.match(read(".claude/lessons.md"), /^# Lessons\n/);
  assert.match(read(".claude/vision.md"), /^# A Barnabás víziója\n/);
  assert.ok(lines.length <= CLAUDE_MD_LIMIT, `CLAUDE.md has ${lines.length} lines, the limit is ${CLAUDE_MD_LIMIT}`);
});

// GitHub Pages publishes the repository root but skips folders whose name starts with a dot.
test("no session file sits where GitHub Pages would publish it", () => {
  for (const path of ["CLAUDE.md", "AGENTS.md", "lessons.md", "docs/lessons.md", "VISION.md", "vision.md", "docs/vision.md"]) {
    assert.ok(!existsSync(url(path)), `${path} would be published`);
  }
});

// The list has no size limit (the shared workflow): only the form of each entry is checked.
test("every open lesson says what happened and what to do instead", () => {
  const [, ...entries] = read(".claude/lessons.md").split(/^(?=## \d{4}-\d{2}-\d{2} )/m);
  for (const entry of entries) {
    const title = entry.split("\n")[0];
    assert.match(entry, /^- What happened: \S/m, title);
    assert.match(entry, /^- Do instead: \S/m, title);
  }
});
