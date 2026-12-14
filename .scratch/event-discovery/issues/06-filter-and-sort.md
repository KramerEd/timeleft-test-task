# 06: Filter by Event type and City, and sort

**What to build:** The user opens a filter sheet, picks an Event type, a City and a sort order, and the list follows. The Summary counts follow the Event type and the City. One action clears everything.

**Blocked by:** 04, 05

**Status:** ready-for-agent

- [ ] A Filters button (`filters-button`) opens a sheet (`filters-sheet`). The button shows the number of active filters.
- [ ] Event type: one type or all. Options come from the Feed. Ids: `type-option-<type>`.
- [ ] City: one City or all. Options come from the Feed, in alphabetical order. Ids: `city-option-<city id>`.
- [ ] Sort order: "Soonest" (default), "Latest", "Most seats left". Ids: `sort-option-soonest`, `sort-option-latest`, `sort-option-seats`.
- [ ] Incomplete Events go last in every sort order: no Event time for the date orders, unknown Availability for "Most seats left".
- [ ] A "Clear" action (`filters-clear`) resets Event type, City and sort order.
- [ ] The Summary counts follow the Event type and the City.
- [ ] No match shows `events-empty` with a "Clear filters" action.
- [ ] Filter and sort are pure functions. Jest covers each filter, each sort order, the combination, and the place of Incomplete Events.
- [ ] Argent test `qa-events-filter-sort`: tap `status-chip-all`; `event-card-evt_777` is visible; pick City Zürich; `event-card-evt_536` is visible and `event-card-evt_777` is hidden; clear; `event-card-evt_777` is visible again; tap `status-chip-upcoming` and pick "Latest"; `event-card-evt_1000` is visible and its label matches `^\d+ seats left$`. It passes twice on iOS and twice on Android.
