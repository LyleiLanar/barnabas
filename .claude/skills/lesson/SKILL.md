---
name: lesson
description: Record one workflow lesson in .claude/lessons.md, as the shared workflow's rule 20 says. Use when the owner corrects how you worked, when a gate (tests, review) catches something you should have caught, or when a wrong assumption or a tool quirk cost real time. Not for facts about the code or the recipes; those belong in code, tests, the README or the board.
argument-hint: "[what happened and what to do instead]"
---

# Record a lesson

What a lesson is, when one is due and its form are in `.claude/shared-workflow.md` (rule 20). In Barnabás:

1. **Check what exists.** Read `.claude/lessons.md` and the skill or file the event touched. The same lesson
   already open gets the new case added, not a second entry; a written rule that was not followed goes in the
   `Repeats` line.

2. **Write the entry** at the end of `.claude/lessons.md`, with today's date. Name files, commands and rule texts
   exactly.

3. **Commit it** alone, as `Record lesson: <title>`, never with code, on the task's branch in its worktree: it
   reaches `dev` with the task's pull request. A lesson after that pull request was merged, or without a task,
   goes on a branch `lesson-<date>-<slug>` from `dev`, in its own worktree under `.claude/worktrees/`, with its own
   pull request. Never on `dev` or `main`. Before the commit, run `node --test test/workflow.test.js` into a log
   file as a command of its own; `git add .claude/lessons.md` and `git commit` come in the next command.

Then tell the owner in one Hungarian sentence what was recorded. From five open lessons on, offer a retro (rule 21).
