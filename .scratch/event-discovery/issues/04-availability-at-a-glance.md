# 04: See Availability at a glance

**What to build:** Each Event card shows how booked the Event is: a fill bar and one short label. The user sees without a tap whether seats are left.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] One pure function returns the Availability of an Event: seats left, Full, or unknown.
- [ ] Jest covers: Booked below Capacity, Booked equal to Capacity (Full), Booked above Capacity (Full, `evt_87`), Booked `null` (unknown), Capacity 0 (unknown).
- [ ] The card shows a fill bar for Booked against Capacity. The bar never overflows.
- [ ] The card shows one label in `testID="event-card-<id>-availability"`: "Cancelled" or "Past" for those Statuses; otherwise "Full" or "N seats left".
- [ ] An Event with unknown Availability shows no bar and no seat label.
- [ ] The bar has an accessibility label that says the same as the text.
- [ ] The label does not rely on colour alone.
- [ ] Argent test `qa-events-availability`: the label of `evt_777` equals "Past". It passes twice on iOS and twice on Android.
- [ ] The list cannot reach a far-future Event before tickets 06 and 10. Ticket 06 checks "N seats left" on `evt_1000`; ticket 10 checks "Full" on `evt_504`.
