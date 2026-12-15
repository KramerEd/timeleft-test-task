# 01: Design tokens replace the template theme

**What to build:** One theme module holds every colour, type style, spacing value and radius for the light and dark appearances. Every component reads it through one hook. The template colour file and the template themed components are deleted. The screens keep their layout and take the new colours and type.

**Blocked by:** none

**Status:** ready-for-agent

- [ ] The module exports the light and dark colours of the spec, section Tokens, with the exact values.
- [ ] It exports the Event type hues: dinner, drink, run, brunch; Other uses secondary text.
- [ ] It exports type styles. Display styles use the platform serif. Read the Expo SDK 58 docs first; if the platform serif is not selectable on both platforms, bundle one open-licence serif with `expo-font`.
- [ ] All text follows the system text size. Time and counts use tabular figures.
- [ ] No component holds a colour literal. The template colour file and themed components are gone.
- [ ] The ground is never pure black in the dark appearance.
- [ ] Jest: every text and ground pair in both appearances reaches 4.5:1; every Event type hue reaches 3:1 against the ground.
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
