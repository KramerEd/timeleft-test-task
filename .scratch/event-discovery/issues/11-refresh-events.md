# 11: Refresh the list

**What to build:** The user pulls the list down and the app loads the Feed again. The user keeps their search, Status and filters, and sees the latest Availability.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Pull-to-refresh on the list loads the Feed again and shows the system refresh indicator.
- [ ] Search, Status, filters and sort order stay as they were.
- [ ] If the refresh fails, the old list stays visible and the user sees a short message. The error state does not replace the list.
- [ ] The Event screen shows the refreshed data when the user opens an Event after a refresh.
- [ ] Argent test `qa-events-refresh`: tap `status-chip-all`; `event-card-evt_777` is visible; `swipe` down from the list; `events-screen` and `event-card-evt_777` are visible again; `events-error` is hidden. It passes twice on iOS and twice on Android.
- [ ] The test cannot prove that new data arrived, because the Feed is static. State this limit in the README.
