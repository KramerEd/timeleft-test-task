# 05: The Event screen as one invitation

**What to build:** The Event screen reads as one invitation: what, where, when and the seats. The Share button is a pill at the bottom, the same on both platforms.

**Blocked by:** 01, 04

**Status:** ready-for-agent

- [ ] Top to bottom: the Event type mark with its name and a Status tag; the invitation sentence in the large display style, with Country; the full date and time ("Monday 14 December 2026 at 19:00"); seat marks at a larger size; "9 of 12 booked" and the Availability label.
- [ ] The Share button (`share-button`) is a full-width pill in the action colour with ink text, fixed above the bottom safe area, at least 44 points (48 dp) tall.
- [ ] Status: Upcoming has no tag. Live has a filled tag in the action colour. Past uses secondary text and shows no seat marks. Cancelled has a tag and a struck-through sentence.
- [ ] Loading, error and not-found states use the tokens. "Browse events" is ink with an underline.
- [ ] The ids `event-type`, `event-location`, `event-date`, `event-status`, `event-bar`, `event-booked`, `event-availability` stay, and `event-location` still contains the City.
- [ ] The screen scrolls at a large text size and the Share button does not cover content.
- [ ] The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
