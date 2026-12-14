# Session b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/subagents/agent-ade6ba4c8a0c99033

## user

Research task, read-only. Do not edit, commit or push anything. Repository: ~/orca/workspaces/timeleft-test-task/croaker (a git worktree; stay in it). `gh` is authenticated for the repo (github.com/KramerEd/timeleft-test-task).

Context: the owner built a React Native/Expo test task ("Timeleft event discovery") with AI agents on 2026-12-14. A coordinating session (ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.md, 12:47–15:54 local, UTC+2) started one subagent per GitHub issue, each in its own git worktree, with stacked pull requests #19–#32, an integration pull request #34, then fixes #39, #41, #49. I am writing an evidence-backed case study. Every claim must be traceable, and I must distinguish (a) a decision the HUMAN owner made, (b) a proposal the AGENT made, (c) a finding an agent made on its own (e.g. in code review or testing).

Read fully: ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.md. Grep the subagent transcripts in ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/ (there are .md and .jsonl files) when you need detail. Read the bodies of pull requests #19–#32, #34, #39, #41, #49 (`gh pr view N --json body,title,commits`) and issues #10, #28, #33, #35, #36, #37, #38, #50.

For each milestone below report these fields: PROBLEM; WHAT THE AGENT FIRST BUILT OR PROPOSED; HUMAN DECISION OR INTERVENTION (only if a transcript line supports it — otherwise write "none recorded" and say who found it); REASONING; RESULTING CHANGE (commit hash, PR number); HOW IT WAS VERIFIED (exact tests/numbers); EVIDENCE (1–2 SHORT verbatim quotes with file path and line number from `grep -n` on the .md transcript; plus screenshot file names under .scratch/event-discovery/evidence/); local time (transcript timestamps are UTC, add 2 hours).

Milestones:
A. How the work was split: one subagent per issue, isolated worktrees, the dependency tree between issues/PRs (which PR was based on which), how many ran in parallel at once, and how the coordinator handled dependencies. Quote the human's instructions.
B. #28 — fill bar on past and cancelled Events was misleading. Who noticed it (human looking at a screenshot? a review agent?), how it became issue #28, the spec commit before the code (17ba634), fix 6103fa5 / PR #31.
C. Issue #10 / PR #30 — deep link `timeleft://event/<id>`: cold-start navigation and Back behaviour. What went wrong first, how it was found, how it was fixed (e.g. `unstable_settings`, initial route), how verified (qa-event-deeplink 4/4?). Also the extra `fix:` commit cd15cb8 for #8.
D. #33 / PR #34 — integration of independently developed branches: conflicts, the "merged clean but wrong" test, the five stale Argent tests, what the integration agent found and filed (#35, #36, #37, #38). Who decided to integrate through one branch/PR (human quote), and the note that a subagent declined to edit AGENTS.md on an agent message.
E. #35 / PR #41 — pull-to-refresh and the refresh error in the empty state.
F. #36 / PR #49 — every empty list gets a way out (Clear search / Clear filters / Show all).
G. #37 / PR #39 — list remount on every keystroke: who said "measure first" (find the human quote), the profiling method, the cause (the list `key`; FlashList `maintainVisibleContentPosition`), numbers.
H. #38 and #50 — contradictory Status vs Event time (evt_493): the options the agent offered and the owner's direction (quote it).
I. Any other moment where the human challenged, corrected, or redirected an agent during the build, or where a review subagent rejected/flagged another agent's work (code review findings that led to changes). Quote them.
J. Any case where an agent reported something as NOT verified or where a verification failed first and was then fixed.

Also produce a table "user story → issue → PR → commit → how verified (Jest tests? Argent test name, passes per platform)" for the ten user stories (browse, filter and sort, search, availability, open event, event time, share, open shared event, refresh, summary) using the PR bodies. State explicitly per story whether the PR body records device verification on iOS, Android, or both.

Privacy: no email addresses, no home paths, nothing marked [redacted]. Keep quotes under 200 characters.

Output: a structured Markdown report by milestone, under 2,200 words. Facts and line-numbered quotes only. Where evidence does not support an attribution, write "not supported".

## assistant

- `Bash` {"command":"wc -l -c ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.md && ls ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/ | head -80 && ls .scrat

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.md","allow_large":true}

- `Bash` {"command":"for n in 19 20 21 22 23 24 25 26 27 29 30 31 32 34 39 41 49; do echo \"=== PR $n\"; gh pr view $n --json title,baseRefName,headRefName,state,created

- `Bash` {"command":"S=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && mkdir -p $

- `Bash` {"command":"python3 - <<'EOF'\nimport json\nf='ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.jsonl'\nfor l in open(f):\n    try: d=json.loads(l)\n    except: 

- `Bash` {"command":"cd /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && cat issue

- `Bash` {"command":"cd /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && for n in 

- `Bash` {"command":"cd /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && cut -c1-6

- `Bash` {"command":"cd ~/orca/workspaces/timeleft-test-task/croaker/ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents && for f in *.md; do echo \"$f | $(sed -n 

- `Bash` {"command":"cd ~/orca/workspaces/timeleft-test-task/croaker/ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents && g(){ grep -n -i -E \"$2\" agent-$1.md |

- `Bash` {"command":"cd ~/orca/workspaces/timeleft-test-task/croaker/ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents && gg() { grep -n -i -E \"$2\" agent-$1.md

- `Bash` {"command":"cd ~/orca/workspaces/timeleft-test-task/croaker/ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents && grep -n -E \"evt_493|every keystroke|ea

# Case-study evidence: session `ebcc5382`, 2026-12-14

`M:` = `ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d.md`. `S/<id>:` = `ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-<id>.md`. Times are local (UTC+2), taken from the `.jsonl` timestamps. Screenshots are under `.scratch/event-discovery/evidence/`.

## A. How the work was split

- **Problem:** twelve issues with blocker edges and two shared devices.
- **Agent proposed (12:47):** one subagent, branch, commit and pull request per issue, stacked on the blocker's branch. M:55 "Each issue gets its own subagent, its own branch, one commit and one pull request."
- **Human decision:**
  - M:9 (12:47) "remember for each work of subagents we need to create a PR, master"
  - M:71 (12:51) "we need to spawn an agent for every task we have"
  - M:93 "ok, go on"
- **Agent decided alone:** to go through all 12 issues without asking about the time budget. M:60 "What I decided without you".
- **Dependency handling:** the coordinator spawned an agent only when its blocker's branch was pushed. M:79 "So I spawn each agent the moment its blocker's branch is pushed". With two blockers, the agent branched from one and merged the other in (#25, #29).
- **Tree** (bases confirmed with `gh pr view`; the same tree is in the PR #34 body):
  - #19 → `main`; #20 → #19.
  - #21, #22, #23, #24 → #20.
  - #25 → #23, merges #22 (`7746b7e`).
  - #26 → #24; #29 → #24, merges #23 (`369a8fa`).
  - #27, #30, #31 → #25; #32 → #30.
  - #34 → `main`; #39 and #41 → #34, later `main`; #49 → #41, later `main`.
- **Parallelism:** at most four at once. #3, #4, #5, #11 started 13:15. Later M:738 "Running now: #6, #7, #9 and #10."
- **Device lock:** the device phase was serial behind a lock, and the first lock failed. The #11 subagent found it, not the human. M:323 "In the agent shells `mkdir` is an alias for `mkdir -p`, so `until mkdir "$LOCK"` always succeeds." The coordinator replaced it with `/bin/mkdir` (M:383) and told three agents to repeat their runs (13:29).
- **Limit:** M:874 "I did not open the pull requests or run any test myself; every result above is the agents' own report."

## B. #28 — fill bar on past and cancelled Events

- **Problem:** the bar sat above "Past" with no number.
- **Agent first built:** the #4 subagent kept the bar. M:498 "A past or cancelled Event with known seat numbers keeps its bar." The coordinator flagged it as a decision to check (M:536).
- **Human intervention (14:18):** the owner noticed it on a screenshot. M:964 "[Image #1] what's the bar on each card we have?"
- **Agent proposal:** two options, hide the bar or show numbers. M:993 "I recommend option 1: a past Event has no seats to book, so the bar answers no question."
- **Human decision (14:20):** the owner ran `/mattpocock-skills:to-tickets` with M:1001 "hide the bar on past and cancelled Events".
- **Agent additions, not human:**
  - It extended the rule to the Event screen (M:1022).
  - It put the spec change first (M:1023).
  - It skipped the skill's approval step (M:1032).
- **Change:** issue #28 (created 14:20), PR #31. `17ba634` docs(spec) at 14:21, then `6103fa5` fix at 14:30. New pure rule `showsFillBar`.
- **Verified:**
  - Jest: 28 tests.
  - `qa-events-availability` (6 steps) and `qa-event-detail` (17 steps): 2/2 on iOS and on Android.
  - Negative check: M:1238 "With the rule switched off, both tests failed on iOS at the new hidden step".
- **Not verified:** a cancelled Event on a device; an upcoming Event keeping its bar (Jest only, later checked in #34); VoiceOver.
- **Screenshots:** `issue-4-ios.png` (before), `issue-28-ios.png`, `issue-28-android.png`.

## C. Issue #10 / PR #30 — deep link

- **Problem:** `timeleft://event/<id>` on a cold start.
- **What was there first:** the #8 route already opened the Event from a link. The #8 agent left Back open. M:678 "Back after a cold start from a link is not handled."
- **Human intervention:** none recorded. The #10 subagent found the fault by checking the #8 branch before changing code, as its brief asked (S/abc6018f2eeef0ba3:14).
- **Finding:** M:1138 "Back after a cold start: broken. iOS showed no Back button; Android Back left the app."
- **Fix:** M:1142 "`export const unstable_settings = { anchor: '(tabs)' }`. A cold start from a link now builds the stack Events, then Event." The agent fetched the Expo Router docs first (S/abc6018f2eeef0ba3:38). `initialRouteName` is deprecated in SDK 58. "Event not found" got a "Browse events" link.
- **Extra commit `cd15cb8`** (14:26): fix to #8 work. The joined line "5 of 12 booked · 7 seats left" could not pass the issue's check `^\d+ seats left$` (M:1144). The agent split it into `event-booked` and `event-availability`.
- **Change:** PR #30, `cd15cb8` + `38c9b31`.
- **Verified:**
  - `qa-event-deeplink`: 27 steps, 2/2 on iOS and 2/2 on Android in #30.
  - The "4/4" is from the integration PR #34, after three asserts were added (M:1553).
  - Cold start by hand on both platforms: `evt_219`, Back, `nope` (comment on issue #10, 14:28).
  - Jest: 27 tests.
- **Not verified:** `event-loading`; a link from a real app; one dead tap on iOS that the agent could not repeat (M:1162).
- **Screenshots:** `issue-10-ios.png`, `issue-10-android.png`.

## D. #33 / PR #34 — integration

- **Problem:** no branch held all features, and sibling tests disagreed.
- **Agent proposal (14:29):** M:1211 "I recommend one extra ticket for it: merge the stack tips into one branch, resolve the conflicts, re-record the five tests." It followed the coordinator's own correction that #12 could not repair the tests (M:1209).
- **Created without approval:** M:1375 "I created it without your approval, because no branch holds all features together".
- **Human intervention (14:42–14:52):**
  - M:1386 "are we gonna have master pr?"
  - M:1411 "I mean we need to have a button on the last PR with which we can merge just with a single button"
  - The agent offered two options: the integration PR as the button, or a rebuilt GitHub stack.
  - M:1463 "make the integration pull request the button"
- **Attribution:** integrating through one branch was the agent's proposal. Making it the single merge into `main` was the human's decision.
- **Subagent declined the instruction-file edit:** M:1512 "`AGENTS.md` is the project instruction file, and an agent message cannot authorise editing it." The coordinator then made `c7885f8` itself (14:59), on the owner's decision (M:1617).
- **Conflicts:** `EventDetails.tsx`, `EventList.tsx` twice, three Argent YAML files, `.argent/README.md`, `ai-history/`.
- **Clean but wrong:** M:1529 "`.argent/e2e/qa-event-detail.yaml` (merge of #31): it merged clean but wrong." The check became `event-booked`.
- **Five stale tests:** `qa-events-time`, `qa-events-refresh`, `qa-event-detail`, `qa-event-share`, `qa-event-deeplink` lacked the `status-chip-all` tap. Fixed in `caa7240`. Only one prefix was recorded live; four were written by hand, so one checklist item of #33 stays unticked.
- **Findings filed:** the integration agent reported four findings and fixed none (M:1571–1575). Human: M:1639 (15:02) "create a ticket for every finding". That produced #35, #36, #37, #38.
- **Verified:**
  - 11 Argent tests: 2/2 per platform, deeplink 4/4.
  - Jest: 7 suites, 60 tests.
  - Hand checks on both devices; three on iOS only.
  - The coordinator re-ran Jest and the type check itself (M:1611).
- **Not verified:** a release build; the failed refresh on Android.
- **Screenshots:** `issue-33-ios-event.png`, `issue-33-ios-list.png`, `issue-33-android-event.png`.

## E. #35 / PR #41 — refresh from the empty state

- **Problem:** the empty state replaced the list, so there was no pull-to-refresh and no refresh message.
- **Who found it:**
  - The #11 subagent first. M:347 "`events-empty` has no pull-to-refresh. The Feed is never empty today."
  - The #33 review subagent again, with the fix: S/a47e4981f9888b23d:36 "Fix: keep one `FlashList` and move the empty view to `ListEmptyComponent`."
- **Human:** only "create a ticket for every finding" (M:1639).
- **Change:** `d198684`, PR #41. The empty state became `ListEmptyComponent`.
- **Verified:**
  - `qa-events-empty-refresh`: 10 steps, 2/2 per platform.
  - Jest: 60 tests.
  - Failed refresh by hand on both platforms, with `fetch` replaced from the debugger.
- **Agent's own caveat:** M:1818 "`qa-events-empty-refresh` cannot fail on a failed refresh."
- **Screenshots:** `issue-35-ios-refresh-failed.png`, `issue-35-android-refresh-failed.png`.

## F. #36 / PR #49 — every empty list gets a way out

- **Problem:** an empty search result or the Status "Live" was a dead end.
- **Agent proposal:** the three actions and their names. M:1663 "The action names are my proposal; change them in the issue if you want other words."
- **Human:** no recorded reply on the names. The owner merged with M:2084 "merge #49".
- **Agent deviations (S/a1574a886995115cc:195–196):**
  - A fourth rule input, `narrowedCount`. The spec review subagent flagged it as a spec decision.
  - The empty state moved to the top, because the iOS keyboard covered "Clear search".
- **Change:** `9e6d3a3`, PR #49, merge `bdd21cb`.
- **Verified:**
  - Jest: 68 tests, 8 new and written first.
  - `qa-events-empty-actions`: 20 steps, 2/2 per platform.
  - Twelve older tests: once per platform.
- **Not verified:** "Clear filters" on the empty state and two actions at once have no Argent test.
- **Screenshots:** `issue-36-ios-clear-search.png`, `issue-36-android-show-all.png`.

## G. #37 / PR #39 — list remount per keystroke

- **Origin:**
  - The #5 agent added `key={selected}` after a live recording failed (M:587).
  - The #7 agent added the query to the key (M:759).
  - The #7 spec review subagent already flagged it: S/ac725f704bd92b90b:36 "the remount throws away cell recycling while the user types."
- **"Measure first":** a human quote is **not supported**. The coordinator said it:
  - M:1633 "3 needs a measurement first."
  - M:1664 "#37 measures first."
  - M:870 "Nobody measured the cost."
- **Method:** Argent React profiler, development build, Status "All" (1199 Events), typing `paris`, one run per cell.
- **Cause:** the list `key`. Removing it exposed the FlashList default that holds the visible card. Fixed with `maintainVisibleContentPosition={{ disabled: true }}` and `scrollToTop()` through a ref.
- **Review support:** the spec reviewer confirmed from the source that nothing undoes the scroll (S/af8701524091756b1:49). The agent did not try the scroll without the prop on a device (M:1694).
- **Numbers:**

| | Commits | Render | Mounts |
|---|---|---|---|
| iOS before → after | 40 → 10 | 233 → 149 ms | 1225 → 5 |
| Android before → after | 40 → 10 | 321 → 194 ms | 1230 → 5 |

- **Agent's caveat:** M:1708 "The typing was never visibly slow. The gain is the removed mounts: about 245 per key before, none after."
- **Change:** `d3249ed` (15:16), PR #39.
- **Verified:** 11 Argent tests 2/2 per platform; Jest 60; top-of-list by hand on both; a keystroke after a scroll on iOS only.
- **Screenshot:** `issue-37-ios.png`.

## H. #38 and #50 — Status against Event time (`evt_493`)

- **Finding:** from the integration subagent. M:1575 "`evt_493` reads "Sat 22 Apr 2028 … Past"." No review transcript mentions it.
- **Agent options in #38:** trust the Feed; trust the Event time; keep "Past" and report the conflict. The coordinator labelled it `ready-for-human`.
- **Owner's direction (15:51):**
  - M:2115 "such data should be marked as a question to product"
  - M:2116 "in our exercise I'd put it in separate screen where normal user can't access it so we can see products with conflicts"
  - M:2118 "create a ticket which we gonna gril, with next session"
- **Result:** issue #50 with thirteen grill questions, plus a comment on #38. No code and no verification. The conflicts in the Feed were not counted (M:2149).

## I. Other challenges and review findings

**Human:**
- M:41 "text in english" (12:48) changed the reply language.
- M:824 "what's the status?" (14:10) came after a session restart stopped three agents; the coordinator resumed them.
- M:1995 "close them all" — the coordinator closed only twelve PRs and refused to guess about the four with unmerged work (M:2014).

**Review subagents that led to changes:**
- **#2:** M:238 "The code review found `evt_60` and `evt_280` with `zone.name: \"\"`." `normalise` got a Jest case.
- **#5:** M:588 "The code review asked for the filter rule in the domain, per the spec." This produced `withStatus`.
- **#7:** two findings fixed. The one-letter rule was checked on 16,129 word pairs (PR #26).
- **#8:** findings applied and the proof runs repeated (M:687).
- **#36:** two stale comments and one parameter name fixed.

**Coordinator flags:**
- Two product changes were made for tests: `persistentScrollbar` and no iOS Back label (M:868).
- Four agents skipped the review skill (#1, #4, #6, #28).

## J. Reported as not verified, or failed first

- **Lock:** runs before the new lock were treated as unproven (M:442).
- **#5:** the first recording of `qa-app-launch` failed without the key (PR #24).
- **#6:** an idle wait gave a warning in 1 of 3 iOS runs; the agent replaced the wait (PR #29).
- **#7:** the regex changed after the device runs; only Jest ran again (M:771).
- **#35:** `qa-events-search` failed on iOS because of a Russian simulator keyboard, then passed twice (M:1817).
- **#11:** the test "would also pass with no refresh handler" (M:345).
- **#12:** no saved test proves the intro plays.
- **#39:** commit type `perf` is not in the allowed list (M:1720).
- **Coordinator's own error:** it pushed a stray branch and deleted it (M:1867).
- **Final merges:** only iOS was re-run for #41 and #49. No test ran on `main` after `bdd21cb` (M:2100).
- **Never done:** a release build or a screen reader check (M:1991).

## User story table

Every row was re-run in PR #34: 2/2 per platform (deeplink 4/4), Jest 60. Every PR body records device verification on both iOS and Android.

| Story | Issue | PR | Commit | Jest in PR | Argent test, passes iOS / Android |
|---|---|---|---|---|---|
| Browse | #2 | #20 | `7eecaf1` | 13 | `qa-events-browse` 2 / 2 |
| Filter and sort | #6 | #29 | `53db903` | 34 | `qa-events-filter-sort` 3 / 2 |
| Search | #7 | #26 | `ec8925e` | 30 | `qa-events-search` 2 / 2 |
| Availability | #4, #28 | #23, #31 | `c60b646`, `6103fa5` | 19, 28 | `qa-events-availability` 2 / 2 |
| Open Event | #8 | #25 | `53618a4` | 27 | `qa-event-detail` 2 / 2 |
| Event time | #3 | #22 | `2ecd380` | 20 | `qa-events-time` 2 / 2 |
| Share | #9 | #27 | `d13feef` | 30 | `qa-event-share` 3 / 3 |
| Open shared Event | #10 | #30 | `38c9b31`, `cd15cb8` | 27 | `qa-event-deeplink` 2 / 2 |
| Refresh | #11, #35 | #21, #41 | `afe9ad4`, `d198684` | 13, 60 | `qa-events-refresh` 2 / 2; `qa-events-empty-refresh` 2 / 2 |
| Summary | #5 | #24 | `3ff6d8d` | 16 | `qa-events-summary` 2 / 2 |

Per-story limits recorded in the PR bodies:
- **Filter and sort:** "Clear filters" and "Full" were checked by hand on one platform each.
- **Availability:** the negative check ran on iOS only.
- **Event time:** the Argent services were warm.
- **Share:** the negative check failed on both platforms, as intended.
- **Open shared Event:** the cold start was checked by hand on both platforms.
- **Refresh:** the failed refresh was forced by hand on both; the failed first load on iOS only. #11 and #41 added no Jest test.

Not checked: I did not open the screenshot files, only confirmed their names in the folder. Line numbers for `S/` quotes come from targeted greps, not full reads of the 43 subagent transcripts. Time ranges in the brief (12:47–15:54) match the `.jsonl`; the `.md` itself carries no timestamps.
