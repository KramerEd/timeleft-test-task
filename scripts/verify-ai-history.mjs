#!/usr/bin/env node
// Checks the exported AI history. It needs only the files in ai-history/: no source transcript, no private list.
// It shares no code with the export script, so a fault in the export cannot hide itself.
// Run: node scripts/verify-ai-history.mjs [folder]
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC_EMAILS = ['noreply@anthropic.com', 'git@github.com'];

// Each check: a category, and a pattern that must not match. A report names the category, never the match.
const TEXT_CHECKS = [
  ['data URL with a payload', /data:[\w.+-]+\\?\/[\w.+-]+(?:;[\w=.-]+)*;base64,[A-Za-z0-9+/\\]{16,}/],
  ['image file header', /(?:iVBORw0KGgo|\/9j\/4|R0lGOD[dl]h|UklGR|JVBERi0)[A-Za-z0-9+/\\]{48,}/],
  ['home folder path', /\/Users\/\w/],
  // A whole block on one transcript line. The bare tag can be a legitimate quote.
  ['injected system block', /<system-reminder>[^\n]*?<\/system-reminder>/],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['access token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_\w{40,}|sk-ant-[\w-]{20,}|sk-[A-Za-z0-9]{32,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,}|AIza[\w-]{35})/],
  ['device identifier', /\b0000[0-9A-F]{4}-[0-9A-F]{16}\b/i],
  ['web token', /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/],
];
const ENCODED = /(?:[A-Za-z0-9+/]|\\\/){200,}|[A-Za-z0-9_-]{200,}/g;
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi;

const sha256 = (text) => createHash('sha256').update(text).digest('hex');

function checkText(text) {
  // In JSON, a line break before "@AGENTS.md" reads as "n@AGENTS.md", which looks like an address.
  const flat = text.replace(/\\[nrt]/g, ' ');
  const found = TEXT_CHECKS.filter(([, pattern]) => pattern.test(flat)).map(([category]) => category);
  // 200 base64 characters in a row are an encoded file. A divider line has few distinct characters and passes.
  if ((flat.match(ENCODED) ?? []).some((run) => new Set(run).size > 16)) found.push('embedded binary data');
  if ((flat.match(EMAIL) ?? []).some((m) => !PUBLIC_EMAILS.includes(m.toLowerCase()))) found.push('email address');
  return found;
}

const texts = (line) =>
  (typeof line.message.content === 'string' ? [line.message.content] : line.message.content.filter((b) => b.type === 'text').map((b) => b.text))
    .map((t) => t.trim())
    .filter(Boolean);

/** Every problem in the exported history at `dir`. An empty list means the history passed. */
export function verify(dir) {
  const problems = [];
  const all = readdirSync(dir, { recursive: true }).map(String).sort();
  const jsonl = all.filter((f) => f.endsWith('.jsonl'));
  const exported = all.filter((f) => f.endsWith('.jsonl') || (f.endsWith('.md') && f !== 'README.md'));

  // The manifest pins every file. A merge that brings back an old transcript breaks it.
  const manifest = existsSync(join(dir, 'manifest.json')) ? JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')).files : null;
  if (!manifest) problems.push('manifest.json: missing');
  for (const f of manifest ? exported : []) {
    if (!(f in manifest)) problems.push(`${f}: not in the manifest (stale, or written by an old export)`);
    else if (manifest[f] !== sha256(readFileSync(join(dir, f)))) problems.push(`${f}: differs from the manifest`);
  }
  for (const f of Object.keys(manifest ?? {})) if (!exported.includes(f)) problems.push(`${f}: in the manifest, but missing`);

  const names = new Map();
  for (const f of jsonl) {
    names.set(basename(f), [...(names.get(basename(f)) ?? []), f]);
    const parent = f.match(/^(.*)\/subagents\/[^/]+$/)?.[1];
    if (parent && !jsonl.includes(`${parent}.jsonl`)) problems.push(`${f}: the session that started this agent is missing`);

    const raw = readFileSync(join(dir, f), 'utf8');
    for (const category of checkText(raw)) problems.push(`${f}: ${category}`);

    const md = f.replace(/\.jsonl$/, '.md');
    if (!all.includes(md)) problems.push(`${md}: missing`);
    const markdown = all.includes(md) ? readFileSync(join(dir, md), 'utf8') : '';
    for (const category of checkText(markdown)) problems.push(`${md}: ${category}`);

    const seen = new Set();
    let position = 0;
    let inSync = true;
    raw.split('\n').forEach((text, i) => {
      if (!text) return;
      const at = `${f}:${i + 1}`;
      let line;
      try {
        line = JSON.parse(text);
      } catch {
        return problems.push(`${at}: not valid JSON`);
      }
      const content = line.message?.content;
      if (!['user', 'assistant'].includes(line.type) || !(typeof content === 'string' || Array.isArray(content)))
        return problems.push(`${at}: not a user or assistant turn`);
      if (content.some?.((b) => /thinking/.test(b?.type))) problems.push(`${at}: thinking block`);
      if (typeof line.timestamp !== 'string') problems.push(`${at}: no timestamp`);
      if (line.uuid && seen.has(line.uuid)) problems.push(`${at}: duplicate record id`);
      seen.add(line.uuid);
      // The Markdown file must hold every text of the transcript, in the same order.
      for (const t of line.isMeta || !inSync || !markdown ? [] : texts(line)) {
        const found = markdown.indexOf(t, position);
        if (found < 0) {
          inSync = false;
          problems.push(`${md}: does not match the transcript from ${at}`);
          break;
        }
        position = found + t.length;
      }
    });
  }
  for (const f of all.filter((f) => f.endsWith('.md') && f !== 'README.md'))
    if (!all.includes(f.replace(/\.md$/, '.jsonl'))) problems.push(`${f}: no transcript for this file`);
  for (const [name, paths] of names) if (paths.length > 1) problems.push(`${name}: the session is exported ${paths.length} times`);
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '../ai-history');
  const problems = verify(dir);
  for (const p of problems) console.error(p);
  console.log(problems.length ? `${problems.length} problems in ${dir}.` : `AI history verified: ${dir}`);
  process.exit(problems.length ? 1 : 0);
}
