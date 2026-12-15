# AI history

The conversations between the owner and the AI agents that built this project.

This folder is a **cleaned export**, not a byte-for-byte copy of the tool files. The brief asks for the raw history; the raw files hold private data of the owner that has nothing to do with this project, so the export is as close to raw as that allows. `scripts/export-ai-history.mjs` reads the original transcripts on the owner's machine, removes the items in the table below, and writes the result here. Every message of the conversation stays: the prompts, the answers, the tool calls and their results, the failed attempts and the corrections.

## Which tools

| Tool | Used for | Where |
|---|---|---|
| Claude Code | All design and development work, in every worktree of the repository | `<session>.jsonl` |
| Codex (desktop app) | An independent review, the preparation of the submission, and the prompts for it | `codex/<session>.jsonl` |

## What each file holds

- `<session>.jsonl` — the transcript, one JSON object per line. Each line is one `user` or `assistant` turn with its original fields: timestamp, record ids (`uuid`, `parentUuid`), text, tool calls and tool results.
- `<session>.md` — the same session to read. The script makes it from the `.jsonl` file: the user and assistant text, and each tool call as one line. Tool results are only in the `.jsonl` file.
- `<session>/subagents/agent-<id>.jsonl` — the agents that the session started. The result of the `Agent` call in the parent transcript names the same id.
- `codex/` — the Codex sessions, converted to the same line shape (`"tool": "codex"`): user and assistant messages, tool calls and tool results.
- `manifest.json` — the SHA-256 hash of every exported file.

Every session of the project is here, the short and interrupted ones too.

## What the export removed, and why

| Removed | Replaced with | Why |
|---|---|---|
| Every line that is not a `user` or an `assistant` turn (attachments, request logs, hook results, titles) | — | Harness bookkeeping. Some of these lines repeat the owner's private global rule files. |
| `<system-reminder>` blocks inside the turns | — | The harness injects the owner's private global rules and email address there. |
| Images and other encoded files, in every shape: image blocks, the `file.base64` copy, data URLs, payloads inside text | `[image removed]`, `[binary removed]` | A script cannot check a screenshot for private data. The tool call that made the image stays, so the purpose is visible. |
| The result of a tool call that reads a private path outside this project: another repository of the owner, global rule files, raw transcripts | `[unrelated private content removed]` | That content does not belong to this project. The call stays and shows what the agent looked at; the agent's own report stays too. Public skills, plugins and language runtimes are not affected. |
| Thinking blocks of the model, with their signatures. A turn that held only thinking goes with them, so a `parentUuid` can name a record that is not here. | — | Thinking is the scratch text of the model. The owner never saw it as a message, nobody reviewed it, and it repeats private context that the harness gave the model. What the agent said and did stays in full. Exports before 2026-12-14 evening kept this text; they are in the Git history. |
| Tokens and private keys that match a known format | `[secret removed]` | A safety net. Also applies to made-up values in test fixtures. |
| The hardware id of a physical phone | `[device id removed]` | It names one real device of the owner. Simulator ids are random and stay. |
| Email addresses | `[email]` | Private. The addresses in the commit trailer and the git remote stay. |
| Home folder paths | `~` | They hold the owner's name. |
| Matches of a private pattern list | `[redacted]` | The list holds an employee number, account names and a device id from the owner's other work. It lives outside the repository. |
| Codex only: system and developer instructions, injected context, encrypted reasoning, usage records, sessions of the automatic permission reviewer | — | Instructions and bookkeeping of the tool, not conversation. |

The export builds everything in a temporary folder and checks it. If one private value is left, if a transcript is malformed, or if two transcripts want one file name, it stops and this folder stays as it was.

## Check it yourself

```sh
node scripts/verify-ai-history.mjs   # Node 24
```

The check needs only this folder. It shares no code with the export script. It fails on: invalid JSON, a line that is not a turn, a `.md` file that does not match its `.jsonl` file, a subagent without its session, a session exported twice, an encoded file, a home folder path, an email address, a token or private key, a thinking block, and any file that differs from `manifest.json`. `node --test scripts/*.test.mjs` runs the same check.

A merge that brings an older transcript back, or mixes two versions of one, breaks the manifest. The fix is to run the export again.

## Completeness, and its limits

At each export, the script lists every transcript in the project folders of Claude Code and Codex, and stops on a collision or a broken file. A separate count of the source sessions matched the count of the exported ones.

- A session that is still open is exported up to that moment. The next export completes it. The session that makes a pull request is always in this state.
- Claude Code stores a very large tool output in a side file. The transcript holds the preview; the side file is not exported.
- Codex: the folder holds the sessions that the desktop app stored on the owner's machine for this project. Conversations held elsewhere, if any, are not here.
- A command that searches for a private value can hold a part of it. The export removes whole values, so a short fragment of one can stay in such a command.
- The private pattern list catches known values. A private value that is in no list and has no known format would pass.
