# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-ad8a7d976c5a56e39

## user

Read-only code review, Spec axis. Do not edit files, do not touch simulators, devices or port 8081, do not run git commands that change state.

Repository worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a6b01b4a9922ccfe4 (Expo / React Native app).

The change is uncommitted. See it with `git diff origin/KramerEd/issue-2-browse` plus these new untracked files: components/StatusChips.tsx, domain/summary.ts, domain/summary.test.ts, .argent/e2e/qa-events-summary.yaml. (Ignore PNG files.)

Spec: GitHub issue 5 — run `gh issue view 5 --repo KramerEd/timeleft-test-task` — and `.scratch/event-discovery/spec.md` (sections "Events screen", "Testing Decisions") and `.argent/README.md`. Search field, Filters button, Event time and Availability belong to other issues; they are out of scope here.

Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong (look for real bugs too, e.g. React/FlashList behaviour, accessibility props). Quote the spec line for each finding. Under 400 words.

## assistant

- `Bash` {"command":"gh issue view 5 --repo KramerEd/timeleft-test-task; echo ----DIFF; git diff origin/KramerEd/issue-2-browse -- . ':!*.png'; echo ----NEW; for f in co

- `Bash` {"command":"cat -n .scratch/event-discovery/spec.md; echo ----; cat -n .argent/README.md; echo ----; cat -n components/EventList.tsx; ls domain components .arge

- `Bash` {"command":"cat -n domain/events.ts; cat -n components/EventCard.tsx | head -40; find app src/app -name '*.tsx' 2>/dev/null | xargs grep -n \"EventList\\|testID

**Spec review, issue 5. No blocking defect found. I only read the code: I did not run Jest, tsc, lint or the Argent tests.**

### (a) Missing or partial

1. **Start selection has no e2e verdict.** Issue: *"'Upcoming' is selected at start."* README rule 8: *"Each acceptance criterion maps to one `await:` or `assert:`."* `qa-events-summary.yaml` taps `status-chip-all` first, so the test still passes if the app starts on "All". The issue's own script omits this check too, so the gap is in the ticket as well.
2. **Screen-reader mark has no automated check.** Issue: *"The selected chip is marked for screen readers too."* The code sets `accessibilityState={{ selected }}`, but no test reads it.
3. **`qa-app-launch.yaml` ends on an action.** README rule 8: *"An `echo:` or a screenshot is not a verdict."* The last step is `tap: { id: status-chip-all }` with no `await:` after it, so a broken chip would still pass.
4. **Counts use the full Feed.** Spec: *"The counts follow the search, the Event type and the City, but not the selected Status."* `summarise(data)` is correct for now, because search and filters do not exist yet. The later issues must pass the narrowed list instead.

### (b) Not asked for

1. **`key={status}` on `FlashList`** (`components/EventList.tsx:41`). Neither the spec nor the issue asks to reset the scroll position. The key remounts the whole list on each chip tap. This is harmless at Feed size, but it is extra behaviour.
2. **`accessibilityLabel={`${label}, ${count} Events`}`** (`components/StatusChips.tsx:30`). Not requested, but a reasonable accessibility addition. Keep it.
3. **Empty state now depends on the selected Status.** `shown.length === 0` replaces `data.length === 0`. The change is needed: "Live" has 0 Events (spec: *"The Feed has neither"*), and the chips stay visible above "No Events."

### (c) Implemented, possibly wrong

1. **Chips are absent while loading and on error.** Spec: *"Top to bottom: search field, Summary row, Filters button, list."* `StatusChips` renders inside `EventList`, after the early returns. So `await: { visible: { id: status-chip-all } }` times out after 15 s on a Feed error instead of showing `events-error`. The later issues must also lift the row out to place the Filters button under it.
2. **`accessibilityRole="button"` with `selected`.** It works on VoiceOver and TalkBack. `"tab"` or `"radio"` describes a one-of-five choice better. This is a nit.
3. **Chip labels can truncate.** `numberOfLines={1}` with `flex: 1` cuts "Cancelled" at large font scales. The `accessibilityLabel` still carries the full text.

### Checked and correct

- Five chips with the five required ids; all show at a count of 0.
- `summarise` is pure, and Jest covers both fallback cases (`evt_653`, `evt_845`).
- `normalise` only emits the four known Statuses, so `summary[event.status] += 1` cannot produce `NaN`.
- Counts do not depend on the selected Status.
- The `evt_777` visible, then hidden sequence follows README rule 9.
- Both existing tests tap `status-chip-all` after launch.

Not checked: the "passes twice on iOS and twice on Android" criterion, and whether the test was recorded live (README rule 3).
