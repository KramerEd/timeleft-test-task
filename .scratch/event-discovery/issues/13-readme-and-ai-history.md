# 13: README and AI history

**What to build:** A reviewer clones the repository, follows the README to run the app and the tests, and reads why each decision was made. The AI conversation history is in the repository, with the owner's private data removed.

**Blocked by:** 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12

**Status:** ready-for-human

- [ ] The README says how to run the app on iOS and Android (native build, no Expo Go), Jest, and the Argent tests, with the prerequisites.
- [ ] "Decisions and trade-offs" covers: Status from the server with one correction for stale upcoming Events, wall-clock Event time, Incomplete Events stay visible, the duplicate id, hand-written search, live Feed in tests, native build over Expo Go, the three libraries.
- [ ] "Questions about the brief" covers: the `live` Status and the `Coffee` Event type that the Feed lacks, the 35 records where Status and Event time disagree, the missing time zone, the duplicate `evt_219`.
- [ ] "Testing" says what Jest covers, what Argent covers, why, each stated limit (share sheet, refresh), and what to add with more time.
- [ ] "Next steps" lists every item of "Out of Scope" in the spec.
- [ ] `ai-history/` holds each session transcript as raw `.jsonl` and as readable Markdown.
- [ ] Before the export, remove the owner's private global rule blocks from the transcripts. The README lists what was removed and why.
- [ ] A search of `ai-history/` finds no email address, no employee number and no text from the owner's private rule files. The owner reviews the export before the push.
- [ ] The git history shows one commit per ticket or smaller.
