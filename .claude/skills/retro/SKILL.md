---
name: retro
description: Turn the open lessons in .claude/lessons.md into lasting workflow changes, as the shared workflow's rules 21-24 say. Use on the owner's yes, offered from five open lessons on, before a release into main, or when the owner asks to improve the workflow.
---

# Retro: make the lessons stick

How a lesson is weighed, raised one step, and offered as a shared candidate is in `.claude/shared-workflow.md`
(rules 22-24). In Barnabás:

## 0. Branch

The retro runs on a branch `retro-<date>` from `dev`, in its own worktree under `.claude/worktrees/`, and reaches
`dev` by its own pull request, which the owner merges. Never on `dev` or `main`.

## 1. Gather

- Read `.claude/lessons.md`, `.claude/CLAUDE.md`, `.claude/settings.json` and every `SKILL.md` under
  `.claude/skills/`.
- `git log --oneline -30`: a commit that repairs the one before it is a candidate lesson, added only when you can
  name the event and the change it asks for.

## 2. Where each step lives in Barnabás

| Step          | Where                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------- |
| Rule          | `.claude/CLAUDE.md`, kept within the line limit of `test/workflow.test.js` by merging and cutting |
| Skill step    | that skill's `SKILL.md`                                                                     |
| Test          | `test/workflow.test.js`, or the module's own test file                                      |
| Machine guard | a permission rule in `.claude/settings.json` (a gate: the owner's yes, its own commit)      |
| Shared        | `.claude/shared-workflow.md`, the same change in every copy, on the owner's yes             |

Barnabás has no reviewer agent, no hooks and no decision folder yet: a lesson that would go there becomes a board
item.

## 3. Check and commit

- `npm test`; a retro that changed only Markdown runs `node --test test/workflow.test.js`, into a log file.
- Commit on the retro's branch as `Retro: <what changed, in a few words>`.

## 4. Report, in Hungarian

One table row per lesson: the lesson, where it went or why it was dropped. Then what waits for the owner's yes, and
how many lessons are open now.
