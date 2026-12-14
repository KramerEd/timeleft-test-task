# 08: Open an Event

**What to build:** The user taps an Event card and an Event screen opens with everything the app knows about the Event. Back returns to the list as the user left it.

**Blocked by:** 03, 04

**Status:** ready-for-agent

- [ ] A tap on an Event card opens the Event screen for that id. The screen root has `testID="event-screen"`.
- [ ] The screen shows Event type, Zone, City, Country, Event time, Status, Booked and Capacity, and the fill bar. Each value has its own `testID` (`event-type`, `event-location`, `event-date`, `event-status`, `event-availability`).
- [ ] The screen reuses the Event time format and the Availability rule from tickets 03 and 04.
- [ ] An Incomplete Event shows the same placeholders as its card.
- [ ] No Book button.
- [ ] Back returns to the Events screen. Search, Status, filters and scroll position are unchanged.
- [ ] Argent test `qa-event-detail`: tap `status-chip-all`; tap `event-card-evt_777`; `event-screen` is visible; `event-location` contains "Paris"; go back; `events-screen` and `event-card-evt_777` are visible. It passes twice on iOS and twice on Android.
- [ ] Back differs per platform: the header button on iOS, the system Back on Android. Both must work.
