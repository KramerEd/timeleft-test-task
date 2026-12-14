# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-aa574b0861bac4fff

## user

Read-only spec review (do not edit files, do not touch devices or port 8081). Repo worktree: ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-a14f399519878f5ef. The change under review is UNCOMMITTED work for GitHub issue #8 "Open an Event" on top of commit 7746b7e. See it with `git -C <worktree> diff 7746b7e` plus the untracked files: `app/event/[id].tsx`, `components/AvailabilityBar.tsx`, `.argent/e2e/qa-event-detail.yaml`.

Spec: run `gh issue view 8 --repo KramerEd/timeleft-test-task` for the acceptance criteria; also `.scratch/event-discovery/spec.md` (section "Event screen") and `GLOSSARY.md`.

Known, accepted deviations (do not report): the Argent test does not tap `status-chip-all` because the Status chips (issue #5) are on a sibling branch; the "Event not found" action and the Share button belong to issues #10 and #9.

Report: (a) requirements the issue asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the spec line for each finding. Under 400 words.

## assistant

- `Bash` {"command":"gh issue view 8 --repo KramerEd/timeleft-test-task; echo ----DIFF; git diff 7746b7e; echo ----UNTRACKED; git status --short; for f in 'app/event/[id

- `Bash` {"command":"sed -n 1,90p domain/events.ts; ls .argent/e2e app app/\\(tabs\\); grep -n \"id:\" .argent/e2e/*.yaml | grep -v qa-event-detail; cat app/\\(tabs\\)/i

**Spec review, issue #8 (uncommitted work on 7746b7e)** — read-only, nothing was run on a device.

**(a) Missing or partial**

- No acceptance criterion is missing. The only partial points are the two accepted deviations.

**(c) Implemented, but looks wrong**

1. **Card part ids may vanish on iOS.** `components/EventCard.tsx` changes the card root from a `View` to a `Pressable` inside `Link asChild`.
   - Spec (`.argent/README.md`): "Give each list row `testID="event-card-<event id>"`. Give its parts ids too: `event-card-<id>-availability`, `event-card-<id>-date`."
   - A `Pressable` is one accessible element by default, and on iOS that hides its children from the tree.
   - `qa-events-time` and `qa-events-availability` assert on those child ids, so re-run both on iOS.
   - If they fail, set `accessible={false}` on the `Pressable`.

2. **Incomplete Event shows a placeholder its card does not.** `bookedLabel` returns "14 of ? booked" or "? of 12 booked".
   - Issue: "An Incomplete Event shows the same placeholders as its card."
   - The card shows nothing for unknown seats; the "?" exists only on the Event screen.
   - With Capacity 0 the screen prints "5 of 0 booked", while the spec says "Booked `null` or Capacity 0 | Availability unknown, no fill bar".
   - For an upcoming Event with no numbers, `event-availability` renders as an empty `Text`.

3. **Status appears twice.** `event-availability` joins `bookedLabel` with `availabilityLabel`, and the latter returns "Past" or "Cancelled".
   - Issue: "Each value has its own `testID` (… `event-status`, `event-availability`)."
   - A past Event reads "past" in `event-status` and "12 of 12 booked · Past" in `event-availability`.

4. **Placeholder rule is copied, not reused.** `app/event/[id].tsx` repeats the `zone && city ? … : 'Location TBA'` expression from the card.
   - Spec: "A screen only composes components. It holds no domain logic."
   - README: "Put `testID`s in the reusable components, not in the screens."
   - The screen also owns the lookup by id and all five `testID`s, so the two placeholder rules can drift.

5. **Card may lose its themed background.** The card root was the Themed `View`, which sets a background colour; the `Pressable` does not. This is a visual change nobody asked for; check it in dark mode.

**(b) Scope creep**

- "Could not load the Event." error text and the `ActivityIndicator` in `app/event/[id].tsx`. The issue names no loading or error state, but the spec line "it works before the list has loaded" makes them reasonable.
- `title: 'Events'` on `(tabs)` in `app/_layout.tsx`. It has no visible effect because `headerBackButtonDisplayMode: 'minimal'` hides the back label. Drop it or justify it.
- `staleTime: Infinity` on the Event screen query is a caching decision the issue does not ask for. It is harmless now, but it conflicts with user story 9 (refresh) if the screen is opened from a link and stays mounted.

**Not checked:** I ran no Jest, type check or Argent test, so finding 1 is an inference from React Native defaults. I also did not verify the "passes twice on iOS and Android" criterion, or that search, filters and scroll position survive Back.
