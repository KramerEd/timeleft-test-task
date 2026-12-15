# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

- **End user:** a person who browses, searches and opens Events before they book a seat. Source: `GLOSSARY.md`.
- **Judge of this build:** a Timeleft reviewer who reads the repository and runs the app as a test task. Confirmed by the owner on 2026-12-14: the reviewer values engineering first.

## Product Purpose

Event discovery for the Timeleft app: browse the Feed, narrow it by Status, Event type, City and search, open one Event, share it. Success for this build: the reviewer sees authored product design that stays native on iOS and Android.

## Operating Context

- One Feed of about 1,200 Events in 15 Cities. Five Event types: dinner, drink, run, brunch, Other.
- The app is an Expo native build (CNG). It does not run in Expo Go.
- Argent end-to-end tests and Jest tests cover the current behaviour and rely on the test IDs.

## Capabilities and Constraints

- Screens: Events screen (search, Summary, filters, list), Event screen (details, share), intro animation.
- Behaviour, test IDs and glossary terms stay through any redesign. Nothing visual is fixed, including the tab bar with one tab (owner, 2026-12-14).
- Booking is not part of this product.
- The app name stays `timeleft-test-task`. The icon is the original mark of the spec `.scratch/the-invitation/spec.md` (owner, 2026-12-14).

## Brand Commitments

- The look must sit close to the real Timeleft app, without its logo or assets (owner, 2026-12-14).
- Restraint: no decoration, heavy motion or custom controls that fight the platform (owner, 2026-12-14).
- The owner confirmed the palette of the spec `.scratch/the-invitation/spec.md` on 2026-12-14.

## Evidence on Hand

- The live Feed at the URL in the events hook.
- Screens of the current build: `.scratch/event-discovery/evidence/`.
- No Timeleft brand assets are in the repository. Do not fabricate them.

## Product Principles

1. The list is the product: an Event must be told apart by when and where at a glance.
2. Platform first: a system control beats a custom one unless the custom one carries meaning.
3. Every state has an answer: loading, error, stale, empty, incomplete.
4. Restraint is the brand: each visual element must carry information.

## Accessibility & Inclusion

Screen reader labels and reduced motion already work and must keep working. Text must scale with the system text size.
