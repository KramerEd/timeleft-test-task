# 03: Events screen header and Summary row

**What to build:** The search field takes the full width. The Filters button sits at the bottom right: the separate button of the native Liquid Glass tab bar on iOS, a floating action button on Android. The Summary becomes a quiet row of five cells. The list starts higher and the controls stop outweighing it.

**Blocked by:** 01, 02

**Status:** ready-for-agent

- [ ] The search field (`search-input`, `search-clear`) takes the full width under the title.
- [ ] The Filters button (`filters-button`) sits at the bottom right. The list has a bottom inset, so the button never covers the last row.
- [ ] iOS: the separate round button at the right of the native Liquid Glass tab bar. A tap opens the filter sheet and never shows an empty screen. Read the Expo SDK 58 docs for native tabs and the native glass API first; do not draw the glass by hand. An iOS version without Liquid Glass gets the system look of that version.
- [ ] Android: a Material floating action button above the navigation bar.
- [ ] Both: at least 44 points (48 dp), a badge with the count of active filters, the accessibility label `Filters, N active`.
- [ ] A new library with native code is added with `npx expo install` and the app is rebuilt on both platforms.
- [ ] The Summary row has five equal cells with ids `status-chip-all`, `-upcoming`, `-live`, `-past`, `-cancelled`. Each has the label over the count and no box.
- [ ] The selected cell has a 2-point ink underline and semibold text, and reports the selected state.
- [ ] A cell with a count of zero uses secondary text and stays tappable.
- [ ] All five cells stay on the screen at a large text size without clipped text.
- [ ] Loading, error, stale-list and empty states use the tokens. Their copy drops the glossary capitals ("Could not load events.").
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
