# Spec: Event Discovery

**Status:** ready-for-agent

Terms in capitals come from `GLOSSARY.md`. Test rules come from `.argent/README.md`. Read both before any ticket.

## Problem Statement

A user of the Timeleft app cannot browse the Events on offer. They cannot find an Event that fits them, see if seats are left, or send an Event to a friend.

## Solution

One "Events" screen lists the Feed. The user narrows the list with a search field, a Status row and a filter sheet. A tap opens an Event screen with the details and a Share button. A shared link opens the same Event screen directly.

## User Stories

1. As a user, I want to browse Events in different Cities, so that I can see what is on offer.
2. As a user, I want to filter and sort the list, so that I can narrow it fast.
3. As a user, I want to search by Event type, Zone or City without exact spelling, case or accents, so that a typo does not hide an Event.
4. As a user, I want to see at a glance how booked an Event is, so that I know if seats are left.
5. As a user, I want to open an Event, so that I can learn more before I book.
6. As a user, I want to see the Event time, so that I can plan to attend.
7. As a user, I want to share one Event with a friend.
8. As a user, I want to open an Event a friend shared, directly in the app.
9. As a user, I want to refresh the list, so that I see the latest Availability.
10. As a user, I want a Summary of Event Statuses at the top, so that I understand the list fast.

## Implementation Decisions

### Stack

- Expo tabs template, TypeScript, Expo Router. One tab: "Events". The second tab and the template demo code are deleted.
- Expo CNG with native builds. The app does not run in Expo Go. The `ios` and `android` folders are generated and not committed.
- Three added libraries: TanStack Query (Feed loading, refresh, one cache for list and Event screen), FlashList (the list), React Native Skia (the intro). No state library, no UI kit, no date library.
- App scheme: `timeleft`.

### Code shape

- A screen only composes components. It holds no domain logic.
- A component owns its UI state.
- Domain rules are pure functions in plain modules: normalise, search, filter, sort, Summary, Availability, Event time format, share message. Jest tests them with no render.
- Reusable components carry their own `testID`s.

### Feed and normalisation

- Source: `GET https://cdn.timeleft.com/frontend-tech-test/mobile-events.json`. One response, no pagination.
- One normalise function turns a Feed record into an Event. It never drops a record, with one exception.

| Feed problem | Rule |
|---|---|
| Event type with mixed case or padding | Trim and lower-case |
| Event type empty or `null` | "Other" |
| Event time `null` | Incomplete Event: show "Date TBA", sort last |
| Zone or City missing | Incomplete Event: show the part that exists. "Location TBA" only when both are missing |
| Booked `null` or Capacity 0 | Availability unknown, no fill bar |
| Booked above Capacity | Full |
| Status missing or `null` | `past` when the Event time is before now, else `upcoming` |
| Status `upcoming`, Event time before now | `past` |
| Duplicate id | Keep the first record, drop the later one |
| No id | Drop the record: it has no list key and no link |

- Status comes from the server, with one correction: an `upcoming` Event whose Event time has passed is `past`. The Feed has 28 such records, and without the correction they are the first cards a user sees.
- Every other Status stays as the server says, also the 7 `past` records with a future Event time. The client never derives `live`.
- The Status rule takes the current time as a parameter, so Jest can test it. "Now" is the wall clock of the device, read the same way as the Event time (see Event time). A first version compared with the UTC instant: a dinner at 19:00 in Bangkok stayed upcoming until 02:00 on a phone in Bangkok.
- The Status is as old as the last load of the Feed. A refresh applies the rule again.
- The duplicate id `evt_219` is two different Events: a past drink in Paris and an upcoming dinner in London. The first record wins, so the dinner is hidden and the link `timeleft://event/evt_219` opens the drink. If the server changes the order of the Feed, the winner changes. The app adds no identity of its own (an index, a hash): the server could not resolve it in a link. This is a question to the backend.

### Event time

- The Feed marks times as UTC, but the hours are the same in every City. So the app treats them as wall-clock time in the Event's City.
- Evidence (2026-12-14): all 1,197 times end in `Z`, and each City has the same hours: dinners from 17:00 to 20:30, runs from 06:00 to 09:30, in Bangkok as in London and Los Angeles. Real UTC would put a Bangkok dinner at 02:00.
- So an Event time is a wall-clock time with no time zone. The Feed gives no time zone for a City, and the app invents none.
- Format in UTC, so `19:00Z` shows as 19:00 on any device.
- "Now" is the wall clock of the device, moved onto the same scale: 20:00 on the device is `20:00Z`. The Status rule is exact for a user in the City of the Event. For an Event in another City the error is the difference between the two time zones.
- A clock change does not break the rule: both sides are wall-clock times, and the device knows its own offset. The date changes at midnight on the wall clock.
- Sort orders, the Status rule, the card, the Event screen and the share message all read the same value.
- One fixed English format with the year, for example "Thu 31 Dec 2026, 23:30". No relative words ("Today", "in 3 days").

### Events screen

- Top to bottom: search field, Summary row, Filters button, list.
- **Summary row:** five chips with counts: All, Upcoming, Live, Past, Cancelled. A tap selects that Status. "Upcoming" is selected at start. The counts follow the search, the Event type and the City, but not the selected Status.
- **Filter sheet:** Event type (one or all), City (one or all), sort order. The Filters button shows how many filters are active. A "Clear" action resets the sheet.
- **Sort orders:** "Soonest" (default), "Latest", "Most seats left". Incomplete Events go last. Equal values keep a fixed order by id; 64 Events share their Event time with another.
- **"Most seats left"** ranks the seats a user can book, in four groups: open Events (upcoming or live) with seats left, most seats first; open Events that are Full; open Events with unknown Availability; past and cancelled Events. Inside a group, equal Events go soonest first, then by id. A first version ranked Capacity minus Booked for every Status, so two past Events with 60 free seats led the list.
- **Search:** fold case and accents. Split the query into words. Each query word must match a word of the Event type, the Zone or the City: as the start of that word. A query word of 4 or more letters that starts no word of any Event is read as a typo: it matches a whole word with one mistake. So `brun` finds brunch and not "run". One mistake is one wrong, missing or extra letter, or one swap of two neighbour letters.
- An apostrophe of any shape folds away, and its two halves also count as words. So `presquile`, `presqu ile`, `Presqu'ile` and `Presqu’île` all find Presqu'île. Other punctuation splits words.
- A word start, not any substring: `run` must not find "brunch", and `din` must not find "Jardins".
- Search is a filter. It does not rank; the sort order does.
- **State:** search, Status and filters are local state. They reset when the app restarts.
- **List:** flat, no section headers.
- **Event card:** Event type, the location (Zone and City, as far as the Feed gives them), Event time, a fill bar and one label. The label is "Cancelled" or "Past" for those Statuses. For other Statuses it is "Full" or "N seats left". An Event with unknown Availability has no bar and no seat label. A past or cancelled Event has no bar: it has no seats to book.
- States: loading, error with a retry action, empty with a "Clear filters" action.

### Event screen

- Shows Event type, Zone, City, Country, Event time, Status, Booked and Capacity, the fill bar, and a Share button. A past or cancelled Event has no fill bar, as on the Event card.
- It loads the Feed by itself through the shared cache, so it works before the list has loaded.
- An unknown id shows "Event not found" with an action that opens the Events screen.
- A failed load shows "Could not load the Event." with a retry action: a shared link can open before any Feed has loaded.
- No Book button. No booking API exists.

### Share and deep link

- The link is `timeleft://event/<id>`, built with the Expo linking helper.
- Share uses the React Native `Share` API with a short message and the link.
- A cold start from a link opens the Event screen. Back goes to the Events screen.

### Intro

- One Skia animation under 1.5 seconds on a cold start, while the Feed loads. It unmounts by itself.
- It does not play when a link opens the app, or when Reduce Motion is on.

## Testing Decisions

- A good test checks behaviour a user or a caller can see. It does not check how the code is built.
- **Jest** covers the pure functions. Each row of the normalisation table gets a case. `npm test` runs on any machine.
- **Argent e2e** covers each user story on an iOS simulator and an Android emulator: one `qa-<area>-<behavior>` test per story, recorded live once, passing twice on each platform.
- The e2e tests read the live Feed. They gate on Event ids, never on counts.
- The first upcoming card changes with the clock. So a test never gates on it. A test taps `status-chip-all` right after launch; the first card is then the earliest Event in the Feed, on any day.
- Example Events that do not depend on the clock before 2028 (checked 2026-12-14):

| Use | Id | Detail |
|---|---|---|
| First card under "All" | `evt_777` | run, Le Marais, Paris, `2025-01-01T07:00:00Z`, past |
| First Zürich card under "All" | `evt_536` | dinner, Altstadt, Zürich, `2025-01-25T17:00:00Z`, past |
| First cancelled card | `evt_329` | run, 11th, Paris, `2025-08-14T07:00:00Z` |
| First card under "Latest" | `evt_1000` | drink, Presqu'île, Lyon, `2028-12-28T21:00:00Z`, upcoming, 6 of 12 |
| Upcoming with seats left | `evt_786` | dinner, Altstadt, Zürich, `2028-10-18T18:00:00Z`, 5 of 12 |
| Upcoming and Full | `evt_504` | dinner, Sukhumvit, Bangkok, `2028-01-04T19:00:00Z`, 20 of 20 |

- **Jest with a render** covers what the live Feed cannot show: a refresh that brings new data, a failed load, a failed refresh, a `live` Event, recovery. These tests render the real routes and replace `fetch`. No mock server.
- A Jest fixture is either a copy of a Feed record or made up. A made-up record has an id that the Feed cannot have (`evt_x_...`), and each test file says which is which.

## Out of Scope

Expo Go, universal links, offline cache, pagination, booking, localisation, dark-mode polish, a local Feed fixture. Each goes into the README as a next step.

## Further Notes

- The brief mentions a `live` Status and a `Coffee` Event type. The Feed has neither. The app supports `live` as a value and shows any unknown Event type as the Feed gives it.
- Time budget in the brief: about 2 hours. If time runs out, cut in this order: intro, share, deep link.
