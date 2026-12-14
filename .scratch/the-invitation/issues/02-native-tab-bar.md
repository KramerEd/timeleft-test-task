# 02: Native tab bar with one Home tab

**What to build:** The template tab bar becomes the platform's native tab bar with one tab: Liquid Glass on iOS, a Material navigation bar on Android. The tab has a home icon, and a tap on it scrolls the list to the top. iOS shows a large title that collapses on scroll; Android shows a top app bar.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] The tab bar is the native one of Expo Router. Read the Expo SDK 58 docs for native tabs first. It has one tab with a home icon and the label "Events".
- [ ] A tap on the tab while the list is scrolled returns the list to the top, on both platforms.
- [ ] The Event screen shows no tab bar.
- [ ] The tab bar leaves room at its right for the Filters button of the next ticket.
- [ ] The Events screen title is "Events" in the display style: a large title on iOS, a top app bar on Android.
- [ ] Back is the system's on both platforms, and the iOS edge swipe works.
- [ ] A cold start from `timeleft://event/<id>` still puts the Events screen under the Event screen.
- [ ] A test that reads the tab is edited in this ticket. The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
