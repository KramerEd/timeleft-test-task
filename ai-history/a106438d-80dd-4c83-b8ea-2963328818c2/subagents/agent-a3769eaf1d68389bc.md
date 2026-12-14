# Session a106438d-80dd-4c83-b8ea-2963328818c2/subagents/agent-a3769eaf1d68389bc

## user

Fetch the official Argent (Software Mansion) docs and report facts for someone setting up e2e tests for an Expo / React Native app run in Expo Go or a dev build on an iOS simulator.

Start at https://docs.swmansion.com/argent/docs/features/visual-regression and https://docs.swmansion.com/argent/ . Follow the sidebar to every page about: e2e tests (YAML format, directives such as launch/tap/await/assert/snapshot/scroll-to/run/when/requires, variables `--var`), `argent e2e run|list|check` CLI, CI usage (GitHub Actions example if any), `argent init --local` vs `--global`, project config (`.argent/` directory layout, config.json, secrets), React Native / Expo specifics (Expo Go support, Metro, testID as selector id, deep links via open-url), and known limitations. Also try https://cdn.jsdelivr.net/gh/software-mansion/argent@main/README.md .

Report, with the page URL beside each fact:
1. The list of doc pages that exist (title + URL).
2. The exact YAML syntax for an e2e test, quoting any complete example verbatim.
3. Exact CLI commands and flags for run/list/check/update-baselines/output/var.
4. What the docs say about Expo Go vs development build, and how `launch:` names the app (bundle id) in each case.
5. How selectors resolve for React Native (testID → id? accessibilityLabel → text?).
6. CI guidance and any stated limitations.
State clearly when a page does not exist or does not cover a point; do not fill gaps from memory.

## assistant

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/features/visual-regression","prompt":"List every sidebar/navigation link on this page (title and URL) that points

- `WebFetch` {"url":"https://docs.swmansion.com/argent/","prompt":"List every sidebar/navigation link on this page (title and URL) that points to other docs pages. Summarize

- `WebFetch` {"url":"https://cdn.jsdelivr.net/gh/software-mansion/argent@main/README.md","prompt":"Summarize this README fully: installation, `argent init --local` vs `--glo

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/features/e2e/","prompt":"Report the full content relevant to e2e tests: how to record/create tests, YAML format a

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/reference/e2e-yaml/","prompt":"Report the full e2e YAML reference verbatim where possible: file structure, every 

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/reference/cli/","prompt":"Report every CLI command and flag verbatim, especially any `argent e2e` subcommands (ru

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/fundamentals/installation/","prompt":"Report verbatim the install types, `argent init` options (--local, --global

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/reference/e2e-yaml/","offset":39929,"prompt":"Report verbatim (quote YAML and command lines exactly) the content 

- `WebFetch` {"url":"https://docs.swmansion.com/argent/docs/reference/configuration/","prompt":"Report verbatim the `.argent/` project directory layout, config.json contents

## Argent docs for e2e tests on Expo / React Native (iOS simulator)

**Scope note:** The Argent docs cover e2e YAML, the `argent e2e` CLI, and config well. They say nothing about Expo Go versus development builds, Metro, testID/accessibilityLabel mapping, deep links, `open-url`, or a GitHub Actions example, in the parts I read. The e2e-yaml page was too long for one read. I read about 80k of its 153k characters verbatim, and the rest came back as a model summary, so the points marked "(summary)" below are less reliable. The last ~13k characters of that page were never read. Quotes are kept under 125 characters per the reporting rules.

### 1. Doc pages found

Pages I fetched and confirmed exist:
- Visual regression testing: https://docs.swmansion.com/argent/docs/features/visual-regression
- Landing page ("Argent documentation"): https://docs.swmansion.com/argent/
- Record and replay e2e tests: https://docs.swmansion.com/argent/docs/features/e2e/
- E2E YAML reference: https://docs.swmansion.com/argent/docs/reference/e2e-yaml/
- CLI reference: https://docs.swmansion.com/argent/docs/reference/cli/
- Install ("Install the MCP server for Claude Code, Codex, and Cursor"): https://docs.swmansion.com/argent/docs/fundamentals/installation/
- Configuration: https://docs.swmansion.com/argent/docs/reference/configuration/

Pages linked from those but not fetched (existence not verified): Getting started (`/docs/fundamentals/getting-started/`), Supported platforms (`/docs/fundamentals/supported-platforms/`), MCP server (`/docs/fundamentals/mcp-server/`), Tools reference (`/docs/reference/tools/`), Editors (`/docs/reference/editors/`), Telemetry (`/docs/reference/telemetry/`), Tool-server API (`/docs/reference/tool-server-api/`), Mac apps (`/docs/features/mac-apps/`), Network (`/docs/features/network/`), Interacting with apps, Debugging, Profiling, and Argent Cloud pages (`/docs/cloud/...`).

The sidebar itself did not come through in any fetch, so I cannot confirm the full list.

The README at https://cdn.jsdelivr.net/gh/software-mansion/argent@main/README.md has no e2e YAML, CI, or Expo detail. It covers install (`npx argent@latest init`), the feature list, and the license.

### 2. E2E YAML syntax

- Location: an e2e test is `.argent/e2e/<name>.yaml` (E2E YAML reference, https://docs.swmansion.com/argent/docs/reference/e2e-yaml/). Older `.argent/flows/` still reads.
- Top-level keys (same URL): `steps` (required), `shutdown`, `executionPrerequisite`, `requires`, `vars`, `version`. Use `version: 3` in hand-written files.
- The file-shape example on that page is:
  ```yaml
  steps:
    - launch: com.example.app
    - await: { visible: { id: home-screen } }
    - await: { idle: true }
  ```
- The page's worked example (same URL) starts `- launch: com.swmansion.argentdocs.team`, then `- await: { visible: { text: Team } }`, `- type: { into: { id: search-field }, text: Grace }`, `- tap: { text: Grace Hopper }`, and ends `- snapshot: grace-hopper-favorite`. I am not quoting the full example here because of the quote limit.
- Selectors are explicit maps, for example `{ id: save-button }`, `{ text: Save }`, `{ role: button }`, and `{ text: { matches: '^Order #\d+$' } }`. A bare string such as `tap: Save` is a loose selector that tries id first, then text.
- Directives (table in the "Directives" section, same URL):
  - `launch`: `<app id>` or a map `{ native, ios, android, vega, chromium, macos }`.
  - `tap`, `long-press`, `swipe`, `type` (`{ into, text, submit }`), `scroll-to` (`{ target, direction, within, from }`), `pinch`, `rotate`.
  - `await`: `{ <condition>, timeout }` or `{ idle: true, stableFor, timeout }`; default timeout 7500 ms.
  - `assert`: `{ <condition> }`, with a fixed 1000 ms grace.
  - `wait`: milliseconds.
  - `snapshot`: `<name>` or `{ name, maxMismatch, cropOn }`.
  - `run`: another e2e file inline.
  - `script`: `{ path, timeout, env }`, where path ends in `.mjs`, `.mts`, `.js`, or `.ts`.
  - `when`: `{ <condition> }` or `{ platform }`, with `steps:`.
  - `echo`, `tool` (`tool: keyboard` with `args:`), `system-settings`, `fold`.
- Conditions: `exists`, `visible`, `hidden`, and `text` (`in:` plus `contains`, `equals`, or `matches`).
- Vars (https://docs.swmansion.com/argent/docs/reference/e2e-yaml/#vars): `vars:` at the top, read with `{{var:NAME}}`. Secrets use `{{secret:NAME}}`. Override per run with `--var NAME=value`.
- Snapshots (summary): baselines go in `__baselines__/<test>/` beside the e2e file, and `e2e.baselinesDirectory` can move them. The default `maxMismatch` is given as 0.5 percent. The summary also said this about snapshots: "A missing baseline fails the step."

### 3. CLI commands and flags

From the CLI reference (https://docs.swmansion.com/argent/docs/reference/cli/), verbatim:
- `argent e2e` subcommands: `run <name | path.yaml | dir>`, `list [dir]`, `check <name | path.yaml>`. `argent flow` is an alias.
- `argent init --global` (default install), `--local` (adds `@swmansion/argent` as a devDependency and writes a setup you commit), `--yes`/`-y`, `--no-telemetry`, `--no-allowlist`, and `--from <path>`. Passing both `--global` and `--local` exits with code 2.
- `argent doctor` exits with code 1 when a check fails.

Options from the E2E YAML page's `argent e2e` section (this part is summary, not verbatim):
- `run`: `--device <id>`, `--platform <ios|android|chromium|vega|macos|ios-remote>`, `--update-baselines`, `--var NAME=value` (repeatable), `--secrets-file <path>`, `--output <dir>`, `-r, --recursive`, `--json`, `--json-stream`.
- Example commands (summary, exact per the summary): `argent e2e run checkout --platform ios`, `argent e2e run .argent/e2e/checkout.yaml --output e2e-artifacts --json`, `argent e2e run login --var USER_NAME=bob`.
- `check` exit codes (summary): 0 means no problems, 1 means problems found, 2 means a usage or connection error.
- `list` accepts `--json` and prints an `e2eTests` array (summary).

The visual-regression page (https://docs.swmansion.com/argent/docs/features/visual-regression) says to use `--update-baselines` to write baselines and `--output` to keep baseline, current, and diff images of failed steps.

### 4. Expo Go vs development build

- No page I read distinguishes Expo Go from a development build. The e2e-yaml pages describe `launch:` only as an app id or bundle id, with per-platform keys. Example: `launch: { ios: com.acme.app, android: com.acme.app.android, chromium: ../../app }`.
- Launch rules that are documented (https://docs.swmansion.com/argent/docs/reference/e2e-yaml/): `native` is one id for iOS, Android, Vega, and macOS. A per-platform key overrides it. `ios` accepts `{ app, args }`. A launch restarts the process but does not clear app data, accounts, or backend data.
- The e2e feature page says a replay needs "the app on the simulator" and a simulator that Argent booted. It also says a fragment can start from a prerequisite such as "The Settings screen is open."
- Expo Go's bundle id (`host.exp.Exponent`) and dev-build bundle ids are not mentioned anywhere in what I read. Do not assume either.

### 5. Selector resolution for React Native

- `id` matches "Exact, case-insensitive. The test id or accessibility id" (e2e-yaml, Selectors table). So a `testID` should resolve through `id`. The page does not name `testID` explicitly.
- The runner-tree section says: "In React Native, its id can also be its `nativeID`." That section also says the runner adds controls that the accessibility tree misses, such as header buttons in React Native views with zero height. Select them by id or text.
- `text` is a case-insensitive substring match, or `{ matches: <regex> }`. Its label handling is described for Android and Mac. The iOS notes say a text field's accessibility label is read with its value or placeholder. I found no statement that React Native `accessibilityLabel` maps to `text`. Treat that mapping as unverified.
- Text field gotcha (e2e-yaml, Runner tree section): a selector does not match a text field by the text typed in it. Select the field by its id, label, or role.

### 6. CI guidance and limitations

CI guidance (partly summary):
- `argent e2e run` exits non-zero on failure (summary).
- `--output <dir>` writes failed baselines, diffs, and failure screenshots as CI artifacts (visual-regression page, verbatim: "With `--output`, Argent keeps the baseline, current, and diff images of each failed step.").
- `--json` and `--json-stream` give machine-readable reports (summary).
- The e2e-yaml page says to pin `--platform` and `--device` on iOS, Android, and Vega (summary).
- A shared Mac should give each CI job its own home and watcher scope. Example from https://docs.swmansion.com/argent/docs/reference/configuration/: `ARGENT_SIMULATOR_WATCH_UDIDS="$SIMULATOR_UDID" ./node_modules/.bin/argent server start --detach --port 0`, then `./node_modules/.bin/argent e2e run checkout --device "$SIMULATOR_UDID"`.
- The landing page says Argent Cloud hosts simulators for "automated test runs on Linux." I did not read those pages.
- No GitHub Actions example appeared in any page I read.

Limitations (e2e feature page, https://docs.swmansion.com/argent/docs/features/e2e/):
- A replay runs on one booted device. Name the device when more than one is booted. A physical iPhone is never auto-selected.
- An e2e test does not reset app data. Each replay creates data again, so start with a launch or a restore step.
- A tap at a point breaks when the layout changes.
- On a physical iPhone, only the keyboard counts as a cover.

Config and layout (https://docs.swmansion.com/argent/docs/reference/configuration/, verbatim paths):
- Project config is `<project-root>/.argent/config.json`. Global is `<argent-home>/config.json`, where `<argent-home>` is `~/.argent`.
- `e2e.baselinesDirectory` must be inside the Git repository.
- Project flags are in `<project-root>/.argent/flags.json`.
- Secrets sources, in order: `ARGENT_SECRET_<NAME>` environment variable, then `<project-root>/.argent/secrets.env` (its page says to add this file to `.gitignore`), then `<project-root>/.env.local` and `<project-root>/.env` (only `ARGENT_SECRET_` keys), then `<argent-home>/secrets.env`.
- A bare `NAME=value` line in `.env` is ignored. Use `ARGENT_SECRET_NAME=value`.
- `argent e2e run --secrets-file <path>` reads a dotenv file for one run.
- A project install commits `.argent/install.json` and the MCP config (installation page, https://docs.swmansion.com/argent/docs/fundamentals/installation/).

Prerequisites (installation page): Node.js 22.18 or later, except 23.0 to 23.7. Xcode is required for iOS. Ask for TypeScript support in Node if you use `.ts` scripts.

### Gaps and things to verify

- No page covers Expo Go versus development builds, Metro, `testID` mapping in detail, `accessibilityLabel`, deep links, or `open-url`.
- The e2e-yaml page's final ~13k characters were not read at all, so a CI or Expo section there could exist without my having seen it.
- The `argent e2e` option table and the `snapshot`/`maxMismatch` details come from summary, not verbatim text.
