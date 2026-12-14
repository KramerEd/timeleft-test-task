# Handoff: build "The Invitation" redesign, then review it with Impeccable

Date: 2026-12-14. Project: the Timeleft test task, an Expo SDK 58 native app (Events screen, Event screen, filter sheet, intro).
Worktree of the last session: the `coho` worktree of this repository, branch `KramerEd/the-invitation-spec`.

## What the next session does

1. A master agent hands each ticket to its own subagent and collects their pull requests as a stack.
2. After the tickets are built, the master runs an extra design review with the `impeccable` skill.

## State

- Spec, product record and ticket plan are written and pushed. They are NOT on `main` yet: pull request https://github.com/KramerEd/timeleft-test-task/pull/40 is open and waits for the owner.
- Seven tickets exist as GitHub issues #42 to #48, label `ready-for-agent`. No app code has changed.

## Read these, do not ask the owner again

| What | Where |
|---|---|
| Rules for commits, pull requests, stacks, AI history | `AGENTS.md` (sections Commits, Pull requests, Stacked pull requests, AI history) |
| The spec (decisions, test seams, out of scope) | `.scratch/the-invitation/spec.md` |
| Ticket plan (frozen files) | `.scratch/the-invitation/issues/01..07-*.md` |
| Tickets to tick | `gh issue list --label ready-for-agent` (#42 to #48) |
| Product facts the owner confirmed | `PRODUCT.md` |
| The sketch the owner chose | `.scratch/the-invitation/sketch-events-screen.html` (open at 390 x 844) |
| Terms | `GLOSSARY.md` |
| e2e rules | `.argent/README.md`, tests in `.argent/e2e/` |
| Baseline critique, 24 of 40 | `.impeccable/critique/2026-12-14T13-10-50Z__components-eventlist-tsx.md` in the worktree above (not committed) |
| Source of the launch intro to port (#48) | In the owner's repository `ace-autopark`: `mobile/src/components/launch-screen.tsx`, `login-welcome.tsx`, `atlas-pulse/`, and `docs/design/login-launch-transition.md` there |

## Ticket graph

```text
#42 tokens
├── #43 native tab bar ── #44 header, Summary row, Filters button ──┬── #45 day groups, row, seat marks ── #46 Event screen
│                                                                   └── #47 filter sheet
└── #48 ACE launch intro, splash, icon
#45 also waits for #37 (open, from the first spec: "Stop the list remount on every keystroke")
```

The stack is a tree, so `AGENTS.md` asks for an integration pull request at the top.

## Things the master agent must handle

- **Base branch.** The spec is not on `main`. Either the owner merges #40 first, or the stack starts on `KramerEd/the-invitation-spec` and the pull request of #42 says `Stacked on #40`. Ask the owner which, once.
- **#37 first.** It is not part of this spec but blocks #45. Give it to a subagent early.
- **Simulators are shared.** In the last session another process drove the booted iPhone 17 Pro simulator while it was in use. Give each subagent its own simulator or emulator, and skip a device that `list-devices` marks as claimed by another session.
- **Each worktree needs `npm ci`** before typecheck and Jest. A ticket that adds native code or changes `app.json` needs a new native build (`npx expo run:ios`, `npx expo run:android`); expect #43, #44, #47 and #48 to need one.
- **A guard hook ("Blast Radius") blocks some `rm` commands.** Do not retry a blocked command; leave temp files in the scratchpad.
- **AI history export** runs in every pull request (`node scripts/export-ai-history.mjs`). It exports all sessions it finds, not only the current one. Exit 0 is required.
- **Docs before code.** `AGENTS.md` forbids Expo APIs from memory. Nothing below was verified against SDK 58:
  - the native tabs API, and whether the separate button at the right of the iOS tab bar can run an action (open the filter sheet) instead of selecting a tab (#43, #44);
  - the native Liquid Glass API;
  - the platform serif in React Native on both platforms (#42);
  - the Expo Router form sheet with detents (#47);
  - a dark splash background (#48).
- **#48 risks**, found by reading the ACE source, not by running it: the source needs the React Compiler for stable callbacks (this app does not use it), it has no fallback when the canvas never gets ready, and it was verified on iOS and SDK 57 only.

## Small defects left behind

- `PRODUCT.md` still lists "the app name and icon" as undecided. Both are decided: the name stays `timeleft-test-task`, the icon is the original mark of the spec. Fix it in a `docs` commit.
- The chosen sketch still shows the Filters button beside the search field and no tab bar. The spec lists both points as superseded; the spec wins.

## Owner choices that are still soft

The owner has not objected, but did not state these in their own words. Do not reopen them unless a ticket forces it:

- The right-hand button of the tab bar is the Filters button; its icon is not fixed (the owner's reference showed a "+").
- The tab has a home icon and the label "Events".
- Android also gets a tab bar with one tab, plus the floating action button.
- The ACE intro replaces the ring intro, blocks touches for about 2.5 seconds, and plays only on a cold start at `/`.

## The Impeccable review after the build

- Platform is `adaptive` (native iOS and Android). The Impeccable detector does not apply to native code; the review is the design review alone, on simulator and emulator screenshots in both appearances and at a large text size.
- Run `impeccable critique` on the same target as the baseline (`components/EventList.tsx`) so the trend line compares with 24 of 40. Then `impeccable polish` for what it finds.
- No `DESIGN.md` exists and no direction contract was written, because the last session stopped at the spec. The build is a replacement visual world, so the Impeccable flow owes: a direction contract in the surface brief before the first UI ticket, the finish review by the shipped reviewer agent, and `DESIGN.md` by the shipped documenter at the end. Direction: "The Invitation", code-led, seed reference `seed:466b26449aa77ad8`.
- The owner's bar: a Timeleft reviewer who values engineering first. Restraint, native controls, the look close to Timeleft without its logo, fonts or assets.

## Suggested skills

- `workflow-authoring` then the Workflow tool, or the Agent tool: to fan out one subagent per ticket (the owner asked for this in their own words).
- `orchestration`: if the master coordinates worktrees and stacks by hand.
- `expo:expo-overview` first in every ticket agent, then as needed `expo:expo-router` (#43, #47), `expo:expo-ui` and `all-ios-skills:swiftui-liquid-glass` (#44), `expo:expo-design-system` (#42), `expo:expo-animation` (#48).
- `mattpocock-skills:tdd`: for the pure domain functions of #42 and #45.
- `argent-create-e2e` and `argent-ui-testing`: to edit and run the e2e tests and take evidence screenshots.
- `mattpocock-skills:pr`: for every pull request body.
- `mattpocock-skills:code-review`: per pull request, against the spec and `AGENTS.md`.
- `impeccable`: the direction contract before the UI tickets, then `critique` and `polish` after the build.

Skills not in the registered list of the last session but present in the plugin cache (`~/.claude/plugins/cache/claude-plugins-official/mattpocock-skills/1.3.1/skills/`): `to-spec`, `handoff`. Read the file if the Skill tool does not find them.
