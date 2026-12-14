# 01: Scaffold the native app

**What to build:** A developer clones the repository, runs one build command, and sees an empty "Events" screen on the iOS simulator and the Android emulator. Jest and one Argent test already run, so every later ticket can add tests from its first commit.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The app starts from `npx create-expo-app@latest --template tabs`. The untouched template is its own commit.
- [ ] The repository is not empty. If the tool refuses the folder, scaffold in a temp folder and move the files in. Keep `GLOSSARY.md`, `.argent/` and `.scratch/`.
- [ ] Expo CNG: the app config sets the scheme `timeleft`, and one id for both the iOS bundle identifier and the Android package. The `ios` and `android` folders are not committed.
- [ ] The tabs layout has one tab, "Events". The second tab, the modal and the template demo components are deleted.
- [ ] TanStack Query, FlashList and React Native Skia are installed with `npx expo install`.
- [ ] `npx expo run:ios` and `npx expo run:android` each build and open the app. The Events screen root has `testID="events-screen"`.
- [ ] `npm test` runs Jest and passes. Type check and lint pass.
- [ ] `argent doctor` passes in the repository.
- [ ] Argent test `qa-app-launch`: launch, then `events-screen` is visible. It passes twice on iOS and twice on Android.
