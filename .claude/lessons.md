# Lessons

Open lessons: something that went wrong once and is not yet a rule, a skill step, a test or a guard.
`.claude/CLAUDE.md` loads this file, so every entry applies from the next session on. The `lesson` skill adds one;
the `retro` skill empties the list.

Entry format, newest last:

    ## YYYY-MM-DD Short title

    - What happened: the concrete event, in one sentence.
    - Do instead: what a future session does, in one sentence it can act on.
    - Repeats: the rule or lesson this repeats, when it does; the retro then moves it one step up.

---

## 2026-12-16 Push-ban probe run where the deny list was not loaded

- What happened: a `git push --dry-run` meant to prove the push ban went through, because the session had loaded
  its settings at start from the lane folder, where `.claude/settings.json` did not exist yet (it was only in the
  task worktree).
- Do instead: probe a change to `.claude/settings.json` only from a session whose start folder already holds the
  committed file (after the merge into `dev`), and say beforehand which settings the probe will hit.

## 2026-12-16 Board field value proposed without checking what the board accepts

- What happened: the owner approved an effort of "5-6h" for a board item, which `kandem_update` then refused
  (allowed: `<1h`, `1-2h`, `3-4h`, `1d`, `2d+`), so the same decision had to be asked twice.
- Do instead: before proposing a value for a board field with a fixed list (effort, state, kind), take the value
  from that list, and name the list when it matters to the owner's choice.

## 2026-12-16 Several board item pages put to one yes

- What happened: four new item pages were shown in one message under one question ("Felvehetem a négy itemet?"),
  and the owner asked to see them again one by one, then changed one of them on the way.
- Do instead: show a new item's page alone, ask the yes for that one item, add it, and only then show the next.
- Repeats: shared workflow rule 5 (a decision on a set comes after each item is told one by one).

## 2026-12-19 Close outcome proposed past the board's length limit

- What happened: the owner approved a closing sentence for item 228 that `kandem_close` then refused (`outcome`:
  at most 200 characters), so the owner had to approve a shorter sentence a second time.
- Do instead: keep a proposed close outcome within 200 characters, and count them before asking the owner.
- Repeats: 2026-12-16 Board field value proposed without checking what the board accepts.
