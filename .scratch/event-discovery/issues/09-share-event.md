# 09: Share an Event

**What to build:** On the Event screen the user taps Share and the system share sheet opens with a short message and a link to that Event.

**Blocked by:** 08

**Status:** ready-for-agent

- [ ] The Event screen has a Share button (`share-button`).
- [ ] The link is `timeleft://event/<id>`, built with the Expo linking helper.
- [ ] One pure function builds the message from an Event: Event type, Zone, City and Event time. Jest covers a complete Event and an Incomplete Event.
- [ ] The app uses the React Native `Share` API. A dismissed sheet shows no error.
- [ ] Argent test `qa-event-share`: open `evt_777`, tap `share-button`, then prove that the share sheet opened. First check in a scratch test, on iOS and on Android, that the runner can read the system sheet.
- [ ] If the runner cannot read the system sheet on a platform, do not fake the check there. Keep the test up to the tap, state the limit in the README, and rely on the Jest test for the message.
