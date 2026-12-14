#!/usr/bin/env node
// Exports the Claude Code transcripts of this project into ai-history/, with private data removed.
// Run: node scripts/export-ai-history.mjs
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT = 'timeleft-test-task';
const PATTERN_FILE = join(homedir(), '.claude/ai-history-private-patterns.txt');
// Every other line type is harness bookkeeping; some of it repeats the owner's private rule files.
const KEEP = new Set(['user', 'assistant']);
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi;
const PUBLIC_EMAILS = ['noreply@anthropic.com', 'git@github.com'];
const isPrivate = (email) => !PUBLIC_EMAILS.includes(email.toLowerCase());

const scrub = (text, patterns) =>
  patterns.reduce(
    (t, pattern) => t.replace(pattern, '[redacted]'),
    text
      .replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '')
      .replace(/\/Users\/[^/\s"'\\]+/g, '~')
      .replace(EMAIL, (m) => (isPrivate(m) ? '[email]' : m)),
  );

const walk = (value, fn) => {
  if (typeof value === 'string') return fn(value);
  if (Array.isArray(value)) return value.map((v) => walk(v, fn));
  if (!value || typeof value !== 'object') return value;
  // Screenshots cannot be pattern-checked, so they go.
  if (value.type === 'base64') return { ...value, data: '[image removed]' };
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [fn(k), walk(v, fn)]));
};

/** A line of the pattern file. It also matches its own source text, because a transcript can quote the file. */
export const toPattern = (source) => new RegExp(`${source}|${RegExp.escape(source)}`, 'gi');

/** One transcript line, cleaned. `null` if the export drops the line. */
export function redactLine(raw, patterns) {
  const line = JSON.parse(raw);
  return KEEP.has(line.type) ? walk(line, (s) => scrub(s, patterns)) : null;
}

/** How many private values are in `text`. The export must reach 0. */
export function leaks(serialized, patterns) {
  // In JSON, a line break before "@AGENTS.md" reads as "n@AGENTS.md", which looks like an address.
  const text = serialized.replace(/\\[nrt]/g, ' ');
  const emails = (text.match(EMAIL) ?? []).filter(isPrivate);
  const homes = text.match(/\/Users\/\w/g) ?? [];
  return emails.length + homes.length + patterns.reduce((n, pattern) => n + (text.match(pattern) ?? []).length, 0);
}

export function toMarkdown(lines) {
  const out = [];
  let role;
  for (const line of lines) {
    if (line.isMeta) continue;
    const content = line.message.content;
    for (const block of typeof content === 'string' ? [{ type: 'text', text: content }] : content) {
      const body =
        block.type === 'text'
          ? block.text.trim()
          : block.type === 'tool_use'
            ? `- \`${block.name}\` ${JSON.stringify(block.input).slice(0, 160)}`
            : '';
      if (!body) continue;
      if (role !== line.type) out.push(`${out.length ? '' : '\n'}## ${(role = line.type)}\n`);
      out.push(body, '');
    }
  }
  return out.join('\n').trimEnd() + '\n';
}

function main() {
  // A missing pattern file throws here: no export without the private list.
  const patterns = readFileSync(PATTERN_FILE, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map(toPattern);
  if (!patterns.length) throw new Error(`${PATTERN_FILE} holds no pattern.`);

  const projects = join(homedir(), '.claude/projects');
  const files = {};
  for (const folder of readdirSync(projects).filter((f) => f.includes(PROJECT))) {
    // Recursive, so subagent transcripts (<session>/subagents/*.jsonl) come too.
    for (const file of readdirSync(join(projects, folder), { recursive: true }).filter((f) => f.endsWith('.jsonl'))) {
      const lines = readFileSync(join(projects, folder, file), 'utf8')
        .split('\n')
        .filter(Boolean)
        .map((raw) => redactLine(raw, patterns))
        .filter(Boolean);
      files[file] = lines.map((l) => JSON.stringify(l)).join('\n') + '\n';
      files[file.replace(/\.jsonl$/, '.md')] = `# Session ${file.replace(/\.jsonl$/, '')}\n` + toMarkdown(lines);
    }
  }

  const leaked = Object.entries(files).filter(([, text]) => leaks(text, patterns) > 0);
  if (leaked.length) {
    console.error(`Private data is still present in: ${leaked.map(([name]) => name).join(', ')}. Nothing written.`);
    process.exit(1);
  }

  const out = join(dirname(fileURLToPath(import.meta.url)), '../ai-history');
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(out, name)), { recursive: true });
    writeFileSync(join(out, name), text);
  }
  console.log(`Exported ${Object.keys(files).length / 2} transcripts to ai-history/.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
