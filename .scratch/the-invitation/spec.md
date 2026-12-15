# Spec: The Invitation (redesign)

**Status:** ready-for-agent

Terms in capitals come from `GLOSSARY.md`. Product facts come from `PRODUCT.md`. Test rules come from `.argent/README.md`. Read all three before any ticket.

The owner chose this direction on 2026-12-14 from three sketches. The chosen sketch is `sketch-events-screen.html` in this folder. It fixes the arrangement, palette, type and density of the Events screen in the light appearance. Two points of the sketch are superseded by owner decisions of 2026-12-14: the Filters button left the search row, and a native tab bar sits at the bottom (see Navigation and Events screen). Everything the sketch does not show follows this spec.

## Problem Statement

The app works, but it looks like a starter kit. A design critique on 2026-12-14 scored it 24 of 40 and found five problems:

1. The Event card leads with the Event type. There are five Event types and about 1,200 Events, so most cards start with the same word. Zone, City and Event time, which tell Events apart, are small body text.
2. The app has no identity. It uses the template theme and tint, the placeholder icon, and a white splash that flashes into a black app.
3. Controls outweigh content. A tab bar with one tab, and three rows of outlined boxes, sit around the list.
4. The Event screen is five lines in a corner. The Share control differs per platform.
5. The filter sheet is a hand-made modal. It has no grabber, no swipe or tap-outside dismissal, 15 City chips at once, and targets of about 32 points.

A Timeleft reviewer judges this build. The reviewer values engineering first, so the fix must be restraint, not decoration.

## Solution

Every Event reads as an invitation: what, where, when, and how many seats are taken.

- The Events screen groups Events by day. Each row is one sentence ("Dinner in Presqu'île, Lyon") with the time in a fixed cell at the right.
- Seats show as a row of marks: a filled mark is Booked, a hollow mark is free.
- The look sits close to Timeleft: warm paper ground, near-black ink, one pink action colour, a serif for display moments.
- Navigation, sheets, lists and text scaling are the platform's own on iOS and Android.
- Behaviour, test IDs and glossary terms do not change.

## User Stories

1. As a user, I want Events grouped by day, so that I can find an evening that suits me.
2. As a user, I want each row to say what, where and when in one line, so that I can tell Events apart at a glance.
3. As a user, I want the time in the same place on every row, so that my eye can run down one edge.
4. As a user, I want to see how full an Event is as seats, so that I do not have to read a bar.
5. As a user, I want the count of seats left in words, so that the marks are never the only source.
6. As a user, I want each Event type to have its own mark colour, so that I can spot dinners or runs while I scroll.
7. As a user, I want the Event type in text beside its mark, so that colour is never the only signal.
8. As a user, I want the day header to stay visible while I scroll its Events, so that I know which day I am in.
9. As a user, I want the year hidden for Events in the current year, so that dates are short.
10. As a user, I want Events with no Event time in their own last section, so that they do not break the days.
11. As a user, I want a tap on the Home tab to take me to the top of the list, so that I can return fast after a long scroll.
12. As a user, I want the Filters button at the bottom right beside the tab bar, so that I can reach it with my thumb.
13. As a user, I want to see how many filters are active on the Filters button, so that I know why the list is short.
14. As a user, I want the Summary as a quiet row of five Statuses with counts, so that it informs without shouting.
15. As a user, I want the selected Status marked by an underline and weight, so that I can see it without relying on colour.
16. As a user, I want a Status with zero Events shown dimmer, so that I do not tap an empty one by accident.
17. As a user, I want the filter sheet to behave like a system sheet, so that I can swipe it down or tap outside to close it.
18. As a user, I want Cities as a list with a check mark, so that I can read 15 options.
19. As a user, I want every control at least 44 points (48 dp on Android) tall, so that I can hit it with a thumb.
20. As a user, I want the Event screen to read as one invitation, so that I understand the Event in one look.
21. As a user, I want the Share button at the bottom of the Event screen, so that I can reach it with one hand.
22. As a user, I want the Share button to look the same on iOS and Android, so that the app feels like one product.
23. As a user, I want a cancelled Event marked with a tag and a struck-through sentence, so that I cannot miss it.
24. As a user, I want a live Event marked with a filled tag, so that I see it is happening now.
25. As a user, I want a past Event shown dimmer with no seat marks, so that I do not try to join it.
26. As a user with dark mode on, I want a warm dark appearance, so that the app does not glare at night.
27. As a user with large text on, I want all text to scale, so that I can read the app.
28. As a user with a screen reader, I want each row read as one sentence, so that I can browse by swiping.
29. As a user with reduced motion on, I want the intro cut to a short fade, so that the app does not move without need.
30. As a user, I want the splash to have the same ground colour as the app, so that the launch does not flash.
31. As a user, I want an icon that shows what the app is about, so that I can find it on the home screen.
32. As a user, I want loading, error, stale-list and empty states in the same look, so that they do not feel like another app.
33. As a reviewer, I want every colour, type style and spacing value to come from one module, so that I can read the design system in one file.
34. As a reviewer, I want no template file left in the repository, so that I see only authored code.
35. As a reviewer, I want the existing e2e tests to pass with unchanged test IDs, so that I can trust the redesign did not change behaviour.
36. As a reviewer, I want before and after screenshots per screen and platform, so that I can judge the change without a build.

## Implementation Decisions

### Tokens

- One theme module replaces the template colour file and the template themed components. It exports, per appearance: colours, type styles, a 4-point spacing scale and radii. Components read tokens through one hook. No component holds a colour literal.
- Light appearance, measured on timeleft.com on 2026-12-14: ground `#F7F3ED`, field `#F2EFE9`, ink `#111111`, secondary text `#666362`, hairline `#DED7CA`, action `#FEBFDF` with ink text.
- Dark appearance: ground `#151311`, ink `#F7F3ED`, secondary text `#A8A29A`, hairline `#2E2A26`, action `#FEBFDF` with `#111111` text. The ground is never pure black.
- Event type hues, used only for the Event type mark: dinner `#7A1F3D`, drink `#D9822B`, run `#1F6B4A`, brunch `#3B5BA9`, Other uses secondary text. The dark appearance may lighten them; each must reach 3:1 against the ground.
- Every pair of text colour and ground colour reaches 4.5:1.
- The action colour is for the Share button and the Live tag only. Selection uses ink.

### Type

- Display moments use the platform serif: the screen title, day headers, the invitation sentence. All other text uses the platform sans.
- Read the Expo SDK 58 docs before coding the serif. If React Native cannot select the platform serif on both platforms, bundle one open-licence serif with `expo-font`, which is already installed. Do not use Timeleft's fonts.
- All text follows the system text size. No row has a fixed height.
- Time and counts use tabular figures.

### Navigation

- The tab bar stays, with one tab. The owner decided this on 2026-12-14, against the critique. It is the platform's native tab bar: Liquid Glass on iOS, a Material navigation bar on Android. The template tab bar goes.
- The tab has a home icon and the label "Events". A tap on it scrolls the list to the top.
- The Event screen pushes over the tabs; it shows no tab bar.
- A cold start from `timeleft://event/<id>` still puts the Events screen under the Event screen.
- iOS uses a large title that collapses on scroll. Android uses a top app bar. Back is the system's on both.

### Events screen

- Order from the top: title, the search field at full width, the Summary row, the list, the tab bar. The Filters button sits at the bottom right.
- On iOS the Filters button is the separate round button at the right of the native Liquid Glass tab bar. A tap opens the filter sheet; it never shows an empty screen. Read the Expo SDK 58 docs for native tabs and for the native glass API before coding; do not draw the glass by hand. An iOS version without Liquid Glass gets the system look of that version.
- On Android the Filters button is a Material floating action button at the bottom right, above the navigation bar.
- On both platforms the button is at least 44 points (48 dp), shows the count of active filters as a badge, and keeps the test ID `filters-button` and the accessibility label `Filters, N active`.
- The list has a bottom inset, so the button never covers the last row.
- The Summary row has five equal cells: All, Upcoming, Live, Past, Cancelled. Each cell has the label over the count and no box. The selected cell has a 2-point ink underline and semibold text. A cell with a count of zero uses secondary text and stays tappable.
- The list groups Events by day when the sort order is soonest or latest. A day is the calendar date of the Event time on the wall clock in its City.
- A day header reads "Monday 14 December". It adds the year when the year is not the current one. It adds a small "Today" tag when its date equals the date on the device. Headers stick while their day scrolls.
- Events with no Event time form a last section, "Date TBA".
- The sort order "Most seats left" shows no day headers. Each row then shows its date on the second line.
- The list keeps FlashList. Day headers are list items of a second type.

### Event row

- Line 1: the invitation sentence in serif at title size, and the time in a fixed cell at the right. The sentence is "<Event type> in <Zone>, <City>". The word "in" uses secondary text.
- Line 2: the Event type mark (a 10-point dot in the type hue), the Event type name, the seat marks, and the Availability label ("15 seats left", "Full", "Past", "Cancelled").
- An Incomplete Event keeps the placeholders "Location TBA" and "Date TBA".
- A row is one accessibility element with the same sentence it has now.

### Seat marks

- Seat marks replace the fill bar. They show wherever the fill bar shows today and nowhere else.
- A row has at most 10 marks. With a Capacity of 10 or less there is one mark per seat. Above 10, the marks scale: filled marks = Booked divided by Capacity, times 10, rounded.
- An Event that is not Full shows at least one hollow mark. An Event with Booked above zero shows at least one filled mark.
- The element keeps the test ID and accessibility label of the fill bar.

### Event screen

- One composed block, top to bottom: Event type mark with name and a Status tag; the invitation sentence in serif at large title size, with Country; the full date and time ("Monday 14 December 2026 at 19:00"); seat marks at a larger size; "9 of 12 booked" and the Availability label.
- The Share button is a full-width pill in the action colour, fixed above the bottom safe area. It is the one custom control in the app.
- Status: Upcoming has no tag. Live has a filled tag in the action colour. Past uses secondary text and shows no seat marks. Cancelled has a tag and a struck-through sentence.
- Loading, error and not-found states use the same tokens. The "Browse events" link uses ink with an underline.

### Filter sheet

- The sheet is the platform sheet: a grabber, swipe down to close, tap outside to close. Clear and Done stay.
- Prefer the form sheet of Expo Router with detents. Read the SDK 58 docs first. The filters then pass through a React context. Do not add a state library.
- Event type: one row of chips, each 44 points tall.
- City: a list of rows with a check mark on the selected one. "All" is the first row.
- Sort order: three options in one segmented row.
- A tap still applies at once. All option test IDs stay.

### Intro, splash, icon

- The intro reuses the launch intro of the owner's app ACE (owner, 2026-12-14). It replaces the ring intro. The source is `mobile/src/components/launch-screen.tsx`, `login-welcome.tsx` (launch mode only) and `atlas-pulse/` in the repository `ace-autopark`, with its design note `docs/design/login-launch-transition.md`.
- Sequence, with the timings of the source: the native splash shows the mark; Skia draws the same mark and the splash hides with no fade; a drop falls to the centre (240 ms); a ripple grows to the far corner and wipes the mark, with particles behind its front (to 1600 ms); the particles gather into the mark as dots (600 ms); the overlay fades out over the app (350 ms).
- What changes from the source: the mark is this app's mark, with its own baked dot mask; the overlay uses the ground colour and the particles use ink; the drop and the glow use the action colour. Nothing of the ACE brand, its login screen, its car replay or its haptics comes over.
- Port only the launch path. It needs Skia, Reanimated and Worklets, which are installed, and `expo-splash-screen`. Add no other library.
- The source relies on the React Compiler to keep its callbacks stable. This app does not use it, so memoize the completion callback and the scene. Without that, a render during the intro cancels the animation and the overlay stays.
- The source has no fallback. Add one: if the canvas is not ready after 2 seconds, hide the splash and skip the intro.
- Rules of the current intro that stay: it plays only on a cold start at `/`, not from a link; the app under it is mounted; the test ID `intro` stays on the overlay.
- The source blocks touches and hides the app from screen readers until the fade ends. Keep that; it lasts about 2.5 seconds.
- Reduced motion: no drop, ripple or gathering; the finished mark shows and the overlay fades in 150 ms.
- The source was verified on iOS only, on Expo SDK 57. Verify the hand-off from the native splash on Android, where the system crops the splash icon to a circle.
- The splash background is the light ground colour, with the dark ground for dark mode if the splash plugin supports it in SDK 58.
- The icon is an original mark: a table seen from above, a ring with seat marks around it, one of them hollow. It uses ink on the ground colour. It does not use Timeleft's logo or its "eyes" glyph.
- One SVG source in `assets` produces the icon, the Android adaptive layers, the monochrome layer, the splash image and the favicon.
- The app name stays `timeleft-test-task` (owner, 2026-12-14).

### Copy

- Text the user reads drops the glossary capitals: "Could not load events.", "No events.". Code, comments and tests keep the glossary terms.
- No other copy changes.

### Motion

- The intro is the only authored animation. Screen and sheet transitions are the system's. A pressed row or button dims.

## Testing Decisions

The owner confirmed these seams on 2026-12-14. No new seam is added.

- **A good test** checks what a user or a caller can observe: a returned value, a visible element, a text. It does not check styles, component structure or internal state.
- **Jest on pure domain functions.** New functions and their cases:
  - Day grouping: Events on one wall-clock date share a group; an Event at 23:30 and one at 00:15 fall in two groups; Events with no Event time go last; the device time zone does not move an Event to another day.
  - Day header label: the year shows only when it differs from the current year; "Today" depends on the device date passed in.
  - Invitation sentence: complete Event, missing Zone or City, Event type "Other".
  - Seat marks: Capacity 10, Capacity above 10, Booked zero, Full, one seat left at a large Capacity, unknown Availability.
  - Token contrast: every text and ground pair in both appearances reaches 4.5:1; every Event type hue reaches 3:1.
  - Prior art: `domain/eventTime.test.ts`, `domain/events.test.ts`, `domain/filters.test.ts`.
- **Argent e2e on test IDs.** The eleven tests in `.argent/e2e` must pass on iOS and Android after every ticket. Test IDs do not change. Known edits, each made in the ticket that causes it:
  - The row date assertion (`event-card-evt_777-date` equals "Wed 1 Jan 2025, 07:00") changes, because the row shows the time and the header shows the day.
  - City options may need a scroll in the filter sheet.
  - A test that reads the tab changes when the native tab bar replaces the template one.
- **Visual evidence.** Each pull request carries simulator and emulator screenshots, before and after, in both appearances, plus one at a large text size. There are no screenshot diffs and no component render tests.

## Out of Scope

- Booking, photographs, maps, a second tab.
- Timeleft's logo, fonts and image assets.
- Animation other than the intro.
- Remembering search, Status or filters between launches.
- A tablet layout and the web build.
- The open issues #35, #36, #37 and #38. They keep their own tickets. Issue #37 touches the list key; land it before the day grouping ticket.
- The duplicate reading of the seats label by a screen reader on a row. The e2e tests find the seats element through the accessibility tree, so it stays.

## Further Notes

- Suggested ticket order: tokens and template removal; the native tab bar; Events screen header and Summary row; day grouping and Event row with seat marks; Event screen; filter sheet; intro, splash and icon. Each ticket leaves the app shippable.
- The direction came from an Impeccable design round. Three raises shaped it: the fixed time cell, seats as filled or hollow marks, and one hue per Event type.
- The critique that started this work is in `.impeccable/critique/` on the owner's machine. Its findings are in the Problem Statement.
- Risk the owner accepted with this direction: sentence rows are taller than table rows, so fewer Events fit on one screen.
- The pink action colour is the middle stop of the gradient on Timeleft's sign-up button. The owner confirmed the palette on 2026-12-14.

## Revision 1 (2026-12-14, after a second read of the brief)

The owner asked for a second read of the test brief and for restraint. The brief values "clarity, strong mobile UX, code quality and maintainability" and asks users to "quickly find events". These decisions replace the text above where they differ. The ticket files stay frozen; each changed ticket has a comment on its GitHub issue.

### Launch (replaces "Intro, splash, icon", the intro part; ticket #48)

- The ACE intro is not ported. It holds the screen for about 2.5 seconds and blocks touches, and the user came to browse Events.
- The native splash shows the mark on the ground colour. The app mounts under a cover that shows the same mark in the same place. The cover fades out in 300 ms. That is the whole launch.
- The cover never takes a touch, and the app under it is open to a screen reader from the first frame.
- Reduced motion: no cover.
- The cover keeps the test ID `intro` and plays only on a cold start at `/`.
- The cover is plain views and Reanimated. Skia has no other user, so the package `@shopify/react-native-skia` leaves the app.
- The icon, the splash image and the one SVG source stay as specified.

### Filters button (replaces the iOS part of "Events screen"; ticket #44)

- In Expo Router SDK 58 a native tab trigger selects a route. It has no press action, so the separate round button of the iOS tab bar cannot open a sheet without an empty route behind it.
- The Filters button is one round button at the bottom right on both platforms, above the tab bar, in ink. It adds no library. Size, badge, test ID and accessibility label stay as specified.

### What stays, on purpose

- The native tab bar with one tab (owner, 2026-12-14). It is the lightest tab bar the platform has. The brief starts from the tabs template.
- The Summary row, the day groups, the invitation row, the seat marks, the Event screen and the filter sheet.

### Verification, added to every ticket

- Screenshots before and after on iOS and Android, light and dark.
- One pass at the largest standard text size, one on a small screen (iPhone SE), one with reduced motion, one with the keyboard open on the Events screen.
- The last pull request of the stack carries a review of the whole journey: launch, browse, search, filter, open, share, Back, and the loading, empty, error and Incomplete states.

### Base of the stack

- The stack sits on pull request #40 (this spec) and on the correctness stack #62 to #70, merged into its first branch. The location and Status rules of that stack are the ones the invitation sentence reads.

## Revision 2 (2026-12-14, owner)

- The tab bar goes. The app has one destination, so a tab bar with one tab is navigation with nothing to navigate. This replaces "The native tab bar with one tab" under "What stays" in Revision 1, and ticket #43.
- The Events screen is the first screen of the root stack. The Event screen and the filter sheet stay as they are.
- The Filters button stays at the bottom right, above the bottom safe area.
- The brief starts from the tabs template; the README says why the tabs left.
