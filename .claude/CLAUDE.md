# Barnabás

A static Hungarian baking site: step-by-step recipes with steps to tick off. The source is `src/`;
`npm run build` makes `index.html` and `dist/claude-artifact.html` from it. GitHub Pages serves the root of `main`
as the live site. What the site does is in `README.md`. The board's rules and the shared workflow (loaded below)
hold the way of working; this file holds Barnabás's own facts.

- Branches: `dev` is the integration branch, and this checkout stays on it; nothing is committed straight onto
  `dev` or `main`. A task runs in `.claude/worktrees/<id>-<slug>` on a branch `<id>-<slug>` from `dev`; there are
  no packages to install. It reaches `dev` by a pull request the owner merges with a merge commit, as the board's
  Finish the work says. After that merge, remove the worktree and the local branch.
- Checks, also what a pull request needs before it is offered (until a lane prompt holds it): `npm test`. It also
  fails when the built files are stale: then `npm run build` and commit the result. CI runs `node --test` on pull
  requests only, never on a push: tell the owner its result with the pull request.
- Gates beyond the shared ones: a release (a pull request from `dev` into `main`) and a hotfix's pull request into
  `main`, both by the board's steps (Finish the work, Start by kind), as `main` is the live site; a change to
  `.claude/settings.json`.
- Storage: Barnabás keeps nothing outside the visitor's browser: no outside service, no server. The one exception
  is the claude.ai version's existing account save (`src/js/core/account-sync.js`). A new place needs the owner's
  yes.
- Language: code, comments, test names, developer-facing errors and commit messages in English; everything the
  visitor sees, and `README.md`, in Hungarian.
- Publishing: GitHub Pages skips folders whose name starts with a dot, so everything meant for sessions lives
  under `.claude/`, never in the root or `docs/` (`test/workflow.test.js` checks it).
- The owner's live data: the live site and its GitHub Pages settings, and the visitors' saved progress.
- Lesson list: `.claude/lessons.md`, loaded below; the `lesson` and `retro` skills write and empty it.
- Vision: `.claude/vision.md`, loaded below, in Hungarian: who the site is for, its principles, the first round,
  what comes later and what never. Weigh every new idea against it; only the owner changes it.
- Prose to grep on a behaviour change: `README.md`, `.claude/`.
- Test variables: `PORT` (the dev server's port).

@shared-workflow.md

@lessons.md

@vision.md
