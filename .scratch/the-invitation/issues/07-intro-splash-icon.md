# 07: Intro, splash and icon in the new look

**What to build:** The launch plays the intro of the owner's app ACE, redrawn with this app's mark and palette: a drop, a ripple that wipes the mark, particles that gather back into it, a fade into the app. The splash no longer flashes white, and the home screen shows an original mark in place of the placeholder.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Read the spec, section Intro, splash, icon, and the source in the repository `ace-autopark`: `mobile/src/components/launch-screen.tsx`, `login-welcome.tsx` (launch mode), `atlas-pulse/`, and `docs/design/login-launch-transition.md`.
- [ ] The sequence and timings match the source: drop 240 ms, ripple to 1600 ms, gathering 600 ms, fade 350 ms. The splash hides with no fade once the Skia canvas has drawn the same mark.
- [ ] The overlay uses the ground colour, the particles use ink, the drop and glow use the action colour. The particles gather into this app's mark from a baked dot mask. Nothing of the ACE brand, login, car replay or haptics is ported. No library is added.
- [ ] The completion callback and the scene are memoized; a render during the intro does not cancel it.
- [ ] If the canvas is not ready after 2 seconds, the splash hides and the intro is skipped.
- [ ] The intro plays only on a cold start at `/`. The overlay keeps the test ID `intro`. Touches and screen readers reach the app only after the fade.
- [ ] Reduced motion: the finished mark shows and the overlay fades in 150 ms.
- [ ] The hand-off from the native splash shows no jump on iOS and on Android.
- [ ] The pure geometry functions that come over keep their tests, moved to Jest.
- [ ] The splash background is the light ground colour, with the dark ground in dark mode if the splash plugin supports it in SDK 58.
- [ ] The icon is an original mark: a table seen from above, a ring with seat marks around it, one of them hollow, ink on the ground colour. It does not use Timeleft's logo or its "eyes" glyph.
- [ ] One SVG source in `assets` produces the icon, the Android adaptive layers, the monochrome layer, the splash image and the favicon.
- [ ] The app name stays `timeleft-test-task`.
- [ ] Native config changes go through `app.json`; the app is rebuilt with `expo run:ios` and `expo run:android`.
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: the home screen icon, and a screen recording of the launch on iOS and Android, light and dark.
