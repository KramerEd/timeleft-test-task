# 04: Day groups, the invitation row and seat marks

**What to build:** The list groups Events by day. Each row is an invitation sentence with the time in a fixed cell at the right. Seat marks replace the fill bar. The chosen sketch shows this screen.

**Blocked by:** 01, 03, and issue #37 of the first spec

**Status:** ready-for-agent

- [ ] With the sort order soonest or latest, the list has a day header per calendar date of the Event time on the wall clock in its City. The device time zone does not move an Event to another day.
- [ ] A day header reads "Monday 14 December". It adds the year when the year is not the current one, and a "Today" tag when its date equals the device date. Headers stick while their day scrolls.
- [ ] Events with no Event time form a last section, "Date TBA".
- [ ] The sort order "Most seats left" shows no day headers; each row shows its date on the second line.
- [ ] Row line 1: "<Event type> in <Zone>, <City>" in the display style, with "in" in secondary text, and the time in a fixed right cell. An Incomplete Event keeps "Location TBA" and "Date TBA".
- [ ] Row line 2: the Event type mark in its hue, the Event type name, the seat marks, the Availability label ("15 seats left", "Full", "Past", "Cancelled").
- [ ] Seat marks follow the spec, section Seat marks: at most 10 marks, scaled above a Capacity of 10, at least one hollow mark unless Full, at least one filled mark when Booked is above zero. They show only where the fill bar showed. The element keeps the id and accessibility label of the fill bar.
- [ ] A row is one accessibility element with the sentence it has today. The row ids `event-card-<id>` and their sub-ids stay.
- [ ] The list keeps FlashList; day headers are items of a second type.
- [ ] Jest covers day grouping (23:30 and 00:15 fall in two groups, no Event time goes last), the day header label, the invitation sentence, and the seat marks (Capacity 10, above 10, Booked zero, Full, one seat left at a large Capacity, unknown Availability).
- [ ] The assertion on `event-card-evt_777-date` in the Argent tests is edited to the new text. The eleven Argent tests in `.argent/e2e` pass twice on iOS and twice on Android. No test ID changes.
- [ ] Evidence in the pull request: iOS and Android screenshots, before and after, light and dark, plus one at a large text size.
