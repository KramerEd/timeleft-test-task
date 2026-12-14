# 02: Browse Events

**What to build:** The user opens the app and scrolls a list of all Events in the Feed, soonest first. Each Event card shows the Event type, the Zone and the City. The list stays smooth with 1200 Events, and no Feed record crashes it.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] The app loads the Feed with TanStack Query.
- [ ] One pure normalise function applies every rule of the normalisation table in the spec. Jest has one case per table row, with records copied from the Feed.
- [ ] The Status rule takes the current time as a parameter. Jest covers: an `upcoming` Event with a passed Event time (`evt_1070`) becomes `past`; a `past` Event with a future Event time stays `past`; a missing Status follows the Event time.
- [ ] The duplicate id `evt_219` gives one Event: the first record.
- [ ] An Incomplete Event stays in the list with "Date TBA" or "Location TBA".
- [ ] The list uses FlashList. Events are ordered soonest first, then by id; Incomplete Events with no Event time go last.
- [ ] The Event card is a reusable component with `testID="event-card-<id>"`. The screen only composes components.
- [ ] Loading, error and empty states exist with the ids `events-loading`, `events-error`, `events-empty`. The error state has a retry action.
- [ ] Argent test `qa-events-browse`: launch, `events-screen` visible, `event-card-evt_777` visible (the earliest Event in the Feed), then `scroll-to` a card about 30 rows down. Name that id in the test's first `echo`. It passes twice on iOS and twice on Android.
