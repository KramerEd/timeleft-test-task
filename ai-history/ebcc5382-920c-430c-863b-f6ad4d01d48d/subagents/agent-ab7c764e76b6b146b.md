# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-ab7c764e76b6b146b

## user

Read-only code review, Standards axis. Do not edit files, do not touch simulators/emulators or port 8081, do not run git commands that change state.

Repo worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c (use absolute paths; cwd resets between commands).
The change is uncommitted. See it with `git -C <worktree> diff origin/KramerEd/issue-2-browse` plus the untracked files: domain/eventTime.ts, domain/eventTime.test.ts, .argent/e2e/qa-events-time.yaml. No commits yet on top of the base.

Standards sources to read: AGENTS.md, GLOSSARY.md, .argent/README.md, .scratch/event-discovery/spec.md (section "Code shape"), eslint.config.js.

Also apply this smell baseline (always judgement calls; a documented repo standard overrides it; skip what tooling enforces):
- Mysterious Name: name doesn't reveal what it does -> rename.
- Duplicated Code: same logic shape in more than one hunk -> extract.
- Feature Envy: method reaches into another object's data more than its own -> move.
- Data Clumps: same fields travel together -> bundle.
- Primitive Obsession: primitive standing in for a domain concept -> small type.
- Repeated Switches: same switch/if cascade recurs -> polymorphism or a shared map.
- Shotgun Surgery: one logical change forces scattered edits -> gather.
- Divergent Change: one module edited for unrelated reasons -> split.
- Speculative Generality: abstraction/params for needs the spec lacks -> delete.
- Message Chains: long a.b().c() navigation -> hide.
- Middle Man: mostly delegates -> cut.
- Refused Bequest: subclass ignores what it inherits -> composition.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces. Under 400 words.

## assistant

- `Bash` {"command":"git diff origin/KramerEd/issue-2-browse && echo ---- && cat domain/eventTime.ts && echo ---- && cat domain/eventTime.test.ts && echo ---- && cat .ar

- `Bash` {"command":"cat .argent/e2e/qa-events-browse.yaml components/EventCard.tsx; grep -rn \"status-chip\\|TBA\\|getUTC\\|TZ=\" --include=*.ts --include=*.tsx --inclu

**Standards review: issue-3 Event time (uncommitted diff)**

No hard violation of a documented standard. Four judgement calls follow.

**Documented standards: checked and met**
- `spec.md` "Code shape": `domain/eventTime.ts` is a pure function in a plain module, and Jest tests it with no render. `EventCard` keeps its own `testID`.
- `spec.md` "Event time": the format uses UTC getters, is fixed English with the year, and has no relative words.
- `.argent/README.md` §2.3 and §2.7: the id is `event-card-<id>-date`, and the value does not depend on the clock.
- `.argent/README.md` §3.1, 3.2, 3.4, 3.5, 3.6, 3.8: the name is `qa-events-time`, it launches first, selects by id, waits for `events-screen` with 15000, then `idle`, then one `assert:`.

**Judgement calls against documented standards**
1. `.argent/e2e/qa-events-time.yaml` does not tap `status-chip-all` after launch (`.argent/README.md` §3, "Data dependency"). The chip does not exist yet, and `qa-events-browse.yaml` has the same gap. The test relies on `evt_777` being the first card, so it breaks when the "Upcoming" default lands.
2. `GLOSSARY.md` defines **Zone** as an area inside a City, but the diff uses "device zone" for a time zone. This appears in three places:
   - the `eventTime.ts` comment: `so the device zone must not shift it`
   - the test `describe`: `on any device zone`
   - the YAML `echo`

   The glossary itself says "the time on the user's device". Suggest "device time zone".

**Baseline smells (judgement calls)**
3. Shotgun Surgery, mild: the Incomplete Event placeholders now live in two layers.
   - `domain/eventTime.ts`: `if (time === null) return 'Date TBA';`
   - `components/EventCard.tsx`: `` event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA' ``

   The spec lists "Event time format" as a domain rule, so the first is defensible. The asymmetry is the smell.
4. Hidden coupling between `package.json` and the test:
   - `"test": "TZ=Australia/Melbourne jest"`
   - `test('the tests run in a device zone that is not UTC', …)`

   The guard test asserts the environment, not the code. A direct `npx jest` run on a UTC machine fails it, and the inline `TZ=` form does not work in Windows shells. Setting `process.env.TZ` in a Jest setup file keeps this in one place.

**Checked and not flagged**
- The two `padStart` calls and the `DAYS`/`MONTHS` tables are too small to extract.
- `time: number | null` (Primitive Obsession) is in the base branch, not in this diff.

Files reviewed, all under `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afb9db648d57fe05c/`:
- `components/EventCard.tsx`
- `package.json`
- `domain/eventTime.ts`
- `domain/eventTime.test.ts`
- `.argent/e2e/qa-events-time.yaml`

Not checked: I did not run lint, the type check, Jest or the e2e test, and I did not read the issue #3 text. The README §4.6 requirement of two passes each on iOS and Android is unverified.
