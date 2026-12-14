# Before and after

Two versions of the same app, with the same ten user stories and the same live Feed.

- **Before:** `main` at `7f4ed89` (14 December 2026, 16:02). Everything worked; the look was the Expo template.
- **After:** the final app code, `b4531cf`.

Every screenshot comes from a release build: iPhone 17 Pro simulator (iOS 26.5) and Pixel 8 emulator (API 36). The iOS "after" images of the list, the Event and the filter sheet were captured two commits earlier (`37a483a`); the only change since is the refresh spinner, which they do not show.

A design critique of the first version (Nielsen's heuristics, 24 of 40) named the problems below. The redesign, "The Invitation", answers them. The spec is in [`.scratch/the-invitation/spec.md`](../../.scratch/the-invitation/spec.md).

## Events screen

| Before | After | After, dark |
| --- | --- | --- |
| ![Before: rows lead with the Event type, a blue fill bar, a tab bar with one tab](before-ios-list-light.png) | ![After: rows lead with the place, grouped by day, seat marks](after-ios-list-light.png) | ![After, dark appearance](after-ios-list-dark.png) |

| Problem | Decision | Result |
| --- | --- | --- |
| Rows led with the Event type. Six words repeat down the list, so no row stands out. | Lead with what differs: "Dinner in Chamberí, Madrid". | A user scans places, not types. |
| The date sat in every row. | Group by day; the row shows only the time, in a fixed column. | Fewer words per row, and the days are visible. |
| A fill bar showed a ratio, not seats. | One mark per seat, filled for booked, with "6 seats left" in words. | The count and the proportion read together. Colour is never the only signal. |
| Five boxed counters and a Filters button outweighed the content. | The Summary became a quiet row of counts. Filters moved to one floating button with a count of active filters. | The first Event sits higher on the screen. |
| A tab bar with one tab. | Removed. The app has one destination. | A row more of content; no dead control. |
| No identity: system blue on white. | A warm paper background, a serif for names, one accent colour, and a colour dot per Event type. | The app has a voice of its own. Text contrast is checked by a Jest test. |

## Event screen

| Before | After | After, dark |
| --- | --- | --- |
| ![Before: a few lines of text at the top and a text link to share](before-ios-event-light.png) | ![After: the invitation, with When, Seats and a Share button](after-ios-event-light.png) | ![After, dark appearance](after-ios-event-dark.png) |

| Problem | Decision | Result |
| --- | --- | --- |
| The screen was a list row, repeated. | Lay it out as an invitation: what and where as the title, then When and Seats. | The screen answers "what, where, when, is there room". |
| Share was a text link in the middle. | A full-width button at the bottom, in thumb reach. | The one action of the screen is the easiest target. |
| "Upcoming" was shown as a bare word. | The Status shows only when it changes what a user can do (Past, Cancelled, Live). | Less noise on the common case. |

Known limit: the middle of the screen is empty. The Feed has no description, host or image to put there.

## Filter sheet

| Before | After |
| --- | --- |
| ![Before: a hand-made sheet with all cities as chips](before-ios-filters-light.png) | ![After: a native sheet with sort order first and a list of cities](after-ios-filters-light.png) |

| Problem | Decision | Result |
| --- | --- | --- |
| A hand-made sheet: no drag, no system look. | A form-sheet route of the native stack. | Drag to close, the system grabber, the right behaviour on both platforms. |
| Fourteen City chips in a wrap. | A list, one City per row, with a check mark. | Alphabetical order is readable; the list grows with the Feed. |
| The sort order sat under the cities. | Sort order first. | The most used control needs no scroll. |

## Empty state and large text

| Before | After, at a large accessibility text size |
| --- | --- |
| ![Before: empty search result](before-ios-empty-light.png) | ![After: empty search result at a large text size](after-ios-empty-largetext.png) |

The empty state names the cause and offers the one action that fixes it. The layout holds at a large accessibility text size: rows wrap, nothing is cut.

## Android

| Before | After | After, dark |
| --- | --- | --- |
| ![Before, Android](before-android-list-light.png) | ![After, Android](after-android-list-light.png) | ![After, Android, dark](after-android-list-dark.png) |

| Before | After | Filters, after |
| --- | --- | --- |
| ![Before, Android Event screen](before-android-event-light.png) | ![After, Android Event screen](after-android-event-light.png) | ![After, Android filter sheet](after-android-filters-light.png) |

## App icon

| Before | After |
| --- | --- |
| <img src="before-icon.png" width="120" alt="Before: the Expo template icon"> | <img src="../../assets/images/icon.png" width="120" alt="After: the app icon"> |

## How it was checked

- Jest: 142 tests, with the contrast of every colour token.
- Argent e2e: 14 tests, twice on iOS and twice on Android, on release builds of `b4531cf`.
- The same critique on the final app: 30 of 40. One reviewer gave both scores and knew the first, so the number shows a direction only.

What the critique still finds: the empty middle of the Event screen, a filters button that can cover the seats label of the row under it, and a list that does not name the active sort order.
