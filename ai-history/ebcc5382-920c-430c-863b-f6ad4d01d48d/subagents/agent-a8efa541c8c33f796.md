# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-a8efa541c8c33f796

## user

Read-only code review, Standards axis. Do not edit any file, do not touch devices, do not run git commands that change state.

Repository worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-abc6018f2eeef0ba3 (Expo SDK 58 / React Native app).

Diff under review: run `git diff origin/KramerEd/issue-8-open-event -- app components domain .argent` in that directory (this includes uncommitted working-tree changes; ignore `ai-history/`). Also read the new untracked file `.argent/e2e/qa-event-deeplink.yaml`. Commits so far: `git log origin/KramerEd/issue-8-open-event..HEAD --oneline`.

Standards sources: `AGENTS.md`, `GLOSSARY.md`, `.argent/README.md` (testID scheme and test rules) in that directory.

Smell baseline (always judgement calls, a documented repo standard overrides them): Mysterious Name; Duplicated Code; Feature Envy; Data Clumps; Primitive Obsession; Repeated Switches; Shotgun Surgery; Divergent Change; Speculative Generality; Message Chains; Middle Man; Refused Bequest.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls. Skip anything tooling enforces. Under 400 words.

## assistant

- `Bash` {"command":"git log origin/KramerEd/issue-8-open-event..HEAD --oneline; git status --short | grep -v ai-history; git diff origin/KramerEd/issue-8-open-event -- 

- `Bash` {"command":"git show --stat cd15cb8 | head -30; grep -rn \"event-availability\\|event-booked\\|status-chip-all\\|BackButton\\|open-url\" .argent/e2e | grep -v d

**Standards review: issue-10 diff vs `origin/KramerEd/issue-8-open-event`**

No clear-cut hard violation in the code hunks. Two process-level hard findings, then judgement calls.

**Hard violations**

1. `AGENTS.md` > Commits: "One issue, one commit, one pull request" and "Never bundle unrelated changes".
   - The branch already holds `cd15cb8 fix(event): give the seats label its own line`, which repairs #8 work.
   - The separate `fix:` commit is correct. But it sits on the #10 branch, so the #10 pull request will carry two commits and a fix to #8.
2. `.argent/README.md` §2 rule 5: "Put `testID`s in the reusable components, not in the screens."
   - `app/event/[id].tsx` adds `testID="event-not-found-action"` in the screen file.
   - Mitigation: `event-loading`, `event-error` and `event-not-found` already live there from #8. The diff extends the existing breach rather than starting it.

**Judgement calls against documented standards**

- `.argent/README.md` §3 data dependency: "each test taps `status-chip-all` right after launch". `qa-event-deeplink.yaml` does not, and asserts `event-card-evt_777` twice. No existing test taps the chip either (it probably arrives with #5), so this is a debt to settle when the chip lands.
- `.argent/README.md` §3 rule 4: "Select by `id`". `tap: { id: BackButton }` is a system id, not a project one. `qa-event-detail.yaml:16` sets the same precedent, inside an allowed `when: platform` action.
- `GLOSSARY.md`: the copy "Browse events" uses lowercase "events", while the line above says "Event not found". The comments use "Events screen" and "Event screen" correctly.
- `event-booked` and the split `event-availability` match the glossary terms Booked and Availability.

**Baseline smells**

- Duplicated Code / Primitive Obsession, `app/event/[id].tsx`:
  `<Text style={{ color: '#2e78b7' }}>Browse events</Text>`
  The same literal is in `app/+not-found.tsx:38`, and `constants/Colors.ts` has a `tint`. Inline style objects also differ from the `StyleSheet.create` used in every component.
- Duplicated Code, `app/event/[id].tsx` vs `app/+not-found.tsx`: a second "not found + link home" block. Small enough to leave.
- Duplicated Code, `qa-event-deeplink.yaml`: the `open-url` + `await event-screen` + `idle` triple repeats three times, and the Back block copies `qa-event-detail.yaml`. Acceptable under "each test is standalone".
- `components/EventDetails.tsx`: no smell. The hunk removes a join and is simpler than before.
- `app/_layout.tsx`: no smell.

**Not checked**

- I did not run lint, typecheck or the e2e test (read-only review, no devices).
- I did not check `unstable_settings.anchor` or `Link dismissTo` against the Expo SDK 58 docs; AGENTS.md requires that check before trusting either API.
- I did not check whether the test was recorded live (§3 rule 3) or passed twice per platform (§4 step 6).
