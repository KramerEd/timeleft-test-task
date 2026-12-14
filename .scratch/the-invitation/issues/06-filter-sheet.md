# 06: The filter sheet as a platform sheet

**What to build:** The filter sheet behaves like a system sheet. Cities become a readable list. Every option is a full-size target.

**Blocked by:** 01, 03

**Status:** ready-for-agent

- [ ] The sheet (`filters-sheet`) has a grabber, closes on a swipe down and on a tap outside. Clear (`filters-clear`) and Done (`filters-done`) stay.
- [ ] Prefer the form sheet of Expo Router with detents; read the SDK 58 docs first. The filters pass through a React context. No state library is added.
- [ ] Event type: one row of chips, each at least 44 points (48 dp) tall.
- [ ] City: a list of rows with a check mark on the selected one; "All" is first.
- [ ] Sort order: three options in one segmented row.
- [ ] A tap applies at once. Selection is never shown by colour alone. All option ids stay.
- [ ] If a City option now needs a scroll, the Argent test is edited in this ticket. The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
