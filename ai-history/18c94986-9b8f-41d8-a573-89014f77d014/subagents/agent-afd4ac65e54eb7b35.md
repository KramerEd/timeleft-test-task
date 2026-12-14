# Session 18c94986-9b8f-41d8-a573-89014f77d014/subagents/agent-afd4ac65e54eb7b35

## user

You are updating `timeline.html`, the interactive case study of a take-home assignment (Timeleft Mobile Frontend Technical Test, an Expo/React Native app). Repo: KramerEd/timeleft-test-task. You work in your own git worktree. First run `git checkout -b KramerEd/submission-timeline` (you start at the tip of the local branch `KramerEd/submission-merge`; if HEAD is not at a commit whose subject starts with "Merge branch 'KramerEd/record-demo-both-platforms'", run `git checkout -b KramerEd/submission-timeline KramerEd/submission-merge` instead).

## Goal
`timeline.html` was written at ~16:05 local time (UTC+2) on 2026-12-14 and covers only 11:25–16:05 (constants `T0=685, T1=965` minutes). The project continued all afternoon and evening on the same day. Update the page and its data script so it tells the complete, accurate story up to the final submission. Keep the existing design, tone (plain short sentences) and interaction model; extend, do not rewrite from scratch.

## Read first
- `AGENTS.md` (commit rules; follow them: subject `type(scope): summary` ≤ 60 chars, body says why, trailer `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`, stage files by name).
- `timeline.html` in full, `scripts/timeline-data.mjs`, `scripts/timeline-data.test.mjs`, `docs/timeline/`.
- `.scratch/` (specs: `event-discovery/spec.md`, `the-invitation/spec.md` and its revisions, any PRODUCT.md / critique), `README.md`, `ai-history/README.md`.
- Facts: `git log --all`, `gh pr list --state all --limit 200`, `gh pr view <n>`, `gh issue list --state all`. The sanitised conversation exports in `ai-history/*.md` are the source for who decided what (human vs agent). Never invent a fact: every milestone must be traceable to a commit, PR, issue or transcript. Where attribution or timing cannot be established, say so on the page.

## What happened after 16:05 (verify each against git/gh before writing)
- Correctness review: issues #54–#61, stacked PRs #62→#63→#64→#65→#68→#69→#70→#72 (tip commit 79076b9: seven feed integration tests, refresh, failure recovery, Event screen retry). An independent Codex review triggered it.
- #66 CI + reproducible install (Node 24, .nvmrc). #53 demo recording of the first version of the app. #67 the timeline itself.
- #74/#75: AI history privacy fix (the old exporter let embedded PNG images and unrelated private repository content into the transcripts; commit c85505b fixed the exporter and added an independent verifier).
- Design: a design critique scored the first version 24/40; spec "The Invitation" (#40), revised by the owner (#71: short non-blocking launch instead of a long intro, restraint); redesign issues #42–#48, PRs #73, #76–#81; integration PR #82 (branch `KramerEd/the-invitation-integration`, head 39a495a). The Skia intro was replaced by a ~300 ms cover fade and the Skia dependency was removed.
- Owner decision in the evening: remove the tab bar (one destination needs no tab bar). Another agent session is building that right now on local branch `KramerEd/remove-tab-bar` (spec commit 4ad3117). Treat it as "in progress" — I will give you the final facts later; write the milestone so that only a time and a commit hash need filling in, and mark it clearly with an HTML comment `<!-- TODO(final): ... -->`.
- Final submission preparation (the session that spawned you): integrate all streams into one candidate, drop model "thinking" text from the public AI-history export, fresh iOS/Android demo recordings, before/after comparison, README rewrite, final acceptance. Also pending; leave `<!-- TODO(final): ... -->` markers for the final SHA, test counts, E2E results and end time.
- IMPORTANT STATE FACT: `origin/main` is still at 7f4ed89 (last merge 16:02 local, PR #51). NOTHING after that is merged. All later work is in open PRs. The page must not present unmerged work as merged. The owner merges; write the page so it stays true both before and after the owner merges the final integration PR (e.g. derive "on main" from the embedded git data, as the page already does, rather than from prose).

## Required changes
1. `scripts/timeline-data.mjs`: remove inaccuracies. Check and fix: the hardcoded `2026-12-14` date filters (work may pass midnight: count minutes from midnight of day one so 00:30 next day = 1470, and keep the test green); the fixed UTC offset (keep the documented shortcut, but derive nothing wrong from it); `gh pr list --limit 100` (repo has 82+ PRs; raise it); `git log --all` picks up local-only branches and editor checkpoint commits (subjects containing "orca checkpoint") and duplicates — use remote refs (`--remotes=origin`) plus the current HEAD so the output is reproducible from a clone; merge time of stacked PRs (a PR merged into a non-main base is not "on main"; `m` must mean reached `origin/main`); commits of the final integration branch must be included. Add/adjust tests in `scripts/timeline-data.test.mjs` for any logic you add (pure functions only, no network). Then run `node scripts/timeline-data.mjs` to refresh the embedded data.
2. `timeline.html` range and narrative: extend the time axis to the end of the work (use a single constant; I will set the final value — pick 22:30 for now with a TODO marker). Make sure markers/labels do not overlap with the longer axis and there is no horizontal overflow on a 390 px wide viewport. Add milestones (same `<article data-t data-lane>` structure) for the complete journey: understanding the assignment, initial technical decisions, spec and ticket breakdown, initial implementation, parallel agents, verification of the first version, performance investigation (existing), correctness review, design critique (24/40), The Invitation redesign, human design and scope decisions, the decision to simplify the launch, privacy and AI-history improvements, tab bar removal, final integration and acceptance. Keep existing milestones; keep it readable (do not add more than ~12 new ones).
3. App preview: the hero preview must show the FINAL design at the final moment. Use `docs/comparison/after-ios-list-light.png` (I will add this file; reference it now). Keep `docs/timeline/final-ios-list.png` as the earlier app, clearly labelled as "first version (before the redesign)" at its moment on the timeline.
4. Wording: the page calls the AI history "raw". Correct every such reference: the repository contains privacy-sanitised exports of the conversations (see `ai-history/README.md`: images, private paths, emails, unrelated private content, and — new in the final export — model thinking text are removed; prompts, answers, tool calls, failures and corrections stay).
5. Clearly distinguish for each story/workstream: when code was written, when behaviour was verified, when (if) it reached main, and what is pending. The user-story table has three columns (written / verified on devices / on main) — keep it correct for the first version, and add an equivalent compact table for the later workstreams (correctness, CI, privacy, redesign, tab bar, final docs) with a "merged" column that is computed from the embedded data, or says "open pull request #N".
6. Time accounting section ("Time, stated plainly"): the brief says "Plan for about 2 hours. Prioritise, and tell us in the README what you'd do next." Keep that context and the two-hour budget line. Distinguish: progress at the two-hour mark (only Browse worked), functional completion (all ten stories), additional engineering (correctness, CI, privacy), design iteration, verification and submission preparation, total elapsed wall-clock time, and parallel agent activity. Do NOT sum parallel agent durations as human time. Estimate the owner's active time from the timestamps of human-typed messages in `ai-history/*.jsonl` (user turns that are not tool results) — describe the method on the page and state its uncertainty (e.g. gaps, sessions running unattended). Do not hide the real elapsed time.
7. README hint: the page is a local file. Keep it fully self-contained (no network requests; relative image paths only). Check `docs/timeline/case-study.png` — it is a static preview of the old page; regenerate it at the end as a screenshot of the updated page (desktop width ~1280) and keep the same path.

## Test in a real browser (use the Playwright MCP tools; load them with ToolSearch if deferred)
Open the file via `file://`. Check and fix: desktop (1280) and mobile (390) layouts, slider and drag, previous/next milestone, lane filters, "show all", jump buttons, theme toggle, keyboard navigation (Tab order, arrow keys on the slider, visible focus), overlapping labels, horizontal overflow, broken images (the `after-ios-list-light.png` one will be missing until I add it — that single 404 is expected), GitHub links format, and zero console errors/failed `console.assert`s. Update the page's own `console.assert` self-checks to the new facts.

## Rules
- Do not touch app code, `README.md`, `ai-history/`, or anything outside `timeline.html`, `scripts/timeline-data.*`, `docs/timeline/`.
- Do NOT run `scripts/export-ai-history.mjs`. Do not push. Do not open a PR. Do not merge. Do not print private data (emails, home paths) into your report.
- `node --test scripts/timeline-data.test.mjs` must pass. (The repo-wide `node --test scripts/*.test.mjs` currently has one known failure, "the AI history in this repository passes" — ignore it; not yours.)
- Commit locally on `KramerEd/submission-timeline`: one commit `docs(timeline): ...` (script fix + test + page + preview image together is fine; if the script fix is a real bug fix, a separate `fix(timeline): ...` commit before it).

## Report back (concise)
- The worktree path and the commit hashes.
- The list of `TODO(final)` markers with exact line numbers and what value each needs.
- What you verified in the browser and anything you could not verify.
- Every place where you were unsure of a fact or attribution.

## assistant

- `Bash` {"command":"git log -3 --format='%h %s' && git branch --list 'KramerEd/submission*' -v && wc -l timeline.html scripts/timeline-data.mjs scripts/timeline-data.te

- `Bash` {"command":"git status --short | head; git checkout -b KramerEd/submission-timeline KramerEd/submission-merge && git log -8 --format='%h %ad %s' --date=format:'

- `mcp__savvy-progress__step` {"done":0,"total":7,"note":"Read page, script, facts"}

- `Read` {"file_path":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/timeline.html","allow_large":true}

- `Bash` {"command":"cat scripts/timeline-data.mjs scripts/timeline-data.test.mjs && cat ai-history/README.md","description":"Read data script, its test and AI history R

- `Bash` {"command":"gh pr list --state all --limit 300 --json number,title,state,createdAt,mergedAt,baseRefName,headRefName --jq 'sort_by(.number)[] | select(.number>=3

- `Bash` {"command":"git fetch origin -q 2>&1 | tail -2; git log --remotes=origin HEAD --no-merges --reverse --format='%h %ad %an | %s' --date=format-local:'%d %H:%M' | 

- `Bash` {"command":"mkdir -p \"/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad\" 

- `Bash` {"command":"S=\"/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad/human.mjs

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && grep -n \"24/40\\|/40\" a6edfd20*.md | head -12; echo -

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && sed -n 40,110p a6edfd20*.md | cut -c1-600; echo =====2b

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && grep -n \"^## user\" codex/01a274e6*.md | head -40; gre

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && for f in 50d714e6 e6e56c48 b901b829 c8d3bc12; do echo \

- `Bash` {"command":"sed -n 60,217p ai-history/c56a7137*.md | cut -c1-400 | head -90; echo ====; git show -s --format='%h %an %ad%n%B' --date=format-local:'%H:%M' 4ad311

- `Bash` {"command":"gh pr view 82 --json body --jq .body | cut -c1-700 | head -120; echo ======; grep -n \"^## user\\|^## assistant\" ai-history/2b7e4544*.md | tail -6"

- `Bash` {"command":"git ls-tree --name-only 39a495a ai-history/ ai-history/codex/ | grep '\\.md$' | sed 's/ai-history\\///' | tr '\\n' ' '; echo; for f in a6edfd20 2b7e

- `Bash` {"command":"ls .scratch/the-invitation/evidence | head -80; ls .scratch/the-invitation/evidence | wc -l; grep -n \"^#\" .scratch/the-invitation/spec.md | head -

- `Bash` {"command":"sed -n 200,236p .scratch/the-invitation/spec.md | cut -c1-520; gh pr view 62 --json body --jq .body | sed -n 1,40p | cut -c1-400; sips -g pixelWidth

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && node -e '\nconst fs=require(\"fs\");\nfor (const f of [

- `Write` {"file_path":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/scripts/timeline-data.mjs","content":"// Refreshes the git and GitHub 

- `Edit` {"replace_all":false,"file_path":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/scripts/timeline-data.test.mjs","old_string":"impo

- `Bash` {"command":"node --test scripts/timeline-data.test.mjs 2>&1 | tail -8 && node scripts/timeline-data.mjs && node -e '\nconst h=require(\"fs\").readFileSync(\"tim

- `Bash` {"command":"git add scripts/timeline-data.mjs scripts/timeline-data.test.mjs && git commit -q -F - <<'EOF'\nfix(timeline): read main, the day and the refs corre

- `mcp__savvy-progress__step` {"done":2,"total":7,"note":"Rewrite page narrative"}

- `Read` {"file_path":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/timeline.html","offset":684,"limit":6}

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && grep -n \"300 ms\\|Skia\" 2b7e4544*.md | cut -c1-260 | 

- `Bash` {"command":"mkdir -p /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad && c

- `Bash` {"command":"cd ~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/ai-history && grep -n \"/40\\b\" 2b7e4544*.md | cut -c1-300 | head; g

- `Bash` {"command":"cat > /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad/patch2.

- `Bash` {"command":"grep -n \"Please explicitly confirm\" ai-history/codex/*.md | head -3; grep -n \"h-split\\|h-verify\\|h-time\\|h-open\\|h-raw\" timeline.html | head

- `Bash` {"command":"ls -d ai-history/*/subagents | wc -l; ls ai-history/*/subagents/*.jsonl ai-history/codex/*/subagents/*.jsonl 2>/dev/null | wc -l; ls ai-history/*.js

- `Bash` {"command":"cat > /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad/patch3.

- `Bash` {"command":"cat > /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpad/patch4.

- `Bash` {"command":"python3 - <<'EOF'\np='timeline.html'; s=open(p).read()\na='''    else if (pr) e.replaceChildren('not on main: ', link('''\nassert s.count(a)==1\ns=s

- `ToolSearch` {"query":"select:mcp__plugin_playwright_playwright__browser_navigate,mcp__plugin_playwright_playwright__browser_resize,mcp__plugin_playwright_playwright__browse

- `mcp__plugin_playwright_playwright__browser_resize` {"width":1280,"height":1000}

- `mcp__plugin_playwright_playwright__browser_navigate` {"url":"file://~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/timeline.html"}

- `mcp__plugin_playwright_playwright__browser_run_code_unsafe` {"code":"async (page) => { await page.goto('file://~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35/timeline.html'); return await pag

- `mcp__plugin_playwright_playwright__browser_console_messages` {"level":"warning"}

- `mcp__plugin_playwright_playwright__browser_take_screenshot` {"scale":"css","filename":"/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-seadragon/18c94986-9b8f-41d8-a573-89014f77d014/scratchpa

- `mcp__plugin_playwright_playwright__browser_take_screenshot` {"scale":"css","filename":".playwright-mcp/d1.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/d1.png"}

- `mcp__plugin_playwright_playwright__browser_run_code_unsafe` {"code":"async (page) => {\n  const out = {};\n  const errors = [];\n  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'assert') errors.pus

- `Bash` {"command":"python3 - <<'EOF'\np='timeline.html'; s=open(p).read()\ndef rep(a,b):\n    global s\n    assert s.count(a)==1,a\n    s=s.replace(a,b)\nrep(\"transla

- `mcp__plugin_playwright_playwright__browser_run_code_unsafe` {"code":"async (page) => {\n  const out = {};\n  const errors = [];\n  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'assert') errors.pus

- `Bash` {"command":"python3 - <<'EOF'\np='timeline.html'; s=open(p).read()\ndef rep(a,b):\n    global s\n    assert s.count(a)==1,a\n    s=s.replace(a,b)\nrep(\"--s: 26

- `mcp__plugin_playwright_playwright__browser_run_code_unsafe` {"code":"async (page) => {\n  const out = {}; const errors = [];\n  page.on('console', (m) => { if (m.type() !== 'log' && !/ERR_FILE_NOT_FOUND/.test(m.text())) 

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/tl-1280.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/tl-390.png"}

- `mcp__plugin_playwright_playwright__browser_run_code_unsafe` {"code":"async (page) => {\n  const url = page.url();\n  await page.setViewportSize({ width: 1280, height: 1000 });\n  await page.goto(url); await page.waitForT

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/time-dark.png"}

- `Read` {"file_path":"~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/streams-390.png"}

- `Bash` {"command":"P=~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp && cp $P/case-study.png docs/timeline/case-study.png && sips -g pixelWidth -g pixel

- `Bash` {"command":"cp ~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/case-study.png docs/timeline/case-study.png && sips -g pixelWidth -g pixelHeight d

`timeline.html` now covers the whole day up to a placeholder end of 22:30, in two local commits on `KramerEd/submission-timeline`. Nothing is pushed and no pull request is open.

- **Worktree:** `~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-afd4ac65e54eb7b35`
- **`307f6fd`** `fix(timeline): read main, the day and the refs correctly` (script and test)
- **`d4cc6fd`** `docs(timeline): tell the whole day, to the final submission` (page, embedded data, `docs/timeline/case-study.png`)

`node --test scripts/timeline-data.test.mjs` passes, 6 of 6. I did not run lint, the type check or `npm test`.

## What changed in the data script
- **"On main":** `m` is now the time the head commit became reachable from `origin/main`, for commits and pull requests alike. A stacked pull request merged into another branch is no longer "on main".
- **Time:** minutes count from midnight of 14 December, so 00:30 the next day is 1470. The text filter on the date is gone.
- **Sources:** commits come from `--remotes=origin` plus `HEAD`; the pull request limit is 1000.
- **New field `owner`:** the minutes at which the owner sent a message, read from the top-level transcripts in `ai-history/`. The page computes the active-time estimate from it.

On the page, every "on main" statement for later work is an element with `data-c="<commit>"` that reads its state from the embedded data. Today each shows "open pull request #N"; after a merge and a script run it shows the time.

## `TODO(final)` markers in `timeline.html`
| Line | Value needed |
|---|---|
| 201 | Final commit, its Jest count and its Argent result (header bullet "Tested") |
| 268 | Tab bar row of "Later work": written and verified cells, `data-c`, `data-pr` |
| 270 | Final integration row: the same three cells |
| 585 | Confirm the final export drops thinking text, or remove the sentence |
| 586 | What was decided about old exports in git history, or delete the sentence |
| 617 | Milestone `m-tabbar`: code commit time and hash, pull request, what was verified, `data-c`/`data-pr`. `4ad3117` is not linked: it is local only |
| 631 | Milestone `m-final`: final hash, test counts, Argent results, pull request number |
| 797 | "Later work" verification list: replace the "Pending" item with final results |
| 824 | Last row of the moments table: what was true at the end |
| 859 | "Verification and submission" row: what that part produced |
| 866 | Run `node scripts/timeline-data.mjs` after the final AI history export; the four owner-time numbers update in the browser, then match the fallback text |
| 923 | Add `docs/comparison/after-ios-list-light.png`; say when it was captured |
| 946 | `T1 = 1350` (22:30): the only place for the end time |

Line 17 is the file-header comment that mentions the marker; it needs no value.

After the last step, run `node scripts/timeline-data.mjs` once more and take a new 1280×1000 screenshot for `docs/timeline/case-study.png`. The current one shows a black phone frame because the final screenshot does not exist yet.

## Browser checks (Playwright, `file://`, 1280 and 390 wide)
- **Layout:** no horizontal overflow at either width; hour labels do not overlap (every second hour at 390).
- **Markers:** 27 milestones; no two dots overlap and every marker can be clicked, after I added three stagger levels per lane and smaller hit boxes.
- **Controls:** slider, drag on the plot, previous/next through all 27, three jump buttons, lane filter, "Show all", theme toggle.
- **Keyboard:** arrow keys, Home and End on the slider; visible focus on the first 16 Tab stops.
- **Links and resources:** all 368 links match the GitHub formats or are relative paths; no external resources.
- **Console:** the only error is the expected 404 for `after-ios-list-light.png`; no failed `console.assert`.

Not verified:
- A real touch device.
- A screen reader.
- The no-JavaScript fallback.
- Whether each GitHub link resolves.
- Phase labels are cut with an ellipsis in narrow blocks; the tooltip has the full name.

## Facts and attributions I was unsure of
- **Who wrote the afternoon prompts.** The long prompts for correctness, CI, privacy, redesign guidance and the 19:04 "integrate #72" message were drafted by Codex and sent by the owner. The page says so, and credits Codex with first advising against the 2.5 s intro. This differs from your brief, which called #71 "revised by the owner".
- **Tab bar removal.** The only source is the commit message of `4ad3117`; the session is not exported. The page states that.
- **Owner active time.** 99 messages from 11:25 to 19:51 give 2 h 24 min with a 5-minute silence limit and 4 h 30 min with 15 minutes. Answers given through a question dialog are not counted, pasted Codex prompts are, and the tab bar and final sessions are missing.
- **Phase boundaries after 16:04** are my framing (16:04–17:09 review/CI/correctness, 17:09–20:46 redesign build, 20:46–end). Overlapping streams are marked "in parallel".
- **Transcript links for later sessions** point at `blob/39a495a/…`, because those files are not on `main`. Existing `blob/main` links to the build session rely on the final export keeping `.md` line numbers.
- **Test counts and device results** (103 and 142 Jest, Argent 13/14 and 14/14) are the agents' own reports; the page labels them that way.
- **Old exports in git history.** The privacy milestone says commits before the fix still carry the old export. That comes from the #82 body and is marked at line 586 for your decision.
- **Critique score.** The page says nobody scored the redesigned app again; I found no second score in the redesign transcript.
- **The final screenshot caption** says "without the tab bar". Correct it if the image shows otherwise.

Leftover: the safety hook blocked my cleanup, so eight screenshots remain in `~/orca/workspaces/timeleft-test-task/seadragon/.playwright-mcp/` (`d1.png`, `tl-*.png`, `top-*.png`, `time-dark.png`, `streams-390.png`, `case-study.png`).
