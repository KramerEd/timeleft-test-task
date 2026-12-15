---
version: 1
slug: "components-eventlist-tsx"
primary_target: "components/EventList.tsx"
related_targets: ["components/EventCard.tsx","components/EventDetails.tsx","components/FilterSheet.tsx","components/Intro.tsx"]
---

# Surface brief: Events screen, Event screen, filter sheet, intro

Scope: every screen of the app. Visitor mode: Operate. Platform: adaptive (native iOS and Android).

Audience and job: a person picks an evening; a Timeleft reviewer judges restraint and engineering. Task: find an Event by day and place, open it, share it. Content: the live Feed. Constraints: behaviour, test IDs and glossary terms stay; the full decisions are in `.scratch/the-invitation/spec.md`, which wins over the sketch.

## Direction contract

THESIS: Every Event reads as an invitation sentence: what, where, when, and how many seats are taken. It refuses the card feed that leads with a category chip and a progress bar.

OWN-WORLD: Warm paper ground `#F7F3ED`, near-black ink, hairlines, no boxes or shadows. Platform serif for the title, day headers and the sentence; platform sans elsewhere. One pink action colour, only on the Share button and the Live tag. One hue per Event type, only on a 10-point dot. Seats as a row of filled and hollow marks. Dark appearance is warm, never pure black.

STORY: The visitor sees which evenings exist, tells Events apart by place and time in one glance, trusts the app as native, and opens or shares one Event.

FIRST VIEWPORT: Large serif title "Events"; full-width search field; Summary row of five unboxed cells, the selected one underlined in ink; sticky day header "Monday 14 December"; two-line rows, sentence at title size left, time in a fixed tabular cell right, then dot, type name, seat marks, seats label. Native tab bar with one Home tab at the bottom; the Filters button at the bottom right is the primary control. Signature interaction: none authored; system navigation and sheet only, plus the launch intro.

FORM: The Invitation (printed invitation and RSVP card), position 1 of the dealt list, seed:466b26449aa77ad8. Code-led; the chosen sketch `.scratch/the-invitation/sketch-events-screen.html` is the composition and the critique reference.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- The icon of the Filters button.
- Whether the iOS tab bar accessory can run an action; the ticket for the header decides from the SDK 58 docs.
