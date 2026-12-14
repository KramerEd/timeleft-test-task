// Refreshes the git and GitHub data inside timeline.html. Run: node scripts/timeline-data.mjs
// The narrative of the page is hand-written HTML; this script only rewrites the JSON block "git-data".
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The page shows the owner's local time. shortcut: fixed offset, change it if work continues in another zone.
const UTC_OFFSET_MIN = 120;

// Minutes since local midnight, from an ISO time with any offset.
export function minutes(iso, offset = UTC_OFFSET_MIN) {
  const d = new Date(new Date(iso).getTime() + offset * 60_000);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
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
  const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26 }).trim();
  const mains = run('git', 'log', '--first-parent', 'origin/main', '--reverse', '--format=%H %cI')
    .split('\n').map((line) => line.split(' '));
  const onMain = (hash) => {
    for (const [merge, date] of mains) {
      try { run('git', 'merge-base', '--is-ancestor', hash, merge); return minutes(date); } catch { /* not in this merge */ }
    }
    return null;
  };
  const commits = run('git', 'log', '--all', '--no-merges', '--reverse', '--format=%H%x09%h%x09%aI%x09%s')
    .split('\n').map((line) => line.split('\t'))
    // Tool snapshots of the editor are not work of the project; commits after day one are out of the page's range.
    .filter(([, , date, subject]) => !subject.includes('orca checkpoint') && date.startsWith('2026-12-14'))
    .map(([hash, h, date, s]) => ({ h, t: minutes(date), m: onMain(hash), s }));
  const prs = JSON.parse(run('gh', 'pr', 'list', '--state', 'all', '--limit', '100', '--json', 'number,title,state,createdAt,mergedAt,baseRefName'))
    .filter((p) => p.createdAt.startsWith('2026-12-14'))
    .map((p) => ({ n: p.number, s: p.title, state: p.state, base: p.baseRefName, t: minutes(p.createdAt), m: p.mergedAt && minutes(p.mergedAt) }))
    .sort((a, b) => a.n - b.n);
  return { commits, prs };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = new URL('../timeline.html', import.meta.url);
  const data = collect();
  writeFileSync(file, embed(readFileSync(file, 'utf8'), data));
  console.log(`Embedded ${data.commits.length} commits and ${data.prs.length} pull requests`);
}
