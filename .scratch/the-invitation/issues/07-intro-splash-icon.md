# 07: Intro, splash and icon in the new look

**What to build:** The launch no longer flashes white into the app, and the home screen shows an original mark in place of the placeholder.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] The intro keeps its mechanics; the cover uses the ground colour and the ring uses ink. Reduced motion still skips it.
- [ ] The splash background is the light ground colour, with the dark ground in dark mode if the splash plugin supports it in SDK 58.
- [ ] The icon is an original mark: a table seen from above, a ring with seat marks around it, one of them hollow, ink on the ground colour. It does not use Timeleft's logo or its "eyes" glyph.
- [ ] One SVG source in `assets` produces the icon, the Android adaptive layers, the monochrome layer, the splash image and the favicon.
- [ ] The app name stays `timeleft-test-task`.
- [ ] Native config changes go through `app.json`; the app is rebuilt with `expo run:ios` and `expo run:android`.
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: the home screen icon and the launch on iOS and Android, light and dark.
