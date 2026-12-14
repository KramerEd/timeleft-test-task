# Session ebcc5382-920c-430c-863b-f6ad4d01d48d/subagents/agent-ad1ebc30d609877d0

## user

Implement GitHub issue #6 ("Filter by Event type and City, and sort") of KramerEd/timeleft-test-task.

First read the full brief and follow it exactly: `/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad/brief-common.md` (its "State of the code" describes issues #1 and #2 only; the delta is below).

Your specifics:
- Two blockers: #5 (pull request #24, branch `KramerEd/issue-5-summary`) and #4 (pull request #23, branch `KramerEd/issue-4-availability`). Branch: `git fetch origin && git checkout -b KramerEd/issue-6-filter-sort origin/KramerEd/issue-5-summary`, then `git merge origin/KramerEd/issue-4-availability` (a merge commit; never rebase). Expect conflicts only in `ai-history/` (keep both sides' files) and maybe `domain/events.ts`. After the merge run type check, lint and `npm test` before your own work. Your own work is one commit on top.
- Pull request base: `KramerEd/issue-5-summary`. Body starts with `Stacked on #24` and says that it also merges #23. Ends with `Closes #6`.
- Delta from #5: `domain/summary.ts` exports `StatusFilter`, `Summary`, `summarise(events)`, `withStatus(events, selected)`; `components/StatusChips.tsx`; testIDs `status-chip-all|upcoming|live|past|cancelled`. The chips live inside `components/EventList.tsx`; the app starts on "Upcoming". The list has `key={selected}` so it remounts and starts at the top on each chip tap. `events-empty` also shows for a Status with no Events. Rule for the Summary: pass the list narrowed by your filters to `summarise`, but not narrowed by the Status selection. Argent tests: `qa-events-summary`, and re-recorded `qa-events-browse`, `qa-app-launch`.
- Delta from #4: `domain/events.ts` exports `availability(booked, capacity)` and `availabilityLabel(event)`; testIDs `event-card-<id>-availability`, `event-card-<id>-bar`; Argent test `qa-events-availability`, which lacks the `status-chip-all` tap and gates on the past Event `evt_777`. After the merge it will fail. Re-record it live with the tap, in this pull request, and prove it twice per platform. #4 never checked "N seats left" and "Full" on a device; if your filters or sort make such an Event reachable and the issue asks, check them.
- Test pattern after launch, required for every Argent test from now on: wait for `events-screen`, then `status-chip-all`, then idle, then tap `status-chip-all`. Save taps by id (`tap: { id: ... }`), not coordinates.
- Put filter and sort rules in `domain/` as pure functions, test-first.
- A sibling agent (#7, search) works now on the same base and also edits `components/EventList.tsx`; keep your edit there small. Another agent (#8) also uses the devices; the lock handles it.
- After your own test passes, re-run every Argent test on your branch once per platform.

## assistant

- `Read` {"file_path":"/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad/brief-common.m

- `Bash` {"command":"gh issue view 6 --repo KramerEd/timeleft-test-task && git fetch origin 2>&1 | tail -5 && git branch -a","description":"Read issue 6 and fetch branch

- `Bash` {"command":"git checkout -b KramerEd/issue-6-filter-sort origin/KramerEd/issue-5-summary 2>&1 | tail -2 && git merge origin/KramerEd/issue-4-availability -m \"M

- `Bash` {"command":"cat AGENTS.md | sed -n '/Stacked/,$p'; sed -n 1,80p scripts/export-ai-history.mjs; ls ai-history ai-history/*/subagents | head -40","description":"R

- `Bash` {"command":"node scripts/export-ai-history.mjs; echo exit=$?; grep -l '^<<<<<<< ' -r ai-history | head; git status --short | grep -v '^A \\|^M ' | head -20","de

- `Bash` {"command":"S=ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d && git add $S.jsonl $S.md $S/subagents/agent-a6b01b4a9922ccfe4.jsonl $S/subagents/agent-a6b01b4a99

- `Bash` {"command":"cat components/EventList.tsx components/StatusChips.tsx domain/summary.ts domain/events.ts components/EventCard.tsx; cat domain/summary.test.ts | he

- `Bash` {"command":"cat .scratch/event-discovery/spec.md .argent/README.md; cat .scratch/event-discovery/issues/*6* 2>/dev/null | head -5","description":"Read spec and 

- `Bash` {"command":"cd /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad && curl -s ht

- `Bash` {"command":"cat > domain/filters.test.ts <<'EOF'\nimport { normalise } from './events';\nimport { activeCount, cityOptions, NO_FILTERS, sorted, typeOptions, wit

- `Bash` {"command":"python3 - <<'EOF'\nimport re\np='domain/filters.ts'; s=open(p).read()\ns=s.replace(\"const byId = (a: Event, b: Event) => soonestFirst({ ...a, time:

- `Bash` {"command":"cat components/Themed.tsx | sed -n 1,60p; cat \"app/(tabs)/index.tsx\"","description":"Read Themed and the Events screen"}

- `Bash` {"command":"cat > components/FilterSheet.tsx <<'EOF'\nimport { useState, type ReactNode } from 'react';\nimport { Button, Modal, Pressable, View as Backdrop, Sc

- `Skill` {"skill":"argent-create-e2e"}

- `Bash` {"command":"npx expo lint; echo lint=$?","description":"Confirm lint exit code"}

- `Bash` {"command":"cd ~/.claude/skills/argent-create-e2e/references && cat qa-regression.md live-authoring.md; grep -n -i -B2 -A12 \"matches\\|regex\" e2e-yaml.md | he

- `ToolSearch` {"query":"select:mcp__argent__e2e-start-recording,mcp__argent__e2e-add-step,mcp__argent__e2e-add-echo,mcp__argent__e2e-finish-recording,mcp__argent__native-find

- `Bash` {"command":"F=~/.claude/projects/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/tool-results/bf83kupxm.txt; se

- `Bash` {"command":"F=~/.claude/projects/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/tool-results/bf83kupxm.txt; se

- `Bash` {"command":"LOCK=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad/device2.loc

- `Bash` {"command":"git status --short | grep -v ai-history; git log --oneline -2; npx tsc --noEmit && npm test 2>&1 | grep Tests:; lsof -ti :8081; ls -d /private/tmp/c

- `Bash` {"command":"LOCK=/private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920c-430c-863b-f6ad4d01d48d/scratchpad/device2.loc

- `Bash` {"command":"lsof -ti :8081 | xargs -r kill; sleep 1; (nohup npx expo start > /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim

Start recording `qa-events-filter-sort` on iOS.

- `mcp__argent__e2e-start-recording` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0"}

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Start state: the app is 

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"restart-app","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"events-screen","includeAncestors":false,"includeChildren":false,

- `mcp__argent__describe` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34"}

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Tap the chip \"All\": th

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_777","includeAncestors":false,"includeChildren":f

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Tap the Filters button: 

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__screenshot` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34"}

- `mcp__argent__describe` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34"}

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"filters-sheet","includeAncestors":false,"includeChildren":false,

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Pick the City Zürich (ci

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__describe` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34"}

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_536","includeAncestors":false,"includeChildren":f

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_777","includeAncestors":false,"includeChildren":f

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Open the sheet, tap Clea

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

Now "Upcoming", then sort "Latest".

- `mcp__argent__e2e-add-echo` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Tap the chip \"Upcoming\

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__e2e-add-step` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args"

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_1000","includeAncestors":false,"includeChildren":

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_1000-availability","includeAncestors":false,"incl

- `mcp__argent__e2e-finish-recording` {"name":"qa-events-filter-sort","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0"}

- `mcp__argent__screenshot` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34"}

- `Bash` {"command":"adb reverse tcp:8081 tcp:8081 && cat > .argent/e2e/qa-events-filter-sort.yaml <<'EOF'\nversion: 2\nsteps:\n  - echo: 'Start state: the app is instal

- `mcp__argent__e2e-start-recording` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","overwrite":true}

- `mcp__argent__e2e-add-echo` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Start state: the app is

- `mcp__argent__e2e-add-step` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"restart-app","args":"{\

- `mcp__argent__e2e-add-step` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"events-screen","includeAncestors":false,"includeChildren":false,

- `mcp__argent__e2e-add-echo` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","message":"Tap the chip \"All\": e

- `mcp__argent__e2e-add-step` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"gesture-tap","args":"{\

- `mcp__argent__e2e-add-step` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0","command":"await-ui-element","args

- `mcp__argent__native-find-views` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","bundleId":"com.kramered.timeleft","identifier":"event-card-evt_777-availability","includeAncestors":false,"inclu

- `mcp__argent__e2e-finish-recording` {"name":"qa-events-availability","project_root":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0"}

- `Bash` {"command":"cat > .argent/e2e/qa-events-availability.yaml <<'EOF'\nversion: 2\nsteps:\n  - echo: 'Start state: the app is installed. Launch it and expect the Ev

- `Bash` {"command":"argent e2e run qa-events-filter-sort --platform ios --device 6255C9C0-A574-489B-BABA-4A40DACFCC34 2>&1 | grep -v \"^  ›\" | cut -c1-150","descriptio

- `Bash` {"command":"python3 - <<'EOF'\np='.argent/e2e/qa-events-filter-sort.yaml'; L=open(p).read().split('\\n')\nout=[]\nfor i,l in enumerate(L):\n    # No idle after 

Now Android: filter-sort twice, availability twice, then all tests once per platform.

- `Bash` {"command":"A=emulator-5554; adb reverse tcp:8081 tcp:8081 >/dev/null; argent run stop-all-simulator-servers --devices $A >/dev/null 2>&1; for t in qa-events-fi

- `Bash` {"command":"argent e2e run .argent/e2e --platform ios --device 6255C9C0-A574-489B-BABA-4A40DACFCC34 2>&1 | grep -E \"⚠|✗|PASS|FAIL|E2E test\" | cut -c1-200; arg

- `mcp__argent__run-sequence` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","steps":[{"tool":"gesture-tap","args":{"x":0.102,"y":0.204}},{"tool":"gesture-tap","args":{"x":0.363,"y":0.872}},

- `mcp__argent__screenshot` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","scale":0.5,"out":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0/.scratch/event-dis

- `mcp__argent__run-sequence` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","steps":[{"tool":"gesture-tap","args":{"x":0.887,"y":0.551}},{"tool":"gesture-tap","args":{"x":0.89,"y":0.151}}]}

- `mcp__argent__gesture-tap` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","x":0.89,"y":0.151}

- `mcp__argent__gesture-tap` {"udid":"6255C9C0-A574-489B-BABA-4A40DACFCC34","x":0.5,"y":0.585}

- `mcp__argent__launch-app` {"udid":"emulator-5554","bundleId":"com.kramered.timeleft"}

- `mcp__argent__run-sequence` {"udid":"emulator-5554","steps":[{"tool":"gesture-tap","args":{"x":0.305,"y":0.162}},{"tool":"gesture-tap","args":{"x":0.098,"y":0.217}},{"tool":"await-ui-eleme

- `mcp__argent__run-sequence` {"udid":"emulator-5554","steps":[{"tool":"gesture-tap","args":{"x":0.253,"y":0.742}},{"tool":"gesture-tap","args":{"x":0.42,"y":0.666}}]}

- `mcp__argent__screenshot` {"udid":"emulator-5554","scale":0.4,"out":"~/Desktop/work/timeleft-test-task/.claude/worktrees/agent-ad1ebc30d609877d0/.scratch/event-discovery/evidence/issue-6

- `mcp__argent__gesture-tap` {"udid":"emulator-5554","x":0.897,"y":0.589}

- `Bash` {"command":"lsof -ti :8081 | xargs -r kill; sleep 1; /bin/rmdir /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megrim/ebcc5382-920

- `Bash` {"command":"gh pr view 24 --json body -q .body","description":"Read PR 24 body as the template"}

- `Bash` {"command":"node scripts/export-ai-history.mjs; echo exit=$? && git add ai-history .argent/e2e/qa-events-availability.yaml .argent/e2e/qa-events-filter-sort.yam

- `Bash` {"command":"SHA=$(git rev-parse HEAD) && B=https://github.com/KramerEd/timeleft-test-task/blob/$SHA && ls ai-history/ebcc5382-920c-430c-863b-f6ad4d01d48d/subage

- `Bash` {"command":"gh issue view 6 --json body -q .body | sed 's/^- \\[ \\]/- [x]/' > /private/tmp/claude-501/-Users-[redacted]-orca-workspaces-timeleft-test-task-megr

Issue #6 is done: pull request **#29**, https://github.com/KramerEd/timeleft-test-task/pull/29, base `KramerEd/issue-5-summary`, commit `53db903` on top of merge commit `369a8fa` (#23 merged in). I released the device lock and stopped my Metro.

## Results

| Check | iOS | Android |
|---|---|---|
| `qa-events-filter-sort` (new, 33 steps) | 3 passes in a row, no warning | 2 passes, no warning |
| `qa-events-availability` (re-recorded with the `status-chip-all` tap, 7 steps) | 2 passes | 2 passes |
| All five Argent tests, one more run | 5 of 5 pass | 5 of 5 pass |

- Jest: 4 suites, 34 tests pass. Type check and lint are clean.
- The merge of #23 conflicted only in `ai-history/`. I resolved it by running the export again, which rewrites those files.
- By hand, with no saved test: the empty state with "Clear filters" works on iOS, and `evt_504` shows "Full" on Android.
- The issue checklist is ticked.

## Decisions the owner should know

- **Button count:** it counts Event type and City only. A changed sort order still shows "Filters", because a sort order narrows nothing. The issue does not say which reading it wants.
- **City ids:** `Event` has a new field `cityId`, the City id of the Feed. The issue names the options `city-option-<city id>`, so Zürich is `city-option-10`.
- **Extra ids the issue did not name:** `filters-done`, `type-option-all`, `city-option-all`, `events-empty-clear`.
- **Empty state:** "Clear filters" shows only when an Event type or City is active. It resets Event type, City and sort order.
- **Sheet:** it is a React Native `Modal`. A tap on an option applies at once; "Done" only closes it.
- **Idle waits:** the test has no idle wait after the sheet closes. On iOS that wait passed with a warning in some runs, because the list remounts and flashes its scroll indicator. The test waits for the sheet to hide and for the card instead.

## Not verified

- I did not run the `mattpocock-skills:code-review` skill or load `mattpocock-skills:pr`. I reviewed the diff myself and modelled the body on #24.
- "Most seats left" and the Event type filter have Jest cover but no Argent check; the issue script has none.
- The filter-sort run that showed a warning came before I removed the idle waits; all later runs are clean.

## For later issues

- **New files:** `domain/filters.ts` (`Filters`, `SortOrder`, `NO_FILTERS`, `withFilters`, `sorted`, `typeOptions`, `cityOptions`, `activeCount`), `domain/filters.test.ts`, `components/FilterSheet.tsx`, `.argent/e2e/qa-events-filter-sort.yaml`.
- **Conflict with #26 (search):** both edit the same three places in `components/EventList.tsx`: the argument of `summarise`, the list `key`, and the empty state. Chain them: search, then `withFilters`, then `summarise`; put both in the key.
- **Search and "Clear filters":** #7 must decide whether `events-empty-clear` also clears the query.
- **Tests that open the sheet:** wait for `filters-sheet` to hide before the next tap. The closing sheet swallows taps on iOS.
- **Whole-Event comparisons:** a `toEqual` on a full `Event` now needs `cityId`.
- **This branch contains #23.** If #23 changes before it merges, merge it in here again.
