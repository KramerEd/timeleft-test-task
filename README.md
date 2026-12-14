# Timeleft: Event Discovery

A React Native + Expo app for the Timeleft mobile frontend test. A user browses the Events on offer, narrows the list, opens one Event and shares it.

Terms in capitals (Event, Feed, Zone, Status, Availability, Summary) come from [`GLOSSARY.md`](GLOSSARY.md). The full plan is in [the spec](.scratch/event-discovery/spec.md).

## Run the project

The app is a native build made with Expo CNG. It is built and tested as a native build; **it is not tested in Expo Go**.

Prerequisites:

- macOS with Xcode and an iOS simulator, or the Android SDK and an emulator
- Node 22.18 or later

```sh
npm ci
npx expo run:ios       # builds the app, installs it on the simulator, starts Metro
npx expo run:android   # the same for the Android emulator
```

The first build takes a few minutes. After that, `npx expo start` is enough.

To open a shared Event from a terminal:

```sh
xcrun simctl openurl booted timeleft://event/evt_786
adb shell am start -a android.intent.action.VIEW -d timeleft://event/evt_786
```

Checks:

```sh
npm test            # Jest, 103 tests
npx tsc --noEmit    # type check
npx expo lint       # lint
node --test scripts/*.test.mjs   # the AI history scripts, and a check of ai-history/
```

The Argent e2e tests need a booted device, a running Metro and Argent 0.38.0 or later. The rules are in [`.argent/README.md`](.argent/README.md).

```sh
argent e2e run .argent/e2e --platform ios
argent e2e run .argent/e2e --platform android
```

## What the app does

| User story | Where |
|---|---|
| Browse Events | One "Events" screen, a virtualised list (FlashList) |
| Filter and sort | Filter sheet: Event type, City, three sort orders. "Most seats left" ranks seats a user can book |
| Search | Search field; ignores case, accents, apostrophes and one wrong letter |
| Availability at a glance | Fill bar and "N seats left" or "Full" on each card |
| Open an Event | Event screen with all details |
| Event time | One fixed format, for example "Thu 31 Dec 2026, 23:30" |
| Share an Event | Share button, system share sheet |
| Open a shared Event | Link `timeleft://event/<id>`, also on a cold start |
| Refresh | Pull to refresh, also from the empty state |
| Summary | Five chips with counts: All, Upcoming, Live, Past, Cancelled |

## Time

The brief plans for about 2 hours. This work took about 4.5 hours of wall-clock time.

- The first 100 minutes went to the spec, the tickets and the rules for the AI agents. Only "Browse Events" worked at the two-hour mark.
- All ten user stories worked after about 3 hours.
- The rest went to fixes found in review (#28, #35, #36, #37) and to a redesign spec that is not built.

With a hard stop at 2 hours I would cut the intro, then share, then the deep link. The spec names that order.

## Decisions and trade-offs

**Code shape.** Domain rules are pure functions in `domain/`. Components in `components/` own their UI state. Screens in `app/` only compose components. So Jest tests every rule with no render.

**Three added libraries.**

- TanStack Query loads the Feed, refreshes it and gives the list and the Event screen one cache.
- FlashList draws the list. The Feed has 1,200 records and the brief says a City can have more than 1,000.
- The launch is a cover that fades out in 300 ms, made of plain views and Reanimated. An earlier intro used React Native Skia; the package left with it.

No state library, no UI kit and no date library. Search, Status and filters are local state and reset on restart.

**Native build over Expo Go.** The brief accepts Expo Go but does not require it. A native build gives the app its own bundle id (`com.kramered.timeleft`), which the e2e tests launch, and its own scheme for shared links. Cost: the reviewer needs Xcode or the Android SDK.

**Status comes from the server, with one correction.** An `upcoming` Event whose Event time has passed shows as `past`. The Feed has 28 such records today. Without the correction they are the first cards a user sees. Every other Status stays as the server says. The client never derives `live`.

**Event time is wall-clock time in the City.** The Feed marks times as UTC, but a dinner is at 19:00 in every City. So the app formats the time in UTC and shows `19:00Z` as 19:00 on any device. The Status rule compares it with the wall clock of the device, so a 19:00 dinner is past at 19:00 for a user in that City. Cost: for an Event in another City the Status is wrong by the difference between the two time zones, and if the times are real UTC, every time is wrong by the City's offset.

**Incomplete Events stay visible.** A record with no Event time, Zone or seat numbers still shows, with "Date TBA" or "Location TBA" and no fill bar. A record with only a Zone or only a City shows that part. A hidden Event is a worse fault than a placeholder.

**The duplicate id.** `evt_219` is in the Feed twice. The two records are different Events. The app keeps the first, so the second is hidden and the winner follows the order of the Feed. A duplicate id would also break the list keys and the Event link, and the app cannot invent an id that the server would resolve.

**Hand-written search.** The search folds case, accents and apostrophes, splits the query into words, matches each against the start of a word, and allows one wrong letter or one swap in a word of 4 or more letters. It is about 50 lines. A fuzzy-search library would rank better but adds a dependency and a tuning job for three short fields.

**All filtering on the client.** The Feed is one response with no pagination, so search, filter, sort and Summary run in memory. This does not scale past a few thousand Events.

**Scheme link, not a universal link.** `timeleft://event/<id>` works with no server. Cost: a friend without the app gets a dead link.

**Tests read the live Feed.** The e2e tests gate on Event ids from the real Feed, never on counts. Cost: if the Feed changes, the tests fail and need a new recording.

**No Book button.** No booking API exists.

## Testing

**Jest: the domain rules.** 9 suites, 96 tests, no render. They cover normalisation (one case per rule of the table in the spec), search, filter and sort, Summary, Event time format, the empty state, the location and the share message. These rules hold most of the decisions and most of the risk, and they are cheap to test. `npm test` pins the time zone, so it runs the same on any machine.

**Argent e2e: the user stories.** 14 tests in `.argent/e2e/`, one per user story plus the launch and the empty states. The project rule is two passes on an iOS simulator and two on an Android emulator before a test is committed. They prove that the real app, with the real Feed, shows what the user story asks.

**Jest with a render: what the live Feed cannot show.** 1 suite, 7 tests in `__tests__/feed.test.tsx`. They render the real routes with a controlled `fetch`: a refresh that changes 7 seats left to 3 on the card and on the Event screen, a failed refresh that keeps the list and the selection, a failed first load and its retry, an empty Feed, a `live` Event, and a shared link with a failed Feed. No mock server. Everything else on the screen stays with the e2e tests: a render test there would repeat them with a mock.

**Fixtures.** A record with an id `evt_<number>` is a copy of the Feed of 2026-12-14. Any other id is made up, and each test file says so.

Stated limits:

- **Share:** the test proves that the system share sheet opens with the right link. It does not prove that another app receives it.
- **Refresh:** the Feed is static, so the e2e test proves only that a pull on a device keeps the list and shows no error. Jest proves that new data arrives and that a failed refresh keeps the list. No test proves both on a device at once.
- **Retries:** the app tries a failed request three more times, over about 7 seconds. The Jest tests turn that off.
- **Launch:** the test proves that the cover leaves and the Events screen appears, not how the cover looks.
- **Clock:** a few example Events change Status in 2028.

With more time I would add:

- a mock server, so the e2e tests can prove refresh, a failed load and a `live` Event on a device
- the e2e tests in CI
- component tests for the filter sheet
- a check with a screen reader and with large text

## Questions about the brief

- **The `live` Status.** The brief names it. The Feed has no live Event. Does the server send it, or must the client derive it from the Event time and a duration?
- **The `Coffee` Event type.** It is in the example response. The Feed has dinner, run, drink and brunch. The app shows any Event type the Feed gives.
- **Status and Event time disagree in 35 records.** 28 are `upcoming` in the past; the app shows them as past. 7 are `past` in the future, for example `evt_493` in April 2028; the app trusts the server and shows "Past". That card contradicts itself. Issue #38 is open for this.
- **No time zone.** Are the times UTC or wall-clock time in the City? See the decision above.
- **Dirty records.** The Feed has 7 records with no Status, 3 with no Event time, 4 with no Zone, 3 with no Booked number, 3 with Capacity 0, 4 with Booked above Capacity, 2 with no Event type, and mixed case in Event types. Is this intended test data or a server fault?
- **"How popular an event is".** I read it as the share of seats taken. It could also mean a rank across Events.
- **"Open an event a friend shared".** I read it as a link that opens the app. For a friend without the app it needs a universal link and a web page.
- **"Tap into an event before deciding to book".** No booking API exists, so the Event screen has no Book button.
- **"Over 1,000 events" per City.** The endpoint has no pagination and no query parameters. A real Feed of that size needs both.

## What I would improve with more time

Each item is out of scope in the spec:

- **Expo Go:** no library blocks it now that Skia is gone, but nobody ran the app there. Check it, so the reviewer can run the app with no native build.
- **Universal links:** `https://` links with a web fallback.
- **Offline cache:** persist the Feed, so the app opens with no network.
- **Pagination** and search on the server.
- **Booking.**
- **Localisation:** copy, and date format by locale.
- **Dark mode:** the template theme is still there; nobody tuned it.
- **A local Feed fixture** for the tests.

Also:

- Decide issue #38 (a `past` Event with a future Event time).
- Build the redesign. Its spec is written (pull request #40, issues #42 to #48); none of it is in this code.
- Accessibility: a pass with VoiceOver and TalkBack.

## AI history

The conversation history is in [`ai-history/`](ai-history/): each session as `.jsonl` and as readable `.md`. It is a cleaned export of the original transcripts: [`ai-history/README.md`](ai-history/README.md) lists what the export removed and why, and its limits. `node scripts/verify-ai-history.mjs` checks the folder.

The work was done with Claude Code. Codex gave an independent review and helped to prepare the submission. I wrote the spec with the agent first, cut it into GitHub issues, and gave each issue to an agent on its own branch. Each issue is one commit and one pull request, so `git log` and the closed pull requests show the work in order. The rules the agents followed are in [`AGENTS.md`](AGENTS.md).
