# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-abb65a09fbfa02793

## user

Read-only code review, Standards axis. Do not edit any file, do not touch devices or simulators, do not run Metro.

Repository worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a1574a886995115cc (run every command from there with absolute paths).

The change is uncommitted. See it with `git diff origin/KramerEd/issue-35-empty-refresh` plus the new untracked files: `domain/emptyState.ts`, `domain/emptyState.test.ts`, `.argent/e2e/qa-events-empty-actions.yaml`. Ignore the two PNG files.

Standards sources: `AGENTS.md`, `GLOSSARY.md` (domain terms; use of its terms is a standard), `.argent/README.md` (testID scheme in section 2, test rules in section 3).

Smell baseline (Fowler; always judgement calls, a documented repo standard overrides it):
- Mysterious Name: a name that does not reveal what it does or holds.
- Duplicated Code: the same logic shape in more than one hunk or file.
- Feature Envy: a method that reaches into another object's data more than its own.
- Data Clumps: the same few fields or params keep travelling together.
- Primitive Obsession: a primitive standing in for a domain concept.
- Repeated Switches: the same switch/if-cascade on the same type recurs.
- Shotgun Surgery: one logical change forces scattered edits.
- Divergent Change: one module edited for several unrelated reasons.
- Speculative Generality: abstraction or parameters for needs the spec does not have.
- Message Chains: long a.b().c().d() navigation.
- Middle Man: a function that mostly delegates.
- Refused Bequest: an implementer that ignores most of what it inherits.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces. Also flag any real correctness bug you see. Under 400 words.

## assistant

- `Bash` {"command":"git status --short && git diff origin/KramerEd/issue-35-empty-refresh && cat domain/emptyState.ts domain/emptyState.test.ts .argent/e2e/qa-events-em

- `Bash` {"command":"sed -n 1,80p .argent/README.md && cat -n components/EventList.tsx && grep -rn \"events-empty\\|No Events\" --include=*.yaml --include=*.tsx --includ

- `Bash` {"command":"cat domain/search.ts; grep -rn \"events-empty-clear\\b\" .argent/e2e | grep -v clear-search; grep -n \"activeCount\" -r domain components | head; se

**Standards review, issue #36 (uncommitted diff vs `origin/KramerEd/issue-35-empty-refresh`)**

No hard correctness bug found. I read the code only; I did not run Jest, lint, tsc or Argent.

**Hard violations**

1. `components/EventList.tsx:82`: the comment says of `events-empty-clear` that "saved tests tap it". No YAML under `.argent/e2e/` taps that id, so the stated reason to keep the odd id is false. With no test tied to it, the id can be renamed `events-empty-clear-filters` to match the other two (`.argent/README.md` §2 rule 2, one naming scheme per control). Either rename it, or correct the comment and the §13 note.
2. `components/EventList.tsx:68`: stale comment, "Lets the empty state fill the list and stay centred." The same diff un-centres the empty state (`styles.empty`, line 99), so two comments now contradict each other.
3. `.argent/README.md` §3 rule 8 ("each acceptance criterion maps to one `await:` or `assert:`"): "Clear filters" has no e2e check in any saved test. §13 only admits the gap for the two-action case. If #36 lists "Clear filters" as a criterion, this is a breach; otherwise record the gap in §13.

**Judgement calls against documented rules**

- §3 rule 1 ("one user story, one test"): `qa-events-empty-actions.yaml` covers two stories, "Clear search" and "Show all".
- §3 rule 4 ("`text` only for fixed copy"): `text: 'No Events match "qqqq".'` is copy computed from the typed query. `No live Events.` is also computed. Both are deterministic, so this is borderline.
- §3 "never on counts": the gate on Live having 0 Events is documented in §13, so it is acceptable.
- `GLOSSARY.md`: terms are used correctly (Event, Status, Feed, City, Event type). No avoided term appears.

**Baseline smells (all judgement calls)**

- Mysterious Name: `act` (`EventList.tsx:42`), `word` for a trimmed query that may hold several words (`emptyState.ts:16`), and the style `cause`. The parameter `narrowed: number` reuses the name of the `narrowed` array in `EventList`; `narrowedCount` would say what it holds.
- Duplicated Code / Shotgun Surgery: `EmptyAction` is keyed in three places: the union, `act` and `EMPTY_ACTIONS`. A new action needs three edits, two of them in parallel `Record`s in one file.
- Data Clumps: `(query, filters, selected)` travel together into `emptyState(...)` and into `key={JSON.stringify([selected, query, filters])}`.
- Primitive Obsession: `No ${selected} Events` prints the raw `StatusFilter` value as UI copy. Calling `emptyState(..., 'all', n > 0)` returns "No all Events". The list is never empty in that case, so it is unreachable from the UI, but the function contract allows it and no test pins it.
- Unreadable expression: `const match = causes && \` match ${causes}\`` relies on an empty string being falsy and then interpolates it.

**Not checked:** the text of issue #36 (the Spec axis), the commit rules in `AGENTS.md` (nothing is committed yet; the `ai-history/` export is still due at commit time), and the two PNG files.
