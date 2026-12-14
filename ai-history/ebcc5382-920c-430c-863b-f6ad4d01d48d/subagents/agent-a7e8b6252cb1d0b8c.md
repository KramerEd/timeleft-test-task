# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-a7e8b6252cb1d0b8c

## user

Read-only code review, Standards axis. Do not edit files, do not touch devices, simulators, port 8081 or git state.

Repository worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a7b4c7770db09f8b8 (use absolute paths / `git -C`).
Diff: `git diff 1c06c1d...HEAD -- . ':!ai-history' ':!.scratch'` plus the uncommitted work `git diff -- . ':!ai-history'`. Commits: `git log 1c06c1d..HEAD --oneline --first-parent` (five merge commits that join sibling feature branches; the work under review is mostly the conflict resolutions, chiefly components/EventList.tsx, components/EventDetails.tsx, .argent/e2e/*.yaml, .argent/README.md).

Standards sources: AGENTS.md, GLOSSARY.md, .argent/README.md (rules for app code and tests), .scratch/event-discovery/spec.md.

Smell baseline (always judgement calls; a documented repo standard overrides): Mysterious Name; Duplicated Code; Feature Envy; Data Clumps; Primitive Obsession; Repeated Switches; Shotgun Surgery; Divergent Change; Speculative Generality; Message Chains; Middle Man; Refused Bequest.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls. Skip anything tooling enforces. Focus on the merged result, not on the history of each feature branch. Under 400 words.

## assistant

- `Bash` {"command":"git log 1c06c1d..HEAD --oneline --first-parent && git diff 1c06c1d...HEAD --stat -- . ':!ai-history' ':!.scratch' && git diff --stat -- . ':!ai-hist

- `Bash` {"command":"git diff 1c06c1d...HEAD -- components domain/events.ts domain/filters.ts domain/search.ts domain/summary.ts domain/shareMessage.ts && git diff 1c06c

- `Bash` {"command":"cat .scratch/event-discovery/spec.md && cat -n components/EventList.tsx && ls .argent/e2e","description":"Read the spec and the merged EventList"}

- `Bash` {"command":"cat -n components/FilterSheet.tsx components/SearchField.tsx components/StatusChips.tsx components/ShareButton.tsx domain/filters.ts domain/summary.

- `Read` {"file_path":"~/.claude/projects/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/tool-results/b3oatj4st.txt","a

- `Bash` {"command":"git diff -- .argent && git diff 1c06c1d...HEAD -- .argent/README.md && cat -n src/app/index.tsx src/app/\\(tabs\\)/index.tsx 2>/dev/null | head -60;

- `Bash` {"command":"git log 1c06c1d..HEAD --first-parent --format='--- %s%n%b' && git diff 1c06c1d...HEAD -- .argent/e2e/qa-events-availability.yaml .argent/e2e/qa-even

**Standards review: merged result of `1c06c1d...HEAD` plus uncommitted work**

No hard violation in the app code: testIDs, the pipeline order, glossary terms and the `status-chip-all` preamble in all 11 tests match the rules.

## Documented standards

1. **`components/EventList.tsx:45-51`: spec, "States: … empty with a 'Clear filters' action".** The action shows only when `activeCount(filters) > 0`. An empty list from the search or from a chip (the Feed has no `live` Event) shows "No Events." with no action. `qa-events-search` checks only `events-empty`. Hard, as written.
2. **`components/EventList.tsx:45-68`: `.argent/README.md` §10, "A failed refresh keeps the list and shows `events-refresh-error`".** `RefreshError` and `onRefresh` sit on the `FlashList`. The empty branch unmounts it, so an empty result has no pull-to-refresh and hides the refresh error. This comes from the conflict resolution (the empty state of #11 was dropped). Judgement call.
3. **`qa-event-detail.yaml:19`, `qa-events-availability.yaml:13`: README §3.9 and §3.11.** `hidden: event-bar` and `hidden: event-card-evt_777-bar` have no `visible` check first. No test asserts a bar that is present, so a typo in either id passes. README §10 records this weakness for `events-error` only. Judgement call.
4. **`qa-events-filter-sort.yaml:16`, `qa-events-browse.yaml:10`: README §3, "The example ids are in the spec".** `city-option-10` and `evt_538` are not in the spec table. Nit.
5. **`qa-events-filter-sort.yaml:24,28,35,39`: README §3.5.** The first open of the sheet proves `filters-sheet`. The later ones prove `filters-clear` or `sort-option-latest` instead. Nit.
6. **Merge subjects: AGENTS.md, "Subject: `type(scope)`… at most 60 characters".** All five are default `Merge branch …` subjects of about 70 characters. The bodies do follow the rule. Hard only if the rule covers merges.

## Baseline smells (all judgement calls)

- **Duplicated Code, location placeholder:** `event.zone && event.city ? … : 'Location TBA'` appears in `domain/shareMessage.ts:8`, `components/EventCard.tsx:19` and `components/EventDetails.tsx:22`. The spec wants domain rules in pure modules; this one is in two components.
- **Duplicated Code, capitalisation:** `components/FilterSheet.tsx:51` (`type[0].toUpperCase() + type.slice(1)`) and `domain/shareMessage.ts:6`, while `EventCard` uses `textTransform: 'capitalize'`.
- **Duplicated Code, tie-break:** `byId` in `domain/filters.ts:20` copies the last line of `soonestFirst` in `domain/events.ts`. The comment admits it.
- **Duplicated Code, styles:** `selected: { borderColor: '#2f95dc', backgroundColor: '#2f95dc33' }` is identical in `StatusChips.tsx:54` and `FilterSheet.tsx:128`. The chip and option styles are near copies.
- **Repeated Switches:** `showsFillBar` and `availabilityLabel` in `domain/events.ts` both branch on `past` and `cancelled`.
- **Mysterious Name:** `StatusChips` renders the glossary's Summary, and its `onSelect: (status: StatusFilter)` can carry `'all'`, which is not a Status.
- **Primitive Obsession:** `key={JSON.stringify([selected, query, filters])}` in `EventList.tsx:55` remounts the list on every keystroke.
- **Shotgun Surgery:** the eight-line launch preamble is in 11 YAML files. README §3.2 (standalone tests) overrides this.

Not checked: the Jest files, `ai-history/`, `.scratch/` evidence, and whether the tests pass (no device runs). The line numbers come from the working tree.
