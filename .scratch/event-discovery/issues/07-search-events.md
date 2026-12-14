# 07: Search Events

**What to build:** The user types in a search field and the list narrows as they type. The search finds Events by Event type, Zone or City. Wrong case, missing accents and one wrong letter do not hide an Event.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] A search field (`search-input`) sits above the Summary row. It has a clear action.
- [ ] The search folds case and accents on both sides.
- [ ] The query splits into words. Each word must match the Event type, the Zone or the City of the Event.
- [ ] A word matches as a substring. A query word of 4 or more letters also matches a whole word with one wrong, missing or extra letter.
- [ ] The search is one pure function, written by hand with no search library. Jest covers: `ZURICH`, `zurich`, `zurick`, `Sao Paulo`, `malasana`, `presqu ile`, `dinner paris` (two words), `krakow`, an empty query (all Events), `qqqq` (no Events), and a 3-letter word with a typo (no fuzzy match).
- [ ] The search works together with the Status and the filters. The Summary counts follow the search.
- [ ] No match shows `events-empty`.
- [ ] Argent test `qa-events-search`: tap `status-chip-all`; `event-card-evt_777` is visible; type `zurick`; `event-card-evt_536` is visible and `event-card-evt_777` is hidden; replace the text with `qqqq`; `events-empty` is visible. It passes twice on iOS and twice on Android.
