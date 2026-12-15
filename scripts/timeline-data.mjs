// Refreshes the git and GitHub data inside timeline.html. Run: node scripts/timeline-data.mjs
// The narrative of the page is hand-written HTML; this script only rewrites the JSON block "git-data".
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The page shows the owner's local time. shortcut: fixed offset, change it if work continues in another zone.
const UTC_OFFSET_MIN = 120;
// The local day the work started. Every time on the page counts from its midnight, so 00:30 on the next day is 1470.
const DAY_ONE = '2026-12-14';
const TWO_DAYS = 2 * 24 * 60;

// Minutes since local midnight of day one, from an ISO time with any offset.
export function minutes(iso, offset = UTC_OFFSET_MIN, dayOne = DAY_ONE) {
  return Math.floor((Date.parse(iso) + offset * 60_000 - Date.parse(`${dayOne}T00:00:00Z`)) / 60_000);
}

// True for a time on day one or on the day after it: the range of the page.
export const inRange = (t) => t >= 0 && t < TWO_DAYS;

// When a commit reached main: the time of the first commit on the first-parent line of main that contains it.
// `mains` is that line, oldest first, as [hash, minutes]. A pull request merged into another branch is not on main.
export function reachedMain(hash, mains, isAncestor) {
  const hit = mains.find(([merge]) => isAncestor(hash, merge));
  return hit ? hit[1] : null;
}

// The ISO times of the messages that the owner sent, from one exported transcript (.jsonl text).
// Left out: tool results, subagent turns, summaries, and turns that the tools write themselves.
const MACHINE = /^(<(?!command-)|\[Request interrupted|Generate a short git branch name|The user hasn't heard from you|\[SYSTEM NOTIFICATION|This session is being continued|Message Type:)/;
export function ownerMessageTimes(jsonl) {
  const times = [];
  for (const line of jsonl.split('\n')) {
    if (!line.trim()) continue;
    const turn = JSON.parse(line);
    if (turn.type !== 'user' || turn.isMeta || turn.isSidechain || turn.isCompactSummary || turn.author || !turn.timestamp) continue;
    const content = turn.message?.content;
    const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : content ?? [];
    if (blocks.some((b) => b.type === 'tool_result')) continue;
    const text = blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
    if (text && !MACHINE.test(text)) times.push(turn.timestamp);
  }
  return times;
}

// Replaces the content of <script type="application/json" id="git-data">.
export function embed(html, data) {
  const block = /(<script type="application\/json" id="git-data">)[\s\S]*?(<\/script>)/;
  if (!block.test(html)) throw new Error('timeline.html has no "git-data" block');
  // "<" is escaped so a commit subject cannot close the script element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return html.replace(block, (_, open, close) => `${open}\n${json}\n${close}`);
}

function collect() {
  const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const mains = run('git', 'log', '--first-parent', 'origin/main', '--reverse', '--format=%H %cI')
    .split('\n').map((line) => line.split(' ')).map(([hash, date]) => [hash, minutes(date)]);
  const isAncestor = (hash, of) => { try { run('git', 'merge-base', '--is-ancestor', hash, of); return true; } catch { return false; } };
  const onMain = (hash) => reachedMain(hash, mains, isAncestor);

  // Remote branches and the checked-out commit only: a clone gives the same list. Local branches of other worktrees stay out.
  const commits = run('git', 'log', '--remotes=origin', 'HEAD', '--no-merges', '--reverse', '--format=%H%x09%h%x09%aI%x09%s')
    .split('\n').map((line) => line.split('\t'))
    .map(([hash, h, date, s]) => ({ h, t: minutes(date), m: onMain(hash), s }))
    // Tool snapshots of the editor are not work of the project.
    .filter((c) => inRange(c.t) && !c.s.includes('orca checkpoint'));

  const prs = JSON.parse(run('gh', 'pr', 'list', '--state', 'all', '--limit', '1000', '--json', 'number,title,state,createdAt,baseRefName,headRefOid'))
    // "m" is the moment the head commit of the pull request reached main, by any route. GitHub's mergedAt is not used:
    // for a stacked pull request it is the merge into the branch below it.
    .map((p) => ({ n: p.number, s: p.title, state: p.state, base: p.baseRefName, t: minutes(p.createdAt), m: onMain(p.headRefOid) }))
    .filter((p) => inRange(p.t))
    .sort((a, b) => a.n - b.n);

  // The minutes at which the owner sent a message, from the exported transcripts of the top-level sessions.
  const history = new URL('../ai-history/', import.meta.url);
  const files = [history, new URL('codex/', history)].filter(existsSync)
    .flatMap((dir) => readdirSync(dir).filter((name) => name.endsWith('.jsonl')).map((name) => new URL(name, dir)));
  const owner = files.flatMap((file) => ownerMessageTimes(readFileSync(file, 'utf8'))).map((iso) => minutes(iso))
    .filter(inRange).sort((a, b) => a - b);

  return { commits, prs, owner };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = new URL('../timeline.html', import.meta.url);
  const data = collect();
  writeFileSync(file, embed(readFileSync(file, 'utf8'), data));
  console.log(`Embedded ${data.commits.length} commits, ${data.prs.length} pull requests and ${data.owner.length} owner messages`);
}
