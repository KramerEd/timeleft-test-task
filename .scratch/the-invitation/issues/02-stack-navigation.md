# 02: Remove the tab bar

**What to build:** The app is one stack: the Events screen, then the Event screen. The tab bar with one tab is gone. iOS shows a large title that collapses on scroll; Android shows a top app bar.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] No tab bar shows on either platform.
- [ ] The Events screen title is "Events" in the display style: a large title on iOS, a top app bar on Android.
- [ ] Back is the system's on both platforms, and the iOS edge swipe works.
- [ ] A cold start from `timeleft://event/<id>` still puts the Events screen under the Event screen.
- [ ] A test that relies on the tab bar is edited in this ticket. The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
