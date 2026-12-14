# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-a57d156cb46da473e

## user

Read-only code review, Standards axis. Do not edit, commit, or run the app. Work only in ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a278ce126e0bc08ba (use absolute paths; `git -C <dir>`).

The change is uncommitted work for GitHub issue #2 "Browse Events". See it with: `git -C <dir> status --short` and `git -C <dir> diff origin/KramerEd/issue-1-scaffold` plus the untracked files: domain/events.ts, domain/events.test.ts, components/useEvents.ts, components/EventCard.tsx, components/EventList.tsx, .argent/e2e/qa-events-browse.yaml (modified: app/_layout.tsx, app/(tabs)/index.tsx). No commits yet.

Standards sources in the repo: AGENTS.md, GLOSSARY.md (domain terms to use; "Avoid" lists), .argent/README.md (testID scheme, test rules), .scratch/event-discovery/spec.md section "Code shape".

Also apply this smell baseline (Fowler), always as judgement calls; a documented repo standard overrides it: Mysterious Name; Duplicated Code; Feature Envy; Data Clumps; Primitive Obsession; Repeated Switches; Shotgun Surgery; Divergent Change; Speculative Generality (abstraction/params/hooks for needs the spec lacks); Message Chains; Middle Man; Refused Bequest.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls. Skip anything tooling enforces (tsc, eslint). Under 400 words.

## assistant

- `Bash` {"command":"D=~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a278ce126e0bc08ba; cd $D; git status --short; git diff origin/KramerEd/issue-1-scaffold;

**Standards review, issue #2 (uncommitted diff): no hard violations of the code rules; two soft deviations from documented standards and four judgement-call smells.**

## Documented standards

1. **`.argent/e2e/qa-events-browse.yaml`, deviation from `.argent/README.md` §3 "Data dependency"**: "each test taps `status-chip-all` right after launch". The test does not tap it. `status-chip-all` does not exist in this diff, and the list shows all Events, so `evt_777` is stable today. The test will need a re-record when the Summary row arrives.
2. **`components/EventCard.tsx:13`, soft deviation from `GLOSSARY.md`**: Zone says "_Avoid_: district, neighbourhood, location". The diff adds the testID `${id}-location`. The copy `'Location TBA'` is fine, because the spec normalisation table requires it. The id name is new and not in the README §2.3 examples; `-zone` or `-place` would follow the glossary.
3. **`domain/events.ts:41`, judgement against spec "Feed and normalisation"**: "One normalise function turns a Feed record into an Event". `normalise(feed, now)` takes the whole Feed. The duplicate-id rule justifies this, so I would accept it.

Rules that hold:
- Spec "Code shape": the screen only composes, the domain rules are pure and tested with no render, and the components carry their own `testID`s.
- README §2.1, §2.3–2.5 (id scheme) and §3.1, §3.2, §3.4–3.7 (test rules).
- Glossary terms in types, comments and error messages.

## Baseline smells (all judgement calls)

- **Divergent Change, `components/useEvents.ts:12`**: `return normalise(feed, Date.now()).sort(soonestFirst);` puts one sort order into the shared cache entry. The spec lists three sort orders, so the sort must leave this hook later. `Date.now()` is also fixed at fetch time, so Status goes stale until a refetch.
- **Production code bent for the test, `components/EventList.tsx:36-37`**: `persistentScrollbar` exists only because "an Argent idle wait reads the fade as a loading screen". It changes what Android users see. The comment is honest; the owner should decide.
- **Mysterious Name, `domain/events.ts:49-50,65`**: `fromTime` is vague. Status is resolved twice: `STATUSES.find(...) ?? fromTime`, then `status === 'upcoming' ? fromTime : status`. One expression with a name like `statusByTime` reads more clearly.
- **Misplaced module, `components/useEvents.ts`**: a data hook with `FEED_URL` and `fetch` sits in `components/`. No documented rule forbids it.

Not checked:
- I did not read issue #2, so README §3.8 (one check per acceptance criterion) is open. The test has no assert for "Date TBA" or "Location TBA".
- I cannot tell whether the test was recorded live (README §3.3) or run four times (§4.6).
- Commit and pull request rules do not apply yet, because nothing is committed.
- I ran no tests, lint or type check.
