# Session b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/subagents/agent-ac40de07d1f7f9717

## user

Research task, read-only. Do not edit, commit or push anything, and do not start a simulator or Metro. Repository: ~/orca/workspaces/timeleft-test-task/croaker (a git worktree; stay in it). `gh` is authenticated (github.com/KramerEd/timeleft-test-task).

Context: a React Native/Expo test task built with AI agents on 2026-12-14. I am writing an evidence-backed case study page for a senior mobile engineer. I need measurable, verifiable facts about the FINAL state on `origin/main` and about the evidence screenshots. Do not estimate; run the commands and report what they print.

1. Tests on origin/main (check out nothing; the current branch equals origin/main plus one untracked file timeline.html — verify with `git status` and `git diff origin/main --stat`). Run and report exact results: `npm test` (suites, tests), `npx tsc --noEmit`, `npx expo lint`, `node --test scripts/*.test.mjs`. If dependencies are missing (no node_modules), say so and do not install; then count tests statically instead (`grep -c` of `it(`/`test(` per file) and say the count is static.
2. Jest test count over time: for each of these commits report the number of Jest tests recorded in the matching PR body (gh pr view N --json body): PRs 19,20,21,22,23,24,25,26,27,29,30,31,32,34,39,41,49,51. Give a table PR → "Jest: N passed" as written (or "not stated").
3. Argent e2e: list the files in .argent/e2e/ on origin/main (count them), what each one covers (one line, from the file), and summarise the rules in .argent/README.md that matter to a reviewer (two passes per platform, gating on ids, etc.) with line numbers.
4. Screenshots: for every file in .scratch/event-discovery/evidence/ give: file name, pixel size (`sips -g pixelWidth -g pixelHeight`), what it shows (LOOK at each image with the Read tool), platform, and whether it is an empty state, an error state, or a normal state. Flag every screenshot that was captured with modified or mocked data — search the PR bodies and issue text for statements such as "a fetch replaced from the debugger edited the Feed" and name the exact files concerned and the exact sentence with its source (PR number). Recommend the best 1 iOS and 1 Android screenshot to represent the FINISHED app's Events list (normal state, most features visible: search field, Summary chips, cards with time and availability), and the best one for the Event screen. Note: is there any screenshot taken AFTER the last fix (#49, 15:45)? If the best list screenshot predates later fixes, say exactly which later changes it does not show.
5. Other evidence-backed before/after improvements that a technical reviewer would value, each with its source (PR body / issue / commit) and exact numbers or exact observed behaviour. Candidates: issue #28 (fill bar), #35, #36, the "28 upcoming Events whose time has passed" correction, the duplicate id evt_219, the search (accent/typo tolerance), TZ handling in tests (`TZ=Australia/Melbourne jest`), accessibility (screen reader label read once, Reduce Motion skips intro). Only report what the repository states; quote the sentence and give file:line or PR number.
6. The README on origin/main: quote the sections "What I tested", "What I would do next"/"improve with more time", and "Questions or ambiguities" headings and their bullet lists briefly (headings + one line each), with line numbers, so I can link to them. Also report whether README already links to ai-history/ and timeline.html.
7. Feed facts stated in the spec (.scratch/event-discovery/spec.md): record count, counts by status, anomalies, with line numbers.

Output: a structured Markdown report with tables, under 1,800 words. Exact numbers, file names and sources only.

## assistant

- `Bash` {"command":"git fetch origin -q 2>&1 | tail -2; git status --short; echo ---; git diff origin/main --stat; git rev-parse HEAD origin/main; ls node_modules 2>/de

- `Bash` {"command":"node --test scripts/*.test.mjs 2>&1 | tail -12; echo ---STATIC; git ls-files | grep -E '\\.test\\.(ts|tsx|js|mjs)$' | while read f; do echo \"$(grep

- `Bash` {"command":"cat -n .argent/README.md; cat -n .scratch/event-discovery/spec.md | sed -n 1,128p","description":"Print Argent README and spec with line numbers"}

- `Bash` {"command":"cat -n README.md; cd .scratch/event-discovery/evidence && sips -g pixelWidth -g pixelHeight *.png | paste - - - | awk '{n=split($1,a,\"/\"); print a

- `Bash` {"command":"S=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && mkdir -p $

- `Bash` {"command":"S=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && sed -n 20,

- `Bash` {"command":"S=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-croaker/b7972b8a-9c08-45ec-83ac-78bf1ffdf10b/scratchpad && echo \"#39

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-1-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-1-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-2-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-2-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-3-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-3-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-4-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-4-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-5-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-5-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-6-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-6-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-7-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-7-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-8-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-8-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-9-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-9-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-10-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-10-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-11-ios-refreshing.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-11-ios-refresh-failed.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-11-android-refreshing.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-12-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-12-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-28-ios.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-28-android.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-33-ios-list.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-33-ios-event.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-33-android-event.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-35-ios-refresh-failed.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-35-android-refresh-failed.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-36-ios-clear-search.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-36-android-show-all.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/croaker/.scratch/event-discovery/evidence/issue-37-ios.png"}

# Evidence report: final state on `origin/main` (7f4ed89)

`HEAD` equals `origin/main` (same SHA). `git diff origin/main --stat` is empty; `git status` shows only `?? timeline.html`.

## 1. Tests

Jest, tsc and lint could not run: the worktree has no `node_modules`, and I did not install.

| Check | Result |
|---|---|
| `node --test scripts/*.test.mjs` | Ran: tests 3, pass 3, fail 0 |
| `npm test` (`TZ=Australia/Melbourne jest`) | Not run. Static count: 8 files, 68 tests |
| `npx tsc --noEmit` | Not run |
| `npx expo lint` | Not run |

The static count is 59 plain `it(`/`test(` calls plus one `test.each` with 9 rows in `domain/search.test.ts:27`. Per file: `app.test.ts` 1, `emptyState` 8, `eventTime` 7, `events` 20, `filters` 12, `search` 14, `shareMessage` 3, `summary` 3. It matches "8 suites, 68 tests passed" in PR #49, PR #51 and `README.md:106`.

## 2. Jest count per PR body

PR #20–#32 were closed, not merged; their commits reached `main` through #34. The counts are per branch, so they do not rise in order.

| PR | Issue | As written |
|---|---|---|
| 19 | #1 | "1 suite, 1 test passed" |
| 20 | #2 | "2 suites, 13 tests passed" |
| 21 | #11 | "2 suites, 13 tests passed" |
| 22 | #3 | "3 suites, 20 tests passed" |
| 23 | #4 | "2 suites, 19 tests passed" |
| 24 | #5 | "3 suites, 16 tests passed" |
| 25 | #8 | "3 suites, 27 tests passed" |
| 26 | #7 | "4 suites, 30 tests passed" |
| 27 | #9 | "4 suites, 30 tests passed" |
| 29 | #6 | "4 suites, 34 tests passed" |
| 30 | #10 | "3 suites, 27 tests passed" |
| 31 | #28 | "3 suites, 28 tests passed" |
| 32 | #12 | "3 suites, 27 tests passed" |
| 34 | #33 | "7 suites, 60 tests passed" |
| 39 | #37 | "Jest: 60 passed" |
| 41 | #35 | "7 suites, 60 tests passed" |
| 49 | #36 | "8 suites, 68 tests passed" |
| 51 | #13 | "8 suites, 68 tests passed" |

## 3. Argent e2e: 13 files in `.argent/e2e/`

| File | Covers |
|---|---|
| `qa-app-launch` | Launch, Events screen shows, `intro` hidden, `evt_777` under "All" |
| `qa-events-browse` | Scroll to `evt_538` (row 31 of the Feed) |
| `qa-events-time` | `evt_777` date equals "Wed 1 Jan 2025, 07:00" |
| `qa-events-availability` | `evt_777` label equals "Past", its bar is absent |
| `qa-events-summary` | Chip "Upcoming" removes past `evt_777` |
| `qa-events-filter-sort` | Filter sheet and sort orders |
| `qa-events-search` | "zurick" finds `evt_536`, the Paris Event leaves |
| `qa-events-refresh` | Pull keeps the list, no `events-error` |
| `qa-events-empty-refresh` | "Live" (0 Events): pull keeps `events-empty`, no refresh error |
| `qa-events-empty-actions` | "qqqq" then "Clear search"; "Live" then "Show all" |
| `qa-event-detail` | Tap `evt_777`, "Paris" in `event-location`, Back |
| `qa-event-share` | Share sheet shows `timeleft://event/evt_777` |
| `qa-event-deeplink` | Opens `evt_786`, `evt_504`, unknown id |

Rules in `.argent/README.md` that matter to a reviewer:

| Line | Rule |
|---|---|
| 59 | "Run the test twice on iOS and twice on Android… All four runs must pass with no warning." |
| 48 | Tests read the live Feed and "gate on event ids from that feed, never on counts" |
| 129, 139 | Stated exception: two tests gate on "Live" having 0 Events |
| 36–37 | Record live, select by `id`, never coordinates |
| 42 | One acceptance criterion maps to one `await:` or `assert:`; an `echo:` or screenshot is not a verdict |
| 44 | For "X disappears": check `visible`, act, then check `hidden` |
| 46 | "Never weaken a check to get a pass." |
| 28 | The app shows no clock-dependent values |
| 105–109 | Refresh test does not prove a request went out; no test covers a failed refresh |
| 87 | A wrong id fails the run on both platforms |

## 4. Screenshots: 35 files in `.scratch/event-discovery/evidence/`

| File | Size | Platform | State | Shows |
|---|---|---|---|---|
| issue-1-ios | 302x656 | iOS | normal | Empty scaffold, tab "Events" |
| issue-1-android | 270x600 | Android | normal | Same |
| issue-2-ios | 603x1311 | iOS | normal | Cards: type and location only |
| issue-2-android | 540x1200 | Android | normal | Same |
| issue-3-ios | 1206x2622 | iOS | normal | Cards with Event time; one "Location TBA" |
| issue-3-android | 1080x2400 | Android | normal | Cards with Event time |
| issue-4-ios | 302x656 | iOS | normal | Fill bar above "Past" (the "before" of #28) |
| issue-4-android | 270x600 | Android | normal | Same |
| issue-5-ios | 603x1311 | iOS | normal | Summary chips 1199/606/0/589/4; no time, no bar |
| issue-5-android | 540x1200 | Android | normal | Same |
| issue-6-ios | 603x1311 | iOS | normal | Filter sheet, Dinner, "Filters (1)", past cards with bar |
| issue-6-android | 432x960 | Android | normal | Filter sheet, Dinner + Bangkok, "35 seats left", "7 seats left" |
| issue-7-ios | 603x1311 | iOS | normal | Search "zurick", chips 36/16/0/20/0, keyboard |
| issue-7-android | 432x960 | Android | normal | Same; a floating keyboard toolbar covers cards |
| issue-8-ios | 302x656 | iOS | normal | Event screen `evt_777`, "6 of 10 booked", bar |
| issue-8-android | 270x600 | Android | normal | Same |
| issue-9-ios | 302x656 | iOS | normal | Share sheet; system labels in Russian |
| issue-9-android | 270x600 | Android | normal | Share sheet with `timeleft://event/evt_777` |
| issue-10-ios | 302x656 | iOS | error | "Event not found", "Browse events" |
| issue-10-android | 270x600 | Android | normal | Event screen `evt_786`, "5 of 12 booked", "7 seats left", no Share |
| issue-11-ios-refreshing | 302x656 | iOS | normal | Pull-to-refresh spinner |
| issue-11-ios-refresh-failed | 302x656 | iOS | error, forced | "Could not refresh. This list may be out of date." |
| issue-11-android-refreshing | 540x1200 | Android | normal | Refresh indicator |
| issue-12-ios | 402x874 | iOS | normal | Intro circle mid-animation, Argent watermark |
| issue-12-android | 402x893 | Android | normal | Intro circle, Argent watermark |
| issue-28-ios | 302x656 | iOS | normal | Past cards with time, no bar |
| issue-28-android | 270x600 | Android | normal | Same |
| issue-33-ios-list | 302x656 | iOS | error, forced | Search "paris", chips 145/62/0/83/0, "Filters (1)", refresh error |
| issue-33-ios-event | 302x656 | iOS | normal, edited data | `evt_1000`, "9 of 12 booked", "3 seats left", Share |
| issue-33-android-event | 270x600 | Android | normal, edited data | Same |
| issue-35-ios-refresh-failed | 603x1311 | iOS | empty + error, forced | "Live 0", refresh error, "No Events." centred |
| issue-35-android-refresh-failed | 270x600 | Android | empty + error, forced | Same |
| issue-36-ios-clear-search | 1206x2622 | iOS | empty | `No Events match "qqqq".`, "Clear search" |
| issue-36-android-show-all | 1080x2400 | Android | empty | "No live Events.", "SHOW ALL" |
| issue-37-ios | 302x656 | iOS | normal | Search "paris", chips 462/232/0/227/3, Filters, past cards with time, keyboard |

### Modified or forced data

| Files | Sentence | Source |
|---|---|---|
| issue-33-ios-event, issue-33-android-event | "The Event screenshots show `evt_1000` with "9 of 12 booked". The Feed says 6: a `fetch` replaced from the debugger edited the Feed, to prove that the Event screen shows refreshed data." | PR #34 |
| issue-33-ios-list | Captioned "iOS: failed refresh with search, Status, filter"; "a `fetch` that throws shows `events-refresh-error` under the Summary row and keeps the list." | PR #34 |
| issue-11-ios-refresh-failed | Captioned "iOS, refresh failed (forced)"; "Failed refresh, forced by hand with a fetch that throws" | PR #21 |
| issue-35-ios-refresh-failed, issue-35-android-refresh-failed | "replace `fetch` from the debugger (`debugger-evaluate`) with one that rejects, pull the empty state." | PR #41 |

The first card of issue-33-ios-list reads "Sat 22 Apr 2028, 20:00 / Past". That is the Feed anomaly `evt_493` (open issue #38), not an edit.

### Recommendations

No screenshot shows the finished Events list in its normal state. None has the search field, chips, time and "N seats left" with a fill bar on one screen.

- **iOS list:** issue-37-ios.png (15:14). It has search, chips, Filters and cards with time. Its limits: the keyboard covers half the screen, all cards are past (no bar, no seats), and it is 302x656.
- **Android list:** issue-6-android.png. It is the only screenshot with "N seats left" and a fill bar on upcoming cards. Its limits: the filter sheet covers the lower half, and it has no search field or Event time (branch of #6, before #34).
- **Event screen:** issue-33-ios-event.png or issue-33-android-event.png shows the finished layout, but the Booked value is edited (9, Feed says 6). The unedited option is issue-10-android.png, which has no Share button.
- **After the last fix:** no screenshot exists after #49 merged (13:45Z, 15:45 local). The latest is issue-36-ios-clear-search.png (clock 15:34, commit 9e6d3a3 at 15:35).
- **What issue-37-ios does not show:** #35 (refresh from the empty state) and #36 (empty-state text and actions, placed at the top). The populated list did not change after it.
- A fresh capture of "Upcoming" on both platforms would fill the gap.

## 5. Before/after improvements with sources

| Topic | Stated fact | Source |
|---|---|---|
| #37 list remount | iOS: commits 40 → 10, render 233 → 149 ms, mounts 1225 → 5, `FlashList` mounts 5 → 0. Android: 40 → 10, 321 → 194 ms, 1230 → 5, 5 → 0. | PR #39 |
| #37 caveat | "One run per cell. The numbers are from a development build, so read the ratio and not the milliseconds." | PR #39 |
| #28 fill bar | Before: "the bar sits above "Past" with no number… the reader says "Past" twice on one card." After: "With the rule switched off, both tests failed on iOS at the new step." | PR #31 |
| #28 limit | "Not checked on a device: … VoiceOver or TalkBack reading a card aloud." | PR #31 |
| #35 | Before: "A pull does nothing, and a failed refresh shows no message." After: error shows "After about 7 seconds (three retries)". | PR #41 |
| #36 | Before: ""No Events." with no action for a search with no result and for Status "Live"." After: 8 new Jest tests "written first and seen red"; e2e 20 steps. | PR #49 |
| #36 layout | "on iOS the keyboard covered a centred "Clear search"." | PR #49; `.argent/README.md:138` |
| 28 stale upcoming | "The Feed has 28 such records, and without the correction they are the first cards a user sees." | `spec.md:61`; `README.md:86` |
| Duplicate `evt_219` | "`evt_219` is in the Feed twice. The app keeps the first record." Cold start with the link shows "the first record (Drink, Rive Droite, Paris) on both platforms". | `README.md:92`; PR #30 |
| Search | "Both show `zurick` under "All": 36 Zürich Events… (16 upcoming, 20 past)." Jest covers `ZURICH`, `zurick`, `Sao Paulo`, `malasana`, `presqu ile`, `krakow`, `qqqq`, `rum`. | PR #26; `domain/search.test.ts:27-36` |
| TZ | "`npm test` now runs `TZ=Australia/Melbourne jest`"; "A bare `npx jest` on a machine in UTC fails the guard test. The inline `TZ=` form does not work in Windows `cmd`." | PR #22; `package.json` |
| Accessibility | "The screen reader tree marks the selected chip on both platforms: `"Upcoming, 606 Events" [selected]`." | PR #24 |
| Reduce Motion | "Reduce Motion on (Argent `system-settings`), restart: no intro on both platforms." Intro: "about 27 frames at 30 fps on iOS". Checked by hand, no saved test. | PR #32 |
| e2e integration | 11 tests, each 2/2 per platform (`qa-event-deeplink` 4/4), "exit 0 and no warning in every run", iPhone 17 Pro (iOS 26.5) and Pixel_8_API_36. | PR #34 |
| Control run | "the same test with the id `no-such-screen` fails on both platforms, so the check is a real verdict." | PR #19 |
| Test flake | `qa-events-search` failed on iOS "because the simulator keyboard was Russian and the test typed "ягкшсл"". | PR #41 |

## 6. README sections

The exact headings you named do not exist. The closest ones are below.

| Lines | Heading | Content |
|---|---|---|
| 104–110 | `## Testing` | Jest "8 suites, 68 tests, no render"; Argent "13 tests"; no component render tests |
| 112–117 | "Stated limits:" | Share, Refresh, Intro, Clock |
| 119–124 | "With more time I would add:" | Feed fixture and mock server; e2e in CI; filter sheet component tests; screen reader and large text check |
| 126–136 | `## Questions about the brief` | `live` Status; `Coffee` type; 35 records where Status and time disagree; no time zone; dirty records; "how popular"; shared link; no booking; "over 1,000 events" |
| 138–155 | `## What I would improve with more time` | Expo Go, universal links, offline cache, pagination, booking, localisation, dark mode, Feed fixture; then issue #38, the redesign (PR #40, issues #42–#48), VoiceOver/TalkBack pass |

The README links to `ai-history/` and `ai-history/README.md` at line 159. It does not link to `timeline.html`.

## 7. Feed facts

The spec gives no total record count and no counts by Status.

| Fact | Source |
|---|---|
| 28 `upcoming` records with a passed Event time | `spec.md:61` |
| 7 `past` records with a future Event time | `spec.md:62` |
| 64 Events share their Event time with another | `spec.md:76` |
| Feed has no `live` Status and no `Coffee` type | `spec.md:127` |
| Anomaly rules (no counts): mixed-case type, empty type, null time, null Zone/City, null Booked or Capacity 0, Booked above Capacity, missing Status, duplicate id | `spec.md:49-59` |
| 1,200 records | `README.md:79`; PR #51 |
| 7 no Status, 3 no Event time, 4 no Zone, 3 no Booked, 3 Capacity 0, 4 Booked above Capacity, 2 no Event type | `README.md:132` |
| 35 records where Status and time disagree (28 + 7), e.g. `evt_493` | `README.md:130` |
| Counts by Status after normalisation: All 1199, Upcoming 606, Live 0, Past 589, Cancelled 4 | Screenshots issue-5, issue-35, issue-36; PR #24 |

Not checked: Jest, tsc and lint on this machine (no `node_modules`), and the Feed itself (counts come from the repository, not a fresh fetch). Risk: the two issue-33 Event screenshots show an edited Booked value, so do not present them as real Feed data.
