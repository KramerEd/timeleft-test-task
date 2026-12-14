# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-aeaebbb0b55bb0468

## user

Read-only code review, Standards axis. Do not edit files, do not touch devices or simulators, do not run Metro.

Repository worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a50c3bc0630c9bf7f (branch KramerEd/issue-9-share, work is uncommitted).
The change: `git diff origin/KramerEd/issue-8-open-event` (tracked edits to components/EventDetails.tsx and .argent/README.md) plus the untracked files components/ShareButton.tsx, domain/shareMessage.ts, domain/shareMessage.test.ts, .argent/e2e/qa-event-share.yaml. Ignore the png files.

Standards sources in the repo: AGENTS.md, GLOSSARY.md, .argent/README.md (rules for app code and for tests), .scratch/event-discovery/spec.md (section "Architecture"/"Implementation Decisions").

Smell baseline (always judgement calls; a documented repo standard overrides it): Mysterious Name; Duplicated Code; Feature Envy; Data Clumps; Primitive Obsession; Repeated Switches; Shotgun Surgery; Divergent Change; Speculative Generality; Message Chains; Middle Man; Refused Bequest.

Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls. Skip anything tooling enforces. Under 400 words.

## assistant

- `Bash` {"command":"git diff origin/KramerEd/issue-8-open-event && for f in components/ShareButton.tsx domain/shareMessage.ts domain/shareMessage.test.ts .argent/e2e/qa

- `Bash` {"command":"cat -n components/EventCard.tsx components/EventDetails.tsx domain/eventTime.ts; grep -n \"TBA\\|toUpperCase\\|Label\\|export\" domain/events.ts; ca

- `Bash` {"command":"sed -n 88,96p .scratch/event-discovery/spec.md; grep -n \"expo-linking\\|\\\"scheme\\\"\" package.json app.json","description":"Read the share secti

Standards review of the issue-9 share change. No hard violation in the app code; two in the e2e test, both with a mitigating context.

## Hard violations

**`.argent/e2e/qa-event-share.yaml`, lines 16-20 and 29-33**
- Rule: `.argent/README.md` §3.8, "Each acceptance criterion maps to one `await:` or `assert:`."
- The share-sheet check and the dismiss check are raw `tool: await-ui-element` steps.
- The new §9 in the same diff explains why, but §3.8 still reads as absolute. Amend §3.8 with the exception, or the two sections contradict each other.

**`.argent/e2e/qa-event-share.yaml`, after line 7**
- Rule: `.argent/README.md` §3 "Data dependency", "each test taps `status-chip-all` right after launch."
- The test gates on `event-card-evt_777` without that tap.
- `qa-event-detail.yaml` has the same gap, so the gap came in with an earlier issue. The test breaks once evt_777 leaves the upcoming list.

## Judgement calls

**Duplicated Code, `domain/shareMessage.ts:8`**
```ts
const location = event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA';
```
- This is the third copy, after `components/EventCard.tsx:19` and `components/EventDetails.tsx:20-22`.
- The comment "The placeholders are those of the Event card" admits the coupling. A change to the placeholder now needs three edits (Shotgun Surgery).
- `spec.md` "Code shape" puts domain rules in pure functions, the way `formatEventTime` owns "Date TBA". A location formatter in `domain/` would remove all three copies.

**Duplicated rule, `domain/shareMessage.ts:6`**
```ts
const type = event.type.charAt(0).toUpperCase() + event.type.slice(1);
```
- The components capitalise the Event type with `textTransform: 'capitalize'`. Two mechanisms now give the same result. Minor.

**Glossary, `domain/shareMessage.ts:8`**
- `GLOSSARY.md` lists "location" under _Avoid_ for Zone. The variable is named `location`.
- The spec itself says "Location TBA" and the existing testIDs use `-location`, so this follows repo practice.

**§3.5 idle wait, `qa-event-share.yaml:34`**
- No `await: { idle: true }` after the sheet closes. A sheet is arguably not a screen change, so this is optional.

**Mysterious Name, `domain/shareMessage.test.ts:5`**
- The comment `// evt_777` does not say that the fixture mirrors the Feed record used by the e2e test.

## Conforms

- `spec.md` "Code shape": the share message is a pure domain function with a Jest test and no render. `createURL` stays in the component.
- `spec.md` "Share and deep link": the code uses the Expo linking helper and the React Native `Share` API.
- README §2.2 and §2.5: the `share-button` testID sits inside the reusable component.
- README §3.1, §3.2, §3.4, §3.9: `when:` wraps actions only, `launch:` is first, the test selects by id, and the visible check comes before the hidden check.
- The Jest test names use the glossary terms.

Not checked: I ran no tests, lint or typecheck, and did not replay the e2e test. Commit and pull request rules do not apply yet, because the work is uncommitted.
