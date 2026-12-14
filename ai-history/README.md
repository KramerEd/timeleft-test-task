# AI history

The raw conversations between the owner and the AI agents that built this project. Claude Code wrote them; `scripts/export-ai-history.mjs` copied them here.

- `<session>.jsonl` — the transcript, one JSON object per line.
- `<session>.md` — the same session to read: user and assistant text, and each tool call as one line.
- `<session>/subagents/` — the transcripts of the agents that the session started.

Every session is here, the short ones too. Two of them are stubs: a startup that ended at once, and an automatic call that named a branch.

## What the export removed, and why

The transcripts are complete except for the items below. Each pull request re-runs the export, so a session that was still open in one pull request is complete in the next one.

| Removed | Why |
|---|---|
| Every line that is not a `user` or an `assistant` turn (attachments, request logs, hook results, titles) | Harness bookkeeping. Some of these lines repeat the owner's private global rule files. |
| `<system-reminder>` blocks inside the turns | The harness injects the owner's private global rules and email address there. They do not belong to this project. |
| Email addresses, replaced with `[email]` | Private. The addresses in the commit trailer and the git remote stay. |
| Home folder paths, replaced with `~` | They hold the owner's name. |
| Matches of a private pattern list, replaced with `[redacted]` | The list holds an employee number, account names and a device id from the owner's other work. It lives outside the repository. |
| Image data, replaced with `[image removed]` | The script cannot check a screenshot for private data. |

The export stops and writes nothing if a private value is still present after these steps.
