# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-a96d2358ed18f01dd

## user

Read-only code review, Spec axis. Do not edit files, do not touch simulators/emulators or port 8081, do not run git commands that change state. You may run `npm test` in the worktree.

Repo worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c (use absolute paths; cwd resets between commands).
The change is uncommitted. See it with `git -C <worktree> diff origin/KramerEd/issue-2-browse` plus the untracked files: domain/eventTime.ts, domain/eventTime.test.ts, .argent/e2e/qa-events-time.yaml.

Spec: GitHub issue #3 "Show the Event time" (`gh issue view 3 --repo KramerEd/timeleft-test-task`), plus the section "Event time" of .scratch/event-discovery/spec.md and the test rules in .argent/README.md. Note: the `status-chip-all` control named in the test rules does not exist yet (it arrives with issue #5), so the Argent test cannot tap it; the list currently shows all Events soonest first.

Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong (check the expected weekday strings in the tests against a real calendar, and whether the non-UTC guard in the Jest test is sound). Quote the spec line for each finding. Under 400 words.

## assistant

- `Bash` {"command":"W=~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c; cd $W; git diff origin/KramerEd/issue-2-browse; echo ----; cat domain

- `Bash` {"command":"W=~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c; cd $W; for d in 2025-01-01 2026-12-31 2027-01-01 2027-03-28 2027-10-3

**Spec review, issue #3: no blocking findings.** Jest passes (20 tests, run with `TZ=Australia/Melbourne`). I did not run the Argent test.

**(a) Missing or partial**

1. Not shown in this change: "It passes twice on iOS and twice on Android." The YAML exists, but the diff holds no run evidence, and I was told not to touch the simulators.
2. Known deviation: "each test taps `status-chip-all` right after launch." `qa-events-time.yaml` does not tap it, because the control arrives with #5. The test relies on `evt_777` being the first card. That holds today: the live Feed gives it `2025-01-01T07:00:00Z`, the earliest Event time. Add the tap when #5 lands.

Everything else is implemented:
- "One pure function formats the Event time in UTC with a fixed English format that includes the year": `domain/eventTime.ts`, UTC getters, no date library.
- "An Event with no Event time shows 'Date TBA'": handled in the function and tested.
- "No relative words": none.
- "`testID="event-card-<id>-date"`": now rendered on every card, not only for `null`.
- "Jest covers the midnight and DST edges": all four Feed values are tested, and each exists once in the live Feed.

**(b) Scope creep**

None. The `package.json` change to `"test": "TZ=Australia/Melbourne jest"` is what the spec asks for: "The tests run with a non-UTC device zone (for example `TZ=Australia/Melbourne`)."

**(c) Implemented but possibly wrong**

1. Weekday strings are correct. Checked against the system calendar:
   - 1 Jan 2025 is Wed
   - 31 Dec 2026 is Thu
   - 1 Jan 2027 is Fri
   - 28 Mar 2027 is Sun
   - 31 Oct 2027 is Sun
2. The non-UTC guard is sound. Melbourne is UTC+11 on all five test dates, so local getters would fail every case. The guard reads the offset at one instant only (31 Dec). A zone that is UTC+0 in winter, such as London, fails the guard, which is the safe direction.
3. Minor: the zone lives only in the npm script. A bare `npx jest` or an IDE runner uses the machine zone; the guard catches UTC machines. The inline `TZ=` syntax does not work in Windows `cmd`. The spec line "The tests run with a non-UTC device zone" is met for `npm test`.
4. Minor: the test names say "Europe moves to summer time", but `2027-03-28T00:30:00Z` is not a DST change in Melbourne. The cases prove independence from the device zone, not a device DST jump. The spec only requires "the midnight and DST edges from the Feed", so this is a naming point.

**Files**
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c/domain/eventTime.ts`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c/domain/eventTime.test.ts`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c/components/EventCard.tsx`
- `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c/.argent/e2e/qa-events-time.yaml`

Not checked: lint, typecheck, `argent e2e check`, and device runs. Risk: the Argent test breaks if the Feed gains an Event earlier than `evt_777`.
