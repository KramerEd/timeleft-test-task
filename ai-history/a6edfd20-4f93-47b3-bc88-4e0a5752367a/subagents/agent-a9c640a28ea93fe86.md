# Session a6edfd20-4f93-47b3-bc88-4e0a5752367a/subagents/agent-a9c640a28ea93fe86

## user

Read-only research. Thoroughness: very thorough. Do not edit any file. Do not read or quote `.env` files or any secret.

Repository: ~/Desktop/work/ace-autopark (a NestJS server in `src`, a mobile app in `mobile`). Start with `mobile/`, then `CONTEXT.md` and `docs/` if they mention it.

Goal: find out how the app's OPENING animation works (what the user sees when the app launches: splash, intro, launch transition, logo animation, whatever it is called there). I want to reuse it in another Expo SDK 58 / React Native 0.88 app that already has `@shopify/react-native-skia`, `react-native-reanimated` 4 and `react-native-worklets` installed, and whose current intro is a Skia circle "hole" that opens over the navigator.

Search widely: names like splash, intro, launch, boot, opening, onboarding, AnimatedSplash, Lottie, Rive, Skia, Reanimated, expo-splash-screen, `preventAutoHideAsync`, `hideAsync`; the root layout; `app.json` / `app.config.*` splash plugin config; asset folders (json, riv, png, svg, mp4).

Report, with file paths and line numbers:
1. Which files implement it, and where it is mounted (root layout? provider?).
2. What the animation looks like, step by step: elements, order, durations, easings, colours, sizes. Quote the key constants.
3. The mechanism: libraries used (with versions from package.json), native splash config, how the hand-off from the native splash to the JS animation is done, what triggers the end, how it waits for app readiness (fonts, auth, data), and how it unmounts.
4. Assets it needs (paths, formats, sizes).
5. Accessibility and edge handling: reduced motion, deep-link cold start, dark mode, Android differences.
6. Dependencies the other app would have to add, and anything tied to ace-autopark specifics (brand logo, auth state, stores) that would need replacing.
7. The 30 to 80 most decision-rich lines of the implementation, quoted verbatim.
8. Tests that cover it, if any (Jest, Argent e2e yaml).

If there are several candidate animations, list each and say which one runs at app launch. Say plainly what you could not find or could not verify.

## assistant

I'll start by mapping the mobile app structure and searching for splash/intro-related code.

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && ls -la && ls -la mobile && git log --oneline -5","description":"List repo root and mobile folder"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && grep -rIl --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=ios --exclude-dir=android --exclude-d

- `Read` {"file_path":"~/Desktop/work/ace-autopark/mobile/src/components/launch-screen.tsx"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && grep -n \"\" src/app/_layout.tsx","description":"Read root layout with line numbers"}

- `Read` {"file_path":"~/Desktop/work/ace-autopark/mobile/app.json"}

- `Read` {"file_path":"~/Desktop/work/ace-autopark/mobile/package.json"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && grep -n \"\" src/components/login-welcome.tsx","description":"Read login-welcome component with line number

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && ls -la src src/components src/theme src/api && grep -rn \"hideAsync\\|SplashScreen\" --include=*.ts --inclu

Now the AtlasPulse component (the Skia artwork), its hooks and helpers.

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src/components/atlas-pulse && ls -la && wc -l *","description":"List atlas-pulse files and line counts"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src/components/atlas-pulse && grep -n \"\" index.tsx","description":"Read atlas-pulse native index"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src/components/atlas-pulse && grep -n \"\" squares.ts","description":"Read squares.ts scene geometry"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src/components/atlas-pulse && grep -n \"\" place.ts ripple-mask.tsx engine-pattern.ts use-engine-rev.ts","desc

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src/components/atlas-pulse && grep -n \"\" use-car-replay.ts && head -c 400 crown.ts && echo && head -c 400 wo

Now session readiness, theme colours, web variant and the ThemeRipple (to check whether it is part of launch).

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"\" api/session.tsx","description":"Read session provider"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"\" theme/colors.ts theme/hex.ts theme/scheme.ts theme/use-hex.ts","description":"Read theme c

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"\" theme/ripple.tsx theme/ripple-overlay.tsx theme/ripple-shot-mask.tsx","description":"Read 

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"\" app/login.tsx && grep -n \"\" components/atlas-pulse/index.web.tsx | head -80","descriptio

Now the assets, the native splash output in `ios/`/`android/`, and docs/tests that mention it.

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && find assets -maxdepth 3 | head -50 && file assets/images/logo.png assets/images/icon.png 2>/dev/null && ls 

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && find ios android -path '*/build' -prune -o -path '*/Pods' -prune -o -path '*/.cxx' -prune -o \\( -iname '*s

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -rn -iE \"splash|launch-screen|LaunchScreen|login-welcome|LoginWelcome|atlas.?pulse|intro|заставк|запуск\" CO

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -n \"\" docs/design/login-launch-transition.md","description":"Read launch transition design doc"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -n \"\" docs/design/car-particle-replay.md && sed -n 40,60p docs/design/inventory.md","description":"Read car

Checking native splash outputs, tests, Argent flows and git history.

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && cat ios/ACE/SplashScreen.storyboard | grep -nE \"image|color|constraint|imageView|contentMode|backgroundCol

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/android/app/src/main/res && cat values/styles.xml values/colors.xml values-night/colors.xml; file drawable-*/s

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && find . -path ./node_modules -prune -o -path ./mobile/node_modules -prune -o \\( -name '*.yaml' -o -name '*.yml' \\

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -rln --include=*.test.* --include=*.yaml --include=*.yml -E \"launch|LaunchScreen|login-welcome|atlas|squares

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && grep -n \"\" src/components/atlas-pulse/squares.test.ts | head -216","description":"Read squares tests"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -rlE \"launch-overlay|launch-content|LaunchScreen|login-welcome|SplashScreen|ace-logo|atlas-pulse\" mobile/sr

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && git log --oneline --follow -- mobile/src/components/launch-screen.tsx | head -20; echo ---; git log --oneline -- m

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -rn \"useLaunchComplete\\|launch-complete\\|LaunchScreen\" --include=*.ts --include=*.tsx . ; grep

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"\" whats-new/use-whats-new.native.ts notifications/use-register-push.ios.ts 2>/dev/null | hea

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -rln \"entering=\\|FadeIn\\|reveal\" --include=*.tsx dashboard app components/app-tabs 2>/dev/null

- `Read` {"file_path":"~/Desktop/work/ace-autopark/mobile/android/app/src/main/res/drawable-mdpi/splashscreen_logo.png"}

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -n \"reveal\\|FadeIn\\|entering\" dashboard/screen.tsx dashboard/context.tsx | head -20; cd .. && 

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile && file ios/ACE/Images.xcassets/SplashScreenLogo.imageset/*.png assets/images/splash-icon.png assets/images/lo

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/node_modules && for p in expo expo-splash-screen react-native react-native-reanimated react-native-worklets @s

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && cat mobile/babel.config.cjs; grep -n -i \"memo\\|compiler\" docs/adr/0017-ekran-papkoy-stili-v-module.md | head","

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark && grep -n -iE \"эмблем|корона|словесн|частиц|вступлен\" CONTEXT.md | head -12","description":"Find launch-related gl

- `Bash` {"command":"cd ~/Desktop/work/ace-autopark/mobile/src && grep -rn \"useFonts\\|Font.loadAsync\" . | head -5; echo \"fonts-check-done\"","description":"Check whe

## ACE opening animation: "launch intro" (`LaunchScreen` plus `LoginWelcome` in launch mode)

**Summary.** On a cold start the native splash shows the ACE emblem (200×200 pt on black). A Skia canvas then draws the same picture, and the native splash is hidden with no fade. A gold drop falls into the centre, and a growing circle wipes the emblem away from the middle out, showing gold particles underneath. The particles fly together into a crown made of dots, and the whole black layer fades out over the app that is already mounted under it. It takes about 2.55 s after the native splash goes away.

One thing to know first: the repo is on **Expo 57.0.21 / RN 0.86.3**, not SDK 58 / RN 0.88. Nothing here was checked against 58.

### Candidates found
| Animation | Runs at launch? |
|---|---|
| `LaunchScreen` → `LoginWelcome launch` → `AtlasPulse` (Skia drop, ripple and crown) | **Yes.** This is the one. |
| `ThemeRipple` (`src/theme/ripple.tsx`): a circle reveal over a snapshot when the theme changes | No. It is the closest relative of your "circle hole" (same luminance-mask trick). |
| Car drive replay (`use-car-replay.ts`), on long press on the login screen | No. Login screen only. |
| Dashboard card reveal, notifications-intro, whats-new modals | No. Ordinary screens. |

---

### 1. Files and where it is mounted
Main files (all under `~/Desktop/work/ace-autopark/mobile/`):
- `src/app/_layout.tsx`: `preventAutoHideAsync` and `setOptions({fade:false})` at module load (lines 26–27). `<LaunchScreen>` wraps everything at lines 52–61. Provider order: GestureHandlerRootView > ThemeProvider > PersistQueryClientProvider > SessionProvider > AssistantProvider > **LaunchScreen** > ThemeRipple/Routes, AppToaster, OfflineStrip.
- `src/components/launch-screen.tsx`: the overlay, input blocking, the 350 ms fade-out, and the `useLaunchComplete()` context.
- `src/components/login-welcome.tsx`: the same component is the intro (`launch` prop) and the login screen. It calls `SplashScreen.hide()` and runs the timeline.
- `src/components/atlas-pulse/index.tsx`: the Skia drawing (two `Canvas`, `Atlas` sprites, logo `Image` under a `Mask`, drop, glow, rings). `index.web.tsx` is a Canvas2D copy for web.
- `src/components/atlas-pulse/squares.ts`: `makeScene` geometry, `waterReveal`, `waterDisplacement`, `mixPoint`, `carTransform`.
- `src/components/atlas-pulse/place.ts`: per-frame sprite placement worklets.
- `src/components/atlas-pulse/ripple-mask.tsx`: white rectangle plus black circle used as the mask.
- `src/components/atlas-pulse/crown.ts` (56×36 pixel mask) and `wordmark.ts` (108×30): baked brand data.
- `src/components/atlas-pulse/use-car-replay.ts`: exports `WATER_DURATION = 1600`. The rest is the login-only replay, but it is still called in launch mode.
- `src/app/login.tsx:10`: `active = useLaunchComplete()`, so the login screen's buttons appear only after the intro.
- Design doc: `~/Desktop/work/ace-autopark/docs/design/login-launch-transition.md` (the owner's spec). Replay doc: `docs/design/car-particle-replay.md`. Glossary terms are in `CONTEXT.md:11–22`.

### 2. What it looks like, step by step
Background `#000` the whole time (`colors.black`), status bar light. Scene centre = window centre (`makeScene(w, h, h/2)`). Times are from `SplashScreen.hide()`.

| t (ms) | What happens | Constants |
|---|---|---|
| before 0 | Native splash: `logo.png` 200 pt, centred, black | `app.json:39–47` |
| 0 | Splash removed with no fade. Skia draws the identical logo (`logoSize = min(200, w-24, …)`, centred). Nothing jumps. | `login-welcome.tsx:155` |
| 0–240 | **Drop**: gold oval 6×14, opacity 0.6, colour `#C9A227`, falls 130 pt to the centre (`y = centerY − 130·(1−f²) − 7`, ease-in) | `index.tsx:126–132`, `DROP_PROGRESS = 0.15` |
| ~112–368 | **Impact glow**: circle r=28, BlurMask 16, `#C9A227`, opacity peaks at 0.22 when water=0.15 | `index.tsx:123–125, 173` |
| 240–1600 | **Ripple**: the front radius grows linearly to the far screen corner. The logo is erased inside the circle (luminance mask). Particles appear behind the front and are pushed outward: `sin(age·π)·e^(−1.3·age)·36` px, wavelength `RIPPLE = 64`. Three rings: 8 px blurred (12) `#E2CB7A` plus 1.5 px `#C9A227` at the front, a 1.5 px trail at front−0.08 (opacity 0.65), a 0.8 px echo at front−0.18 (opacity 0.4). The ring group's opacity is `sin(reveal·π)^0.65 · 0.38` | `index.tsx:117–122, 177–214`, `squares.ts:265–276` |
| 1600–2200 | **Morph**: 1252 particles go from scattered grid cells into the **crown**, 600 ms, `Easing.bezier(0.23, 1, 0.32, 1)`. Crown width = `logoSize·0.95`, particle ≈ 1.76 pt. Colour: every 3rd particle `#F0E4B8`, the rest `#C9A227` | `login-welcome.tsx:163–169`, `squares.ts:51–58` |
| 2200 | `complete()` → overlay unmounts with `FadeOut` **350 ms**, same bezier, `ReduceMotion.Never` | `launch-screen.tsx:18–24` |
| ~2550 | Fade finished → app gets touches and accessibility. If logged out, the login screen's footer slides in (250 ms, translateY 12→0) and its 3200 ms background pulse starts | `login-welcome.tsx:137, 143` |

- **Grid colours:** each cell picks a palette index from 0 to 6. Indices 0–2 are transparent and filtered out; 3–4 are `#E2CB7A`, 5 is `#C9A227`, 6 is `#F0E4B8` (`index.tsx:47–55`).
- **Grid cell size:** during the intro the background grid cells are tiny: `side·0.16·0.45·focus`, about 0.4 pt or less on a 390 pt screen (my calculation from `place.ts:71–73`). What you actually see is mostly the 1252 crown particles.
- **Seamless finish when logged out:** under the overlay, the login route mounts its own `LoginWelcome` with water=1 and morph=1. It already shows the finished crown in the same place, so the cross-fade looks continuous. When logged in, the overlay fades over the dashboard.

### 3. Mechanism
- **Libraries (installed versions):**
  - `@shopify/react-native-skia` 2.6.2: `Canvas`, `Atlas`, `useRSXformBuffer`, `useTexture`, `notifyChange`, `Mask`, `BlurMask`, `useImage`.
  - `react-native-reanimated` 4.5.1: `withTiming`, `withDelay`, `useAnimatedReaction`, `useDerivedValue`, `FadeOut` exiting, `useReducedMotion`.
  - `react-native-worklets` 0.10.1: `scheduleOnRN`.
  - `expo-splash-screen` 57.0.8, `expo-status-bar`.
  - Not used: Lottie, Rive, video.
- **Native splash config:** `app.json:38–48` sets `backgroundColor #000000`, `image ./assets/images/logo.png`, `imageWidth 200`, and dark mode also `#000000`.
  - iOS: `ios/ACE/SplashScreen.storyboard`, a 200×200 centred image view.
  - Android: `res/values/styles.xml` uses `Theme.App.SplashScreen` with `windowSplashScreenAnimatedIcon` and `icon_preferred`, drawable 288–1152 px, registered in `MainActivity.kt:21`.
- **Hand-off:**
  1. `preventAutoHideAsync()` plus `setOptions({ fade: false })` run at module load.
  2. Skia signals `onReady` once both the `useImage(logo)` image and the 1×1 white texture exist (`index.tsx:81–87`).
  3. When `ready && artworkReady`, two `requestAnimationFrame`s pass, then `SplashScreen.hide()` is called and the timeline starts (`login-welcome.tsx:147–179`).
  4. The canvas mounts only after `onLayout` gives a non-zero size (`login-welcome.tsx:218`), so layout is also a gate.
- **What it waits for:** only the session (`src/api/session.tsx:41–63`):
  - no token → ready immediately;
  - token plus a cached user → ready immediately (the `/api/me` refresh continues in the background);
  - token but no cached user → waits for `/api/me`, which only gives up after the 90 s timeout in `src/api/client.ts:78`.
  - No fonts are loaded (no `useFonts`). No query or data prefetch is awaited.
- **End trigger:** the morph's `withTiming` callback → `scheduleOnRN(complete)` → `setVisible(false)`. The `FadeOut.withCallback` (a worklet) → `scheduleOnRN(setComplete, true)`. The doc says this fixed a "synchronously call a Remote Function" crash in iOS Release.
- **Unmount:** only the overlay `Animated.View` unmounts (exiting animation). The `LaunchScreen` wrapper and its context stay mounted for the app's life, so returning from the background never replays the intro.

### 4. Assets
- `~/Desktop/work/ace-autopark/mobile/assets/images/logo.png`: 1024×1024 RGBA PNG on transparent. It is the full ACE emblem: crown, chequered ring, "AUTO COMMUNITY ENTERPRISE" and "ACE". It is used by the native splash, the Skia `useImage`, and `LoginLoading`.
- `crown.ts` / `wordmark.ts`: baked pixel masks taken from `assets/images/ace-emblem.svg` (no SVG parsing at runtime). The crown is cut from SVG region x232, y274, 548×348, scaled down to 56×36.
- Generated native copies: iOS `SplashScreenLogo.imageset` (200/400/600 px), Android `drawable-*/splashscreen_logo.png`.
- `splash-icon.png` and `logo-glow.png` exist but are not used.

### 5. Accessibility and edge cases
- **Reduce Motion:** `useReducedMotion()` (read once, not live).
  - No drop, ripple or morph: `water` and `morph` jump to 1, and `complete` fires after 150 ms (`login-welcome.tsx:156–161`).
  - Rings, glow and drop opacity are 0, and grid sprites get size 0.
  - The overlay fade is shortened to 150 ms but still plays (`ReduceMotion.Never`).
- **Input and screen readers during the intro:** `launch-content` has `pointerEvents="none"`, `accessibilityElementsHidden` and `importantForAccessibility="no-hide-descendants"` until the fade finishes (`launch-screen.tsx:28–34`). The logo `Pressable` is disabled in launch mode.
- **Deep link on cold start:** nothing specific. The linked screen mounts under the overlay, and `Routes` shows a static `LoginLoading` logo until the session is ready. `unstable_settings.anchor = "(tabs)"`.
  - Not verified: native-presented sheets and modals (formSheet, modal, fullScreenModal) opened during the intro probably draw above the JS overlay on iOS. `useWhatsNew` pushes `/whats-new` as soon as the session and navigation are ready and does not wait for `useLaunchComplete`, so the same overlap can happen there.
- **Dark mode:** not handled, because nothing changes. The splash and the overlay are black in both modes, with the gold palette hard-coded (`hex.login`). In light mode the black overlay fades out over a light app.
- **Android:**
  - Performance shortcuts: transparent grid cells are filtered out (`index.tsx:74`); the grid uses one loop per frame (`place.ts:49`); a particle-step search avoids streaks on Pixel 6a (`squares.ts:82`).
  - The native icon uses the Android 12 splash API, which crops the icon to a circle. Whether the native→Skia hand-off is visually identical on Android was **not verified**: the doc only records iOS Release checks.
- **Failure modes:**
  - No fallback timer. If `useImage` never loads or the layout stays 0×0, the native splash never hides.
  - A slow `/api/me` (token, no cached user) keeps the native splash up for as long as the request takes.

### 6. Porting
- **Already in your app:** Skia, Reanimated 4, worklets. `expo-splash-screen` and `expo-status-bar` are probably present; check.
- **Needed only if you copy `LoginWelcome` whole:** `react-native-gesture-handler`, `react-native-svg` (bottom shade), `expo-symbols`, `expo-image`, `react-native-pulsar` (`useCarReplay` → `useEngineRev`, and `haptic`), `react-native-safe-area-context`. The launch path itself needs none of them. A trimmed copy can pass constant shared values: `drive=-1`, `lift=1`, `opacity=1`, `progress=0`.
- **ACE-specific things to replace:**
  - `logo.png`, `crown.ts` and `wordmark.ts` (you need your own pixel mask for the shape the particles form).
  - Colours in `hex.login`. Note that `src/theme/hex.ts:1` imports a **server** file (`../../../src/domain/fleet/car-model.ts`), so inline the four hex values instead.
  - `useSession().ready`: swap in your own readiness flag.
  - The `@/` alias, `Text`, `haptic`, `radius`, `PRESSED_OPACITY`, the Telegram footer, and the Russian accessibility labels.
- **Hidden requirement: React Compiler.**
  - `app.json` has `experiments.reactCompiler: true`, and ADR-0017 bans manual `useMemo`/`useCallback`.
  - `LaunchScreen` creates `onComplete` and `launch` on every render, and `makeScene` returns a new object on every render.
  - Without the compiler, any re-render of `LaunchScreen` during the intro changes `complete`. That is likely, because `SessionProvider` sets the fresh user mid-intro. The effect cleanup then cancels `water` and `morph`, and `started.current` blocks a restart, so the overlay would get stuck.
  - This is my reading of the code, not something I ran. Either enable the compiler or memoize those values.
- **Difference from your current intro:** in ACE the circle cuts a hole only in the **logo**, not in the overlay. The overlay keeps its black background, and the app appears through the final 350 ms fade, not through the hole. To keep "opening over the navigator", put the `RippleMask` around the overlay background instead.

### 7. Key lines (verbatim)
`src/app/_layout.tsx`
```tsx
25 restoreScheme();
26 void SplashScreen.preventAutoHideAsync();
27 SplashScreen.setOptions({ fade: false });
```
`src/components/launch-screen.tsx`
```tsx
12   const { ready } = useSession();
13   const reduced = useReducedMotion();
14   const [visible, setVisible] = useState(true);
15   const [complete, setComplete] = useState(false);
16   const onComplete = () => setVisible(false);
17   const launch = { ready, onComplete };
18   const fadeOut = FadeOut.duration(reduced ? 150 : 350)
19     .easing(Easing.bezier(0.23, 1, 0.32, 1))
20     .reduceMotion(ReduceMotion.Never)
21     .withCallback((finished) => {
22       "worklet";
23       if (finished) scheduleOnRN(setComplete, true);
24     });
...
37         {visible && (
38           <Animated.View testID="launch-overlay" style={StyleSheet.absoluteFill} exiting={fadeOut}>
39             <LoginWelcome launch={launch} />
40           </Animated.View>
41         )}
```
`src/components/login-welcome.tsx`
```tsx
148     if (!ready || !complete || !artworkReady || started.current) return;
149     let frame = 0;
150     let timer: ReturnType<typeof setTimeout>;
151     // why: Два кадра дают UI-потоку подготовить текстуру и нарисовать логотип до скрытия splash.
152     frame = requestAnimationFrame(() => {
153       frame = requestAnimationFrame(() => {
154         started.current = true;
155         SplashScreen.hide();
156         if (reduced) {
157           water.set(1);
158           morph.set(1);
159           timer = setTimeout(complete, 150);
160           return;
161         }
162         water.set(withTiming(1, { duration: WATER_DURATION, easing: Easing.linear }));
163         morph.set(
164           withDelay(
165             WATER_DURATION,
166             withTiming(1, { duration: 600, easing: easeOut }, (finished) => {
167               if (finished) scheduleOnRN(complete);
168             }),
169           ),
170         );
```
`src/components/atlas-pulse/index.tsx`
```tsx
81   useAnimatedReaction(
82     () => Boolean(solid && texture.get()),
83     (ready, previous) => {
84       if (ready && !previous) scheduleOnRN(onReady);
85     },
86     [solid, onReady],
87   );
...
117   const rippleRadius = useDerivedValue(() => waterReveal(water.get()) * radius);
118   const trailRadius = useDerivedValue(() => Math.max(0, waterReveal(water.get()) - 0.08) * radius);
119   const echoRadius = useDerivedValue(() => Math.max(0, waterReveal(water.get()) - 0.18) * radius);
120   const rippleOpacity = useDerivedValue(() =>
121     reduced ? 0 : Math.pow(Math.sin(waterReveal(water.get()) * Math.PI), 0.65) * 0.38,
122   );
...
156           {showLogo && (
157             <Mask
158               mode="luminance"
159               mask={
160                 <RippleMask width={width} height={height} centerY={centerY} radius={rippleRadius} />
161               }
162             >
163               <Image
164                 image={solid}
165                 x={(width - logoSize) / 2}
166                 y={centerY - logoSize / 2}
167                 width={logoSize}
168                 height={logoSize}
169                 fit="contain"
170               />
171             </Mask>
```
`src/components/atlas-pulse/ripple-mask.tsx`
```tsx
9       <Rect x={0} y={0} width={width} height={height} color="white" />
10      <Circle cx={width / 2} cy={centerY} r={radius} color="black" />
```
`src/components/atlas-pulse/squares.ts`
```ts
265 export function waterReveal(progress: number) {
266   "worklet";
267   return Math.max(0, Math.min(1, (progress - DROP_PROGRESS) / REVEAL_SPAN));
268 }
```

### 8. Tests
- `src/components/atlas-pulse/squares.test.ts` runs with `node --test` (`package.json:88`), no Jest. Six tests cover:
  - scene geometry at four window sizes;
  - no streaks in the particle scatter;
  - `waterReveal` and `waterDisplacement` going to zero at the ends;
  - hidden before the wave, settled after it;
  - `placeGrid` fast path matching the full calculation;
  - `carTransform`.
- There are **no** component tests for `LaunchScreen` or `LoginWelcome`, and **no** Argent e2e YAML in the repo. `.argent/recordings` holds only mp4/png files.
- The `testID`s `launch-overlay`, `launch-content`, `ace-logo` and `telegram-login` exist and are ready for an e2e test.
- Manual checks are recorded in `login-launch-transition.md:80–100`: iOS Release via Argent and a browser. No physical device, and no Android run.

---

I only read code and did not run anything. I did not look at frames from the recordings. Behaviour on Android hardware, on SDK 58, and with native modals during the intro is unverified. The biggest porting risk is that this code depends on React Compiler memoization.
