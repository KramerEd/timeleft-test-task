This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use Node 24 or later (`.nvmrc`). `scripts/export-ai-history.mjs` needs `RegExp.escape`, which Node 22 does not have.

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo run:ios            # build the native app, install it on the simulator, start Metro
npx expo run:android        # the same for the Android emulator
npx expo start              # start Metro only, for an app that is already installed
npm test                    # Jest
npm run lint                # lint, zero warnings allowed
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
node --test scripts/*.test.mjs  # test the repository scripts (plain Node, no Jest)
```

Run lint, typecheck and `npm test` before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building

The app is a native build made with Expo CNG. Expo Go is not a supported environment, and the app does not use EAS.

- `npx expo run:ios` and `npx expo run:android` generate the `ios` and `android` folders, build the app and install it. Run one again after you add a library with native code or change `app.json`.
- The iOS bundle identifier and the Android package are one id: `com.kramered.timeleft`. The scheme is `timeleft`.
- Docs: https://docs.expo.dev/workflow/continuous-native-generation.md

## Rules

- The `ios/` and `android/` directories are generated (Continuous Native Generation) and not committed. Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## Commits

The reviewer reads `git log` as the story of the work. Follow these rules for every commit.

- Tickets are GitHub issues: `gh issue list --label ready-for-agent`. Take an issue only when every issue in its "Blocked by" list is closed.
- The files under `.scratch/<feature>/issues/` are the frozen plan. Do not update them; tick the checklist in the issue.
- Work on one issue at a time, on its own branch from `main` (in a stack: from the blocker's branch, see "Stacked pull requests"). One issue, one commit, one pull request.
- Before you commit, run the type check and the tests. Commit only if both pass.
- Put tests in the same commit as the code they cover.
- Subject: `type(scope): imperative summary`, at most 60 characters. Types: `feat`, `fix`, `test`, `docs`, `chore`, `refactor`.
- Body: say why, not what. Name the issue (`#6`) and the requirement or data fact behind the change.
- Commit a decision (spec, ADR) before the code that depends on it.
- Never squash, amend a pushed commit, rebase, or change commit dates.
- Never bundle unrelated changes. If you find a bug in earlier work, make a separate `fix:` commit.
- Stage files by name. Never use `git add -A` or `git add .`.
- Keep the `Co-Authored-By` trailer for AI-written commits.

## Pull requests

Every change reaches `main` through a pull request. Never push to `main`.

- Open one pull request per issue. A change with no issue (docs, tooling) still needs a pull request.
- Write the body with the `mattpocock-skills:pr` skill. It has three sections: Summary (a diagram, diff sketch or tree), Evidence (before and after), Merge Danger (door and blast radius).
- End the body with `Closes #<issue>`. This attaches the issue to the pull request and closes it on merge.
- Title: the subject of the commit.
- Evidence for a UI change: a screenshot from the simulator, plus the Jest and Argent results.
- Export the AI history into the pull request: see "AI history" below.
- Work handed to subagents ships as a stack: see "Stacked pull requests" below.
- CI must be green before you ask for review.
- Do not merge your own pull request. The owner merges it, with a merge commit. Never squash or rebase a merge.

## Stacked pull requests

When a session hands issues to subagents, their pull requests form a **stack**: each one sits on the pull request of its blocker. The owner then reviews one issue per pull request, without waiting for a merge between them.

1. Give each subagent one issue and its own worktree.
2. Branch from the branch of the blocking issue. Use `main` when the issue has no open blocker. With several blockers, branch from one and merge the others in.
3. Open the pull request with the blocker's branch as base. Done when `gh pr view --json baseRefName` names that branch.
4. Start the body with `Stacked on #<pull request>`.
5. The session that started the subagents writes the summary of all work into the **master pull request**: the one at the bottom of the stack, based on `main`. Add a section **Stack** to its body, after Summary: one line per pull request of the stack, with its number, its issue and what it does. Done when every pull request of the stack has a line.
6. When the stack is a tree, add an **integration pull request** at its top: one branch that merges every tip of the stack, based on `main`. End its body with one `Closes #<issue>` line per issue of the stack. Done when its branch contains the head commit of every pull request of the stack.

The owner reviews each issue in its own pull request and merges only the integration pull request, with a merge commit. That one merge brings every commit of the stack to `main` and closes every issue. Afterwards close the other pull requests of the stack with a comment that names the integration pull request; do not merge them.

Without an integration pull request, the owner merges the stack bottom-up. After a parent merges, merge `origin/main` into the child and run `gh pr edit --base main`. `Closes #<issue>` fires only on a merge into `main`, so every pull request of the stack must then reach `main` itself.

## AI history

The **export** is the only path a transcript takes into the repository. It strips the owner's private data; the repository goes public at delivery.

1. Run `node scripts/export-ai-history.mjs` after the last code change. Done when it prints `Exported N transcripts` and exits 0.
   The export replaces the whole `ai-history/` folder. After a merge that touches `ai-history/`, run it again: do not resolve a transcript conflict by hand. Done when `node scripts/verify-ai-history.mjs` exits 0.
2. Stage `ai-history/` in the same commit as the change. Done when `ai-history/<your session id>.md` is in the commit.
3. End the pull request body with a section **AI history**, above `Closes #<issue>`: the session id, one line on what the human decided, one line on what the agent did, a link to `ai-history/<session>.md`.

A non-zero exit means private data survived or `~/.claude/ai-history-private-patterns.txt` is missing. Stop and report to the owner; the owner edits the pattern list.

Messages written after step 1 ship with the export of the next pull request.
