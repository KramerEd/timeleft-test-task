# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-a1e2e3c7797bbf060

## user

Read-only code review, Standards axis. Do not edit files, do not touch simulators/emulators or port 8081, do not run git write commands.

Repo worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a4203f29424ad4263 (branch KramerEd/issue-7-search, changes are UNCOMMITTED).
See the change with: `git diff origin/KramerEd/issue-5-summary -- components/EventList.tsx` plus the new untracked files: `components/SearchField.tsx`, `domain/search.ts`, `domain/search.test.ts`, `.argent/e2e/qa-events-search.yaml`. (Ignore the PNG files.)

Standards sources: `AGENTS.md`, `.argent/README.md` (rules for app code and tests), `GLOSSARY.md` (domain terms), `.scratch/event-discovery/spec.md` section "Architecture"/"Implementation Decisions". Sibling code for conventions: `domain/summary.ts`, `components/StatusChips.tsx`.

Also apply this smell baseline (always judgement calls; a documented repo standard overrides it): Mysterious Name; Duplicated Code; Feature Envy; Data Clumps; Primitive Obsession; Repeated Switches; Shotgun Surgery; Divergent Change; Speculative Generality (abstraction/params for needs the spec lacks); Message Chains; Middle Man; Refused Bequest.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls. Skip anything tooling (tsc, eslint) enforces. Under 400 words.

## assistant

- `Bash` {"command":"git diff origin/KramerEd/issue-5-summary -- components/EventList.tsx && for f in components/SearchField.tsx domain/search.ts domain/search.test.ts .

**Standards review: issue-7 search (read-only)**

No clear hard violation found. Two likely violations sit in the e2e test, and the rest are judgement calls.

**Likely violations: `.argent/e2e/qa-events-search.yaml`**

1. `.argent/README.md` §3.2 says a test "leaves no state behind, so it can run twice in a row". The test ends with `qqqq` still in the field (line 19). The query lives in `EventList` state, and README §6 lists the reload behaviour of `launch:` as "not verified". If `launch:` only foregrounds the app, the second run fails at line 10. Add a final `tap: { id: search-clear }`, or prove that `launch:` resets state.
2. §3.8 says each acceptance criterion maps to one `await:` or `assert:`. Two claims have no check:
   - The echo on line 15 says "the field is empty". Only the card check follows it.
   - The rule "the Summary follows the search" (`EventList.tsx` comment) has no check at all.

**Judgement calls**

- **`domain/search.test.ts:4`**: the comment says "Every record below is copied from the Feed". The ids `evt_sp`, `evt_mal`, `evt_lyon`, `evt_krk`, `evt_none` and `evt_113p` look invented. If they are, the comment is false. README "Data dependency" expects real Feed ids.
- **`domain/search.ts:7`**: the regex `/[̀-ͯ]/g` holds raw combining characters. A reader cannot see the range, and an editor that normalises text can break it. Write `/[\u0300-\u036f]/g`. Smell: Mysterious Name.
- **`domain/search.ts:35`**: `queryWord.length >= 4` is an inline magic number. The doc comment explains it, so a named constant is optional.
- **`components/EventList.tsx`**: ``key={`${selected} ${query}`}`` remounts FlashList on every keystroke. `AGENTS.md` says "Prioritize … performance". The comment documents the reason, so this is a trade-off, not a violation.
- **`components/SearchField.tsx:19,49`**: `'#888'` and `'#ccc'` are hard-coded while the text colour comes from the theme. `'#ccc'` repeats `StatusChips.tsx:52`, so it follows the sibling convention. Smell: Duplicated Code, minor.
- **`components/SearchField.tsx:18`**: the placeholder says "type, zone or city". `GLOSSARY.md` uses "Event type", "Zone" and "City". It is UI copy, so it is acceptable.

**Complies**

- `search` is a pure function in a plain module with a Jest test and no render (spec "Code shape").
- `search-input` matches README §2.2, and the `testID`s sit in the reusable component (§2.5).
- The YAML name, the `launch:` first step, the 15000 timeout, the `status-chip-all` tap, the id selectors and the visible-then-hidden order all follow §3.1, 3.2, 3.4, 3.6 and 3.9.
- The controlled `value`/`onChange` props match `StatusChips`.
- I found no Speculative Generality, Feature Envy or Middle Man.

Not checked: whether a recorder made the YAML (§3.3), the four device runs (§4.6), and the test ids against the live Feed. The main risk is the leftover `qqqq` on a second run.
