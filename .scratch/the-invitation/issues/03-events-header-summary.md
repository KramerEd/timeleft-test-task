# 03: Events screen header and Summary row

**What to build:** The search field and the Filters button share one row. The Summary becomes a quiet row of five cells. The list starts higher and the controls stop outweighing it.

**Blocked by:** 01, 02

**Status:** ready-for-agent

- [ ] One row holds the search field (`search-input`, `search-clear`) and the Filters button (`filters-button`).
- [ ] The Filters button is a round button of at least 44 points (48 dp on Android). It shows the count of active filters as a badge. Its accessibility label stays `Filters, N active`.
- [ ] The Summary row has five equal cells with ids `status-chip-all`, `-upcoming`, `-live`, `-past`, `-cancelled`. Each has the label over the count and no box.
- [ ] The selected cell has a 2-point ink underline and semibold text, and reports the selected state.
- [ ] A cell with a count of zero uses secondary text and stays tappable.
- [ ] All five cells stay on the screen at a large text size without clipped text.
- [ ] Loading, error, stale-list and empty states use the tokens. Their copy drops the glossary capitals ("Could not load events.").
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
