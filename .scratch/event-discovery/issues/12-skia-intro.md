# 12: Intro animation

**What to build:** On a cold start the user sees one short Skia animation while the Feed loads, and then the Events screen. The intro never delays a user who opened a link.

**Blocked by:** 10

**Status:** ready-for-agent

- [ ] One Skia animation plays on a cold start. It ends in under 1.5 seconds and unmounts by itself.
- [ ] Default design: a circle that opens from the centre onto the Events screen. Keep it brand-neutral.
- [ ] The intro root has `testID="intro"`.
- [ ] The intro does not play when a link opened the app.
- [ ] The intro does not play when Reduce Motion (iOS) or "Remove animations" (Android) is on.
- [ ] The intro does not block the Feed request.
- [ ] `qa-app-launch` still proves that `events-screen` appears after a launch, and `intro` is hidden at that point.
- [ ] Every Argent test in `.argent/e2e` passes twice on iOS and twice on Android with the intro in place.
