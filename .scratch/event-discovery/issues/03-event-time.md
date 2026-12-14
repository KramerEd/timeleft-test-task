# 03: Show the Event time

**What to build:** Each Event card shows when the Event takes place, as the wall-clock time in the Event's City. A user in any time zone sees the same day and hour.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] One pure function formats the Event time in UTC with a fixed English format that includes the year, for example "Thu 31 Dec 2026, 23:30".
- [ ] An Event with no Event time shows "Date TBA".
- [ ] No relative words ("Today", "Tomorrow", "in 3 days").
- [ ] Jest covers the midnight and DST edges from the Feed: `2026-12-31T23:30:00Z`, `2027-01-01T00:00:00Z`, `2027-03-28T00:30:00Z`, `2027-10-31T23:45:00Z`. The tests run with a non-UTC device zone (for example `TZ=Australia/Melbourne`) and still expect the Feed's day and hour.
- [ ] The card shows the Event time in an element with `testID="event-card-<id>-date"`.
- [ ] Argent test `qa-events-time`: launch, then the text in `event-card-evt_777-date` equals "Wed 1 Jan 2025, 07:00". It passes twice on iOS and twice on Android.
