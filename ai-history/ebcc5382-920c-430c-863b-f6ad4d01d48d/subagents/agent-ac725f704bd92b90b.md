# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-ac725f704bd92b90b

## user

Read-only code review, Spec axis. Do not edit files, do not touch simulators/emulators or port 8081, do not run git write commands. You may run `npx jest domain/search` and small `node`/jest experiments that write nothing into the repo.

Repo worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263 (branch KramerEd/issue-7-search, changes are UNCOMMITTED).
See the change with: `git diff origin/KramerEd/issue-5-summary -- components/EventList.tsx` plus the new untracked files: `components/SearchField.tsx`, `domain/search.ts`, `domain/search.test.ts`, `.argent/e2e/qa-events-search.yaml`.

Spec: GitHub issue #7 of KramerEd/timeleft-test-task (`gh issue view 7`), and the "Search" and "Summary row" bullets of `.scratch/event-discovery/spec.md`. Note: the filter sheet belongs to a different issue (#6) and is not on this branch, so "works together with the filters" can only be judged for the Status chips.

Look especially hard for correctness bugs in `domain/search.ts` (the `oneLetterApart` edit-distance-1 check: substitution, insertion, deletion, at start/middle/end of a word; the accent fold; word splitting), with concrete failing inputs if you find any.

Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the spec line for each finding. Under 400 words.

## assistant

- `Bash` {"command":"gh issue view 7 2>&1 | head -80; echo ----SPEC; grep -n -i -B2 -A12 'search\\|summary row' .scratch/event-discovery/spec.md | head -150; echo ----DI

- `Bash` {"command":"npx jest domain/search 2>&1 | tail -8; grep -n 'replace' domain/search.ts | xxd | head -5; ls; ls domain; grep -rn \"zone\\|city\" domain/events.ts 

- `Bash` {"command":"curl -s https://cdn.timeleft.com/frontend-tech-test/mobile-events.json -o \"/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-

**Spec review, issue #7: no correctness bug found in `domain/search.ts`.**

Checks I ran: `npx jest domain/search` passes (14 tests). I brute-forced `oneLetterApart` against a reference Levenshtein on all strings of length 0–6 over `{a,b}` (16,129 pairs) and found 0 mismatches. That covers substitution, insertion and deletion at start, middle and end. The fold regex bytes are U+0300–U+036F, and every Zone, City and Event type in the live Feed folds to plain ASCII.

**(a) Missing or partial**

- "It passes twice on iOS and twice on Android." I could not verify this, because simulators were off limits. Two evidence PNGs exist, but they are no proof of four passes.
- "replace the text with `qqqq`". The YAML taps `search-clear` and then types, with an extra `evt_777` check in between. The outcome is equivalent and it covers the clear action, but it is not the literal step.
- spec.md: "States: … empty with a 'Clear filters' action." `events-empty` shows only "No Events." This probably belongs to #6; confirm.

**(b) Not asked for**

- `key={`${selected} ${query}`}` in `components/EventList.tsx` remounts the FlashList on every keystroke. The spec has no "start at the top" rule for search, and the remount throws away cell recycling while the user types.
- `keyboardDismissMode="on-drag"` and `keyboardShouldPersistTaps="handled"` are small and reasonable, but not in the spec.
- The `search-clear` testID is not named in the issue. It is harmless.

**(c) Implemented, but questionable**

- "A query word of 4 or more letters also matches a whole word with one wrong, missing or extra letter." Length counts digits and punctuation, and candidate words have no minimum length. Traced by hand against the Feed vocabulary:
  - `12th` and `10th` match Zone `11th`.
  - `mile` and `isle` match `ile` (Presqu'île).
  - `solo` matches `soho`; `ride` matches `rive` and `side`.
  
  This follows the letter of the spec, but `12th` returning `11th` is a visible false positive.
- "The query splits into words." The query splits on whitespace only, while Event text splits on `[^a-z0-9]+`.
  - `croix-rousse` and `presqu'ile` match only through the raw substring.
  - `presquile` and `saopaulo` find nothing. The spec does not require them.
  - `paris,` matches only by accident, because the comma counts as the one extra letter.
- Jest list: all 11 required cases are present. The fixture comment "Every record below is copied from the Feed" is not true, because `evt_sp`, `evt_mal`, `evt_lyon`, `evt_krk`, `evt_none` and `evt_113p` are invented ids. AGENTS.md asks commits to name data facts, so fix the comment.
- "The Summary counts follow the search": correct. `summarise(found)` runs before `withStatus`.
- "above the Summary row", `search-input`, `events-empty`: correct.

Files:
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263/domain/search.ts`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263/domain/search.test.ts`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263/components/EventList.tsx`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263/components/SearchField.tsx`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263/.argent/e2e/qa-events-search.yaml`

Not checked: the Argent runs, the UI on a device, and the filter sheet (#6). I fetched the public Feed once and saved it to `/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad/feed.json`.
