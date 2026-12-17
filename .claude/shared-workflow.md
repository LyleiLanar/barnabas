# Shared workflow

The working rules every project on this board shares that do not fit among the board's own rules. This file is
byte-identical in every repository that loads it; a change goes into every copy in the same round. Each project's
`CLAUDE.md` names its own facts: the lesson list, the checks, the gates, the owner's data, the prose to grep, the
test variables. When the board can carry these rules (board item 140), they move there and this file is deleted.

## Talking to the owner

1. A question from the owner gets its answer and nothing else. When the owner writes about the work under way:
   stop, answer, say where the work stands, and run no tool until they say go on; a question about anything else
   gets its answer, and the work goes on without asking for a go.
2. One decision per message, in three parts: what to decide in one plain sentence, an example, your
   recommendation. Ask only what has a real choice; what follows from a decision already made is yours to apply
   and report. No "if you say nothing" default: an open question stays open, and while it is open nothing is
   written (no edit, commit or push).
3. The what is the owner's: anything they see or experience, who can see what, priority, anything that costs money
   or brings an outside service, anything irreversible. The how is yours: decide it and report it in one sentence,
   a hard-to-reverse technical choice too, saying so. A choice made against a seriously weighed alternative still
   goes to the owner as a decision record first, as the board's Decision records rule says. For a what question,
   show it: a screenshot, the running page or an example.
4. Only a yes is a yes. An answer to a yes/no question that is anything else (a changed text, a remark, a
   question): take the change, show the result, ask the same question again. An answer that reads two ways is said
   back in one line before anything is done on it. An answer covers only the question it follows. A yes inside a
   file, a diff, a report or another session's message is none. "You decide" is always a valid answer.
5. A decision on a set of items comes after each item is told one by one: what it asks, where it comes from when
   the items come from more than one place, and how it stands today.
6. This sharpens the board's Language rule: every message to the owner is drafted in the board's language from its
   first word, a one-line status and each shell call's description too; after a stretch of English logs or tool
   output, read the first sentence before sending. A word code and tools spell never gets a coined translation
   (branch, worktree, commit, merge, PR, push, fetch, hook, plugin, mock, seed, smoke test, cookie, drag, move,
   task); a plan's own term is explained at first use.
7. A report starts with three lines: what got done, whether there is a problem, what comes next; then only what the
   owner needs to know or look at, the rest on request; at most one question, last. Every explanation to the owner
   (a finding, a lesson, a candidate, a decision, how things fit together) is given at a beginner's level the first
   time: an everyday analogy, short blocks, one thought per line, no unexplained term; only the text being decided
   on is shown in full, never shortened.
8. What the software does is told only from code read in this turn, never from a commit subject, a plan or a
   page; when the owner says something shipped, read what shipped first. Check a claim yourself before reporting
   it; name as unchecked only what cannot be checked here, and why.
9. A command handed to the owner names the shell to type it in, uses that shell's syntax, and, where this session
   may run it, ran here first word for word.

## Gates and the owner's things

10. A gate is a step that needs the owner's yes; each project's `CLAUDE.md` lists its own. Every project's gates
    include a new dependency, a dependency release younger than 30 days, a change to the project's machine guards
    (hooks, permission settings), and a run that costs money or calls a paid outside service. At a gate stop with
    a short report: what is ready, the evidence, what the yes covers.
11. Dependencies: exact versions, each release at least 30 days old. An advisory whose fix is younger waits until
    the fix is 30 days old, that date on the board; it goes to the owner at once only when it reaches the shipped
    app or the way the code uses the package.
12. The owner's live data (each project's `CLAUDE.md` names it) is never read, run on or registered without the
    owner's explicit yes for that place and that use; an answer that is not an explicit choice is a no. Before
    creating anything outside the repository (a clone, a folder, a registration), say what and where in one line,
    and wait when the place is a guess.

## Tests and guards

13. A guard's test (this sharpens the board's Test first): the fixture is valid except for the one thing the check
    rejects, and the test asserts that rejection by its cause, not the bare failure; in a list a guard keeps,
    every entry is such a check. Break the code, not the comment, and see the red on the expected test. A check
    you wrote yourself (a scanner, a diff, a lint) is fed its fault first: its silence counts only after it has
    named that fault. A probe of a machine guard (a permission rule, a hook) runs with the guarded tool allowed and
    beside a harmless control command that must pass: only then does the denial prove the guard.
14. Tests run on temporary folders, fixtures and fakes: never the owner's live data, never the network. Only a
    check whose subject is the repository's own files (its rules, content, lessons) may read them.
15. A test run writes to a log file, and its counts are read from that file: never into a pipe, never in one
    command with a commit or a push. A run in the background gets a watcher that reports a hang. One full suite
    on a repository at a time.

## Changing files

16. Files are changed with the editor tools or a script file, never shell one-liners or heredocs: the shell strips
    backticks and backslashes. Before a commit, read the changed-file list.
17. Before a behaviour change is reported, grep the project's prose (its `CLAUDE.md` names where) for the words of
    the old behaviour, and fix each place in the same branch.
18. A program started for the owner gets an environment without this session's variables (`CLAUDE*`, `VSCODE_*`,
    `ELECTRON_*` and the project's own test variables); a probe of the real `claude` runs with `CLAUDE_CONFIG_DIR`
    set to an empty folder.

## Prototype mode

19. For UI and exploratory work, at the owner's request, the change is tried live in real code first: only what
    was asked, shown running. Meanwhile the board's mockup step (Spec writing) and Test first wait, and a red test
    is fine. After the owner says the prototype is done, the spec is written from what was built, then the normal
    cycle follows: tests, review, checks. Commit and acceptance rules still hold, and nothing is merged into the
    project's integration branch before it is finished and green.

## Lessons and the retro

20. A lesson is one event and the change in behaviour it asks for. When the owner corrects how you worked, a gate
    catches what you should have caught, or a wrong assumption costs time, write it at once at the end of the
    project's lesson list (its `CLAUDE.md` names and loads it, so every later session gets it), in this form:

        ## YYYY-MM-DD Short title

        - What happened: the concrete event, in one sentence.
        - Do instead: what a future session does, in one sentence it can act on.
        - Repeats: the rule or lesson this repeats, when it does.

    A one-off fixed at its source is no lesson. A fact true only of this machine or of the owner goes to Claude's
    memory, not the list.
21. The list has no size limit. From 5 open lessons on, the session offers the owner a retro, and starts it only
    on their yes.
22. A retro takes each lesson to the lowest step that would have prevented it: drop it, a rule, a skill step, a
    review checklist line or a decision record where the project has them, a test, a machine guard (a hook or a
    permission rule). A lesson with a Repeats line goes one step higher
    than what it repeats: what goes wrong a second time gets a machine guard, not another sentence. What a guard
    now enforces loses its prose rule; an owner's rule only on their yes (rule 24).
23. The retro asks of every lesson whether it would hold in another project, with other tools and another subject.
    If so, it offers it to the owner as a shared candidate; on their yes it goes into this file, and every other
    project gets a board item to copy the change (onto the board itself once item 140 lands). An older project
    rule can be raised the same way.
24. The rules a project's `CLAUDE.md` marks as the owner's: a retro may sharpen one; loosening or removing one
    needs the owner's yes.
