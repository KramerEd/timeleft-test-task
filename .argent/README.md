# Argent e2e tests: rules and workflow

Argent drives the app on a simulator and replays saved YAML tests without an LLM.
Tests live in `.argent/e2e/<name>.yaml`. Baselines live in `.argent/e2e/__baselines__/`.

Sources: the `argent-create-e2e` skill of Argent 0.38.0 and
<https://docs.swmansion.com/argent/docs/reference/e2e-yaml/>. This file holds only the project rules.
For YAML syntax, read the skill reference; do not copy it here.

## 1. Environment

- macOS with Xcode and the Android SDK, Node 22.18 or later, one booted iOS simulator and one booted Android emulator.
- The app is a native build made with Expo CNG (`npx expo run:ios`, `npx expo run:android`). It does not run in Expo Go.
  A test starts with `launch: <bundle id>`, and only a native build has the project's own bundle id.
- Keep Metro running during a test run.
- Argent 0.38.0 or later. Run `argent doctor` to check the install.

## 2. Rules for app code

A test can only be as stable as the ids the app gives it.

1. Give each screen root a `testID`: `<name>-screen` (`events-screen`, `event-screen`).
2. Give each control a `testID`: `search-input`, `filters-button`, `share-button`, `status-chip-<status>`.
3. Give each list row `testID="event-card-<event id>"`. Give its parts ids too: `event-card-<id>-availability`, `event-card-<id>-date`.
4. Give each state its own id: `events-loading`, `events-error`, `events-empty`.
5. Put `testID`s in the reusable components, not in the screens. One component, one id rule.
6. The launch cover must end without input and must unmount. It is hidden from accessibility, so a test waits for it to leave and does not read it.
7. Do not show values that depend on the clock ("in 3 days", "Today"). A test cannot gate on them.

## 3. Rules for tests

1. One user story, one test: `qa-<area>-<behavior>.yaml` (`qa-events-search`).
   The same file runs on iOS and Android. The iOS bundle identifier and the Android package are the same id, so `launch:` needs one id.
   Record on one platform, then replay on the other. Use `when: { platform: ... }` only for an action that differs (for example Back), never for a check.
2. Each test is standalone. Its first step is `launch:`. It leaves no state behind, so it can run twice in a row.
3. Record the first walkthrough live with the recorder. Do not write a test from memory.
4. Select by `id`. Use `text` only for fixed copy. Never use coordinates, and never copy a `role` from `describe` on iOS.
5. After each screen change, prove identity and then readiness:
   `await: { visible: { id: event-screen } }`, then `await: { idle: true }`.
6. After `launch:`, wait for `events-screen` with `timeout: 15000`. The intro and the first fetch run before it.
7. Use `scroll-to` to reach a row. The list is virtualised, so an off-screen row is not in the tree. Use `swipe` only for pull-to-refresh.
8. Each acceptance criterion maps to one `await:` or `assert:`. An `echo:` or a screenshot is not a verdict.
   Exception: a check on a system surface (the share sheet) is a raw `tool: await-ui-element` step, see section 9.
9. For "X disappears", check the same id as `visible` first, then act, then check `hidden`.
10. Add a `snapshot:` only for a visual claim (the availability bar, a card layout). Crop it with `cropOn`. Do not commit a baseline before the user reviews it.
11. Never weaken a check to get a pass. A real failure is a bug report.

Data dependency: the tests read the live feed. They gate on event ids from that feed, never on counts.
The first upcoming card changes with the clock, so each test taps `status-chip-all` right after launch. The example ids are in the spec.
If the feed changes, these tests fail and must be re-recorded.

## 4. Workflow for one ticket

1. Write the contract table in the ticket: start state, user actions, one row per expected outcome, the id that proves it.
2. Build the feature. Add the `testID`s from the table.
3. Load the `argent-create-e2e` skill and read its `references/qa-regression.md`. Start the recorder before the first launch.
4. Record each action and each check at the moment its state appears.
5. Finish the recording. Polish the YAML: convert waits to `await:` or `assert:`, add `idle` after each screen change. Then run `argent e2e check <name>`.
6. Run the test twice on iOS and twice on Android with the same runner. All four runs must pass with no warning.
7. Commit the YAML with the feature.

## 5. Commands

```sh
npx expo run:ios                                   # build and install once, starts Metro
argent e2e list                                    # show saved tests
argent e2e check qa-events-search                  # validate a hand-edited test, no device needed
argent e2e run qa-events-search --platform ios     # one test
argent e2e run .argent/e2e --platform ios --output e2e-artifacts   # all tests, keep failure images
npx expo run:android                               # the same for Android
argent e2e run .argent/e2e --platform android --output e2e-artifacts
argent e2e run <name> --update-baselines           # write snapshot baselines (not a pass)
```

Pass `--device <UDID>` when more than one simulator is booted.

## 6. Not verified yet

- Whether `launch:` of a development build reloads the bundle from Metro each time.
- What `argent init --local` writes into the repository.
- Whether every `testID` shows in the Android tree. A parent marked as one accessible element can merge its children.

## 7. Verified in #1

- The live `await-ui-element` reads the accessibility tree. It does not see a container `testID` such as `events-screen` on iOS, so the recorded wait reports `unmet`.
  The test runner reads the view hierarchy and does see it. Prove the id live with `native-find-views`, then convert the step to `await:` and replay it.
- A wrong id fails the run on iOS and on Android, so the `events-screen` check is a real verdict.

## 8. Verified in #2

- The live `await-ui-element` also misses `event-card-<id>` on iOS: the card is a container. Prove a card live with `native-find-views`; the runner finds it.
- Android fades the scroll indicator of a list after its first layout. `await: { idle: true }` then passes with the warning "a small part of it was still changing".
  The Event list sets `persistentScrollbar`, so the indicator does not fade. Keep that prop.

## 9. Verified in #9

- A test can read the system share sheet on iOS and on Android, but only through the accessibility tree.
  On iOS `await:` and `assert:` read the view hierarchy of the app, and the sheet is not in it. Keep the check as a raw `tool: await-ui-element` step.
- The sheet shows the shared message, so `selector: { text: timeleft://event/<id> }` proves both the sheet and the link. A wrong link fails the step on both platforms.
- Dismiss the sheet inside the test: `tap: { id: PopoverDismissRegion }` on iOS, `tool: button` with `back` on Android.
- The other sheet content (app names, "Copy") follows the device language and the installed apps. Do not gate on it.

## 10. Verified in #11

- `qa-events-refresh` cannot prove that new data arrived. The Feed is static, so the list is the same before and after the pull.
  The test proves only that the pull leaves the list in place and that `events-error` does not replace it.
  It does not prove that a request went out: it would also pass with no refresh handler. The refresh indicator was checked by eye on both platforms.
- The test checks `events-error` as `hidden` without a `visible` check first. The happy path never shows that id, so a typo in it would also pass.
- No test covers a failed refresh; a test cannot break the network. A failed refresh keeps the list and shows `events-refresh-error` above the first card.
  It was forced by hand on both platforms, with a fetch that throws.
- A failed load or refresh shows its message after about 7 seconds. TanStack Query retries a failed fetch three times first.
- `swipe: { from: { id: event-card-evt_777 }, direction: down }` starts the system refresh indicator on iOS and on Android.
- On Android the live `await-ui-element` also misses the container ids `events-screen` and `event-card-<id>`. The test runner finds them.

## 11. Verified in #33

- Every test now taps `status-chip-all` after launch: wait for `events-screen`, wait for `status-chip-all`, wait for idle, tap, then wait for the card.
  The app starts on "Upcoming", so a test that gates on the past Event `evt_777` fails without the tap.
- The recorder kept raw coordinates for a tap on `status-chip-all` on iOS ("selector resolves to a different element"). Write the step as `tap: { id: status-chip-all }`; the runner finds the id on both platforms.
- A past Event has no `event-availability` on the Event screen. Check `event-booked` there.
- To see a refresh change the data, replace `fetch` from the debugger (`debugger-evaluate`) with one that edits the Feed. No saved test does this.

## 12. Verified in #35

- The empty state is the `ListEmptyComponent` of the list, so `swipe: { from: { id: events-empty }, direction: down }` starts a refresh on iOS and on Android.
- `qa-events-empty-refresh` has the limits of `qa-events-refresh` (section 10): it does not prove that a request went out, and it checks `events-refresh-error` as `hidden` with no `visible` check first.
- The failed refresh on the empty state was forced by hand on both platforms, with a `fetch` that throws (`debugger-evaluate`). The refresh indicator shows, then `events-refresh-error` shows above `events-empty`; the Summary row stays.
- The test also passes when the refresh fails: `events-empty` never leaves the screen, so the `hidden` check runs while the refresh is still in flight. The message comes after about 7 seconds.
- The test gates on a count: Status "Live" has 0 Events in the Feed. Issue #35 asks for this. If the Feed gets a live Event, the test fails and must use another empty selection.
- The test taps `status-chip-live` after launch, not `status-chip-all`. It gates on no card, so it does not need "All".

## 13. Verified in #36

- The empty state has three actions: `events-empty-clear-search`, `events-empty-clear` ("Clear filters", the id is older than the other two) and `events-empty-show-all`.
- The recorder kept raw coordinates for the taps on `status-chip-all`, `events-empty-clear-search` and `events-empty-show-all` on iOS, and a bare `role` for the tap on `status-chip-live`. Write each step as `tap: { id: ... }`; the runner finds the ids on both platforms.
- `qa-events-empty-actions` proves "All is selected" by its effect: `event-card-evt_777` is back and `events-empty-show-all` is gone. It does not read the selected state of the chip.
- No saved test taps two actions in one empty state (search and filters both active). Jest covers that rule in `domain/emptyState.test.ts`.
- The empty state sits at the top of the list, not in the centre. On iOS the keyboard covered a centred "Clear search".
- Like `qa-events-empty-refresh`, the test gates on Status "Live" having 0 Events in the Feed.

## 14. Verified in #58

- `qa-events-location` gates on three Feed records: `evt_530` (a Zone and no City), `evt_280` (a City and no Zone name) and `evt_1147` (neither).
- A simulator booted for the first time asks "Open in timeleft-test-task?" on the first `open-url`. Tap "Open" once by hand; the test does not answer it.
- A new simulator takes the keyboards of the Mac. With a non-Latin keyboard first, `type:` writes other letters and the search finds nothing. Put an English keyboard first in the simulator settings.

## 15. Verified in #61

- Jest now proves what sections 10 and 12 could not: `__tests__/feed.test.tsx` renders the real routes with a controlled `fetch`.
  It covers a refresh that brings new data, a failed refresh, a failed first load with its retry, an empty Feed, a `live` Event and a shared link with a failed Feed.
- With `onRefresh` removed from the list, that Jest test fails. `qa-events-refresh` still passes; it proves only that a pull on a real device leaves the list in place.
- `qa-events-refresh` now checks `events-refresh-error`, the id a failed refresh shows. A failed refresh never shows `events-error`.
- The check is still `hidden` with no `visible` first: a test on a device cannot break the network. Jest sees the id `visible` in the failure case.
