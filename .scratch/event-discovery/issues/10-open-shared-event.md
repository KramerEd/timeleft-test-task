# 10: Open a shared Event

**What to build:** A friend sends the user a link. The user taps it and the app opens directly on that Event, whether the app was running or not.

**Blocked by:** 08

**Status:** ready-for-agent

- [ ] `timeleft://event/<id>` opens the Event screen for that id when the app is running.
- [ ] The same link opens the Event screen on a cold start.
- [ ] The Event screen loads the Feed by itself and shows a loading state (`event-loading`) until the Event is ready.
- [ ] An unknown id shows "Event not found" (`event-not-found`) with an action that opens the Events screen.
- [ ] After a cold start from a link, Back goes to the Events screen, not out of the app.
- [ ] `timeleft://event/evt_219` opens the first of the two duplicate records.
- [ ] Argent test `qa-event-deeplink`: launch; open `timeleft://event/evt_786` with the `open-url` tool; `event-screen` is visible, `event-location` contains "Zürich" and `event-availability` matches `^\d+ seats left$`; go back; `events-screen` is visible. Open `timeleft://event/evt_504`; `event-availability` equals "Full". Open `timeleft://event/nope`; `event-not-found` is visible. It passes twice on iOS and twice on Android.
- [ ] Check the cold start by hand through Argent on each platform: stop the app, open the link, confirm the Event screen. Report the result in the ticket comments.
