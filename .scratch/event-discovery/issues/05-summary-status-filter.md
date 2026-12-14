# 05: Summary that filters by Status

**What to build:** A row at the top of the Events screen shows the Summary: the total number of Events and the number per Status. A tap on a chip shows only the Events with that Status. The app starts on "Upcoming".

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] The row has five chips with counts: All, Upcoming, Live, Past, Cancelled. All five always show, also with a count of 0.
- [ ] Chip ids: `status-chip-all`, `status-chip-upcoming`, `status-chip-live`, `status-chip-past`, `status-chip-cancelled`.
- [ ] "Upcoming" is selected at start. A tap on a chip selects that Status. The selected chip is marked for screen readers too.
- [ ] One pure function computes the Summary from a list of Events. Jest covers it, with an Event whose Status came from the fallback rule.
- [ ] The counts do not change when the selected Status changes.
- [ ] Argent test `qa-events-summary`: tap `status-chip-all`; `event-card-evt_777` is visible; tap `status-chip-upcoming`; `event-card-evt_777` is hidden; tap `status-chip-cancelled`; `event-card-evt_329` is visible; tap `status-chip-past`; `event-card-evt_777` is visible again. It passes twice on iOS and twice on Android.
- [ ] Re-record each test that exists at this point so that it taps `status-chip-all` right after launch.
