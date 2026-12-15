#!/usr/bin/env node
// Exports the AI transcripts of this project (Claude Code and Codex) into ai-history/, with private data removed.
// Run: node scripts/export-ai-history.mjs
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verify } from './verify-ai-history.mjs';

const PROJECT = 'timeleft-test-task';
// A session belongs to the project when its working folder has the project name as one path segment.
const IN_PROJECT = new RegExp(`/${PROJECT}(/|$)`);
// Every other line type is harness bookkeeping; some of it repeats the owner's private rule files.
const KEEP = new Set(['user', 'assistant']);
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi;
const PUBLIC_EMAILS = ['noreply@anthropic.com', 'git@github.com'];
const isPrivate = (email) => !PUBLIC_EMAILS.includes(email.toLowerCase());

const IMAGE = '[image removed]';
const BINARY = '[binary removed]';
const UNRELATED = '[unrelated private content removed]';
// One base64 character. Inside a JSON string that sits in another string, "/" reads as "\/".
const B = String.raw`(?:[A-Za-z0-9+/]|\\/)`;
const DATA_URL = new RegExp(String.raw`data:([\w.+-]+)\\?/[\w.+-]+(?:;[\w=.-]+)*;base64,${B}{16,}={0,2}`, 'g');
// The first bytes of a PNG, JPEG, GIF, WebP or PDF file, in base64.
const FILE_HEADER = new RegExp(String.raw`(?:iVBORw0KGgo|/9j/4|R0lGOD[dl]h|UklGR|JVBERi0)${B}{48,}={0,2}`, 'g');
// No source code has 200 such characters in a row, or 3 full lines of them. Encoded files do.
// The second form is URL-safe base64. A row of one repeated character (a divider line) has few distinct ones and stays.
const LONG_RUN = new RegExp(String.raw`${B}{200,}={0,2}|[A-Za-z0-9_-]{200,}|(?:${B}{60,}={0,2}(?:\\[nr]|\s)+){3,}`, 'g');
const isEncoded = (run) => new Set(run).size > 16;
const SECRETS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----(?:[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----)?/g,
  /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_\w{40,}|sk-ant-[\w-]{20,}|sk-[A-Za-z0-9]{32,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,}|AIza[\w-]{35})/g,
  /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/g,
];
// The hardware id of a physical iPhone or iPad, as device tools print it. Simulator ids are random and stay.
const DEVICE_ID = /\b0000[0-9A-F]{4}-[0-9A-F]{16}\b/gi;
// A path in the owner's home folder, written in one of three ways.
const HOME_PATH = /(?:\/(?:Users|home)\/[^/\s"'\\]+|~|\$HOME)\/[^\s"'\\]+/g;

const scrub = (text, patterns) =>
  [...SECRETS.map((s) => [s, '[secret removed]']), ...patterns.map((p) => [p, '[redacted]'])].reduce(
    (t, [pattern, placeholder]) => t.replace(pattern, placeholder),
    text
      .replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '')
      .replace(DATA_URL, (_, kind) => (kind === 'image' ? IMAGE : BINARY))
      .replace(FILE_HEADER, IMAGE)
      .replace(LONG_RUN, (run) => (isEncoded(run) ? BINARY : run))
      .replace(DEVICE_ID, '[device id removed]')
      .replace(/\/Users\/[^/\s"'\\]+/g, '~')
      .replace(EMAIL, (m) => (isPrivate(m) ? '[email]' : m)),
  );

const walk = (value, fn) => {
  if (typeof value === 'string') return fn(value);
  if (Array.isArray(value)) return value.map((v) => walk(v, fn));
  if (!value || typeof value !== 'object') return value;
  // Screenshots cannot be pattern-checked, so they go. Claude Code stores them in two shapes.
  if (value.type === 'base64') value = { ...value, data: IMAGE };
  if (typeof value.base64 === 'string') value = { ...value, base64: IMAGE };
  // The signature of a thinking block is an encrypted blob. Nobody can read or check it.
  if (typeof value.signature === 'string') value = { ...value, signature: '[signature removed]' };
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [fn(k), walk(v, fn)]));
};

// Home folders that hold public tools: skills, plugins and language runtimes. Every other folder outside
// the project is private by default: other repositories, global rule files, raw transcripts, memories.
const PUBLIC_TOOLS = /^\.(claude\/(skills|plugins)|agents\/skills|codex\/plugins|nvm|volta|npm|cache|local\/share|android|argent)(\/|$)/;

/** True if a tool call names a private home folder path: one outside this project that holds no public tool. */
const readsOutside = (input) =>
  (JSON.stringify(input).match(HOME_PATH) ?? []).some((path) => !IN_PROJECT.test(path) && !PUBLIC_TOOLS.test(path.replace(/^(\/[^/]+\/[^/]+|~|\$HOME)\//, '')));

/** A line of the pattern file. It also matches its own source text, because a transcript can quote the file. */
export const toPattern = (source) => new RegExp(`${source}|${RegExp.escape(source)}`, 'gi');

/**
 * One transcript line, cleaned. `null` if the export drops the line.
 * `outside` collects the ids of tool calls that read another project; pass one set for a whole transcript.
 */
export function redactLine(raw, patterns, outside = new Set()) {
  const line = JSON.parse(raw);
  if (!KEEP.has(line.type)) return null;
  const content = line.message?.content;
  if (typeof content !== 'string' && !Array.isArray(content)) throw new Error('a turn has no message');
  for (const block of Array.isArray(content) ? content : []) {
    // The result of a subagent is its own report, not a file. It stays.
    if (block.type === 'tool_use' && block.name !== 'Agent' && readsOutside(block.input)) outside.add(block.id);
    if (block.type === 'tool_result' && outside.has(block.tool_use_id)) {
      block.content = UNRELATED;
      line.toolUseResult = UNRELATED;
    }
  }
  // Thinking is the model's scratch text. The owner never saw it as a message, and nobody reviewed it for private data.
  if (Array.isArray(content)) {
    line.message.content = content.filter((b) => b.type !== 'thinking' && b.type !== 'redacted_thinking');
    if (content.length && !line.message.content.length) return null;
  }
  return walk(line, (s) => scrub(s, patterns));
}

/** Every kept line of one Claude Code transcript, cleaned. Throws on a line that is not JSON. */
export function redactTranscript(text, patterns) {
  const outside = new Set();
  return text
    .split('\n')
    .filter(Boolean)
    .map((raw, i) => {
      try {
        return redactLine(raw, patterns, outside);
      } catch (error) {
        throw new Error(`line ${i + 1}: ${error instanceof SyntaxError ? 'not valid JSON' : error.message}`);
      }
    })
    .filter(Boolean);
}

// Codex injects these into the user role. The human did not type them.
const CODEX_INJECTED = /^\s*(# AGENTS\.md|<environment_context>|<user_instructions>)/;
const codexText = (items) => (items ?? []).filter((c) => typeof c.text === 'string' && !CODEX_INJECTED.test(c.text)).map((c) => ({ type: 'text', text: c.text }));

/**
 * One Codex rollout as lines in the Claude Code shape, cleaned: messages of the user and the assistant,
 * tool calls and tool results. Instructions, reasoning and bookkeeping are dropped.
 */
export function fromCodex(text, patterns) {
  const outside = new Set();
  const lines = [];
  let sessionId;
  text.split('\n').filter(Boolean).forEach((raw, i) => {
    let record;
    try {
      record = JSON.parse(raw);
    } catch {
      throw new Error(`line ${i + 1}: not valid JSON`);
    }
    const p = record.payload ?? {};
    if (record.type === 'session_meta') sessionId = p.id;
    if (record.type !== 'response_item') return;
    let type, content;
    if (p.type === 'message' && KEEP.has(p.role)) [type, content] = [p.role, codexText(p.content)];
    else if (p.type === 'agent_message') [type, content] = ['user', codexText(p.content)];
    else if (p.type === 'function_call' || p.type === 'custom_tool_call')
      [type, content] = ['assistant', [{ type: 'tool_use', id: p.call_id, name: p.name, input: { input: p.arguments ?? p.input } }]];
    else if (p.type === 'function_call_output' || p.type === 'custom_tool_call_output')
      [type, content] = ['user', [{ type: 'tool_result', tool_use_id: p.call_id, content: p.output }]];
    if (!content?.length) return;
    const line = { type, tool: 'codex', sessionId, uuid: p.id, timestamp: record.timestamp, author: p.author, recipient: p.recipient, message: { role: type, content } };
    lines.push(redactLine(JSON.stringify(line), patterns, outside));
  });
  return lines;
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

const listJsonl = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true })
        .map(String)
        .filter((f) => f.endsWith('.jsonl'))
        .sort()
    : [];

/**
 * Builds the whole export in a temporary folder, checks it, and only then replaces `out`.
 * Throws, and leaves `out` as it was, on any problem. A message names a file and a category, never a value.
 */
export function exportHistory({ projects, codex, patternFile, out }) {
  // A missing pattern file throws here: no export without the private list.
  const patterns = readFileSync(patternFile, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map(toPattern);
  if (!patterns.length) throw new Error(`${patternFile} holds no pattern.`);

  const files = new Map();
  let skipped = 0;
  const add = (name, source, lines) => {
    if (files.has(`${name}.jsonl`)) throw new Error(`Two transcripts export to ${name}.jsonl: ${source} is the second one.`);
    files.set(`${name}.jsonl`, lines.map((l) => JSON.stringify(l)).join('\n') + '\n');
    files.set(`${name}.md`, `# Session ${name}\n` + toMarkdown(lines));
  };
  const read = (source, convert) => {
    try {
      return convert(readFileSync(source, 'utf8'), patterns);
    } catch (error) {
      throw new Error(`${source.replace(homedir(), '~')}: ${error.message}`);
    }
  };

  for (const folder of readdirSync(projects).filter((f) => f.includes(PROJECT)).sort()) {
    // Recursive, so subagent transcripts (<session>/subagents/*.jsonl) come too.
    for (const file of listJsonl(join(projects, folder))) {
      const source = join(projects, folder, file);
      const cwd = readFileSync(source, 'utf8').match(/"cwd":"([^"]*)"/)?.[1];
      // The folder name is only a hint. A transcript from another project does not come in.
      if (cwd && !IN_PROJECT.test(cwd)) skipped++;
      else add(file.replace(/\.jsonl$/, ''), source, read(source, redactTranscript));
    }
  }

  for (const file of listJsonl(codex)) {
    const source = join(codex, file);
    const text = readFileSync(source, 'utf8');
    let meta = {};
    try {
      meta = JSON.parse(text.slice(0, text.indexOf('\n'))).payload ?? {};
    } catch {
      // Not a rollout of this project: the check below drops it.
    }
    // A "guardian" session is the automatic reviewer of tool permissions. It only repeats its parent.
    if (!IN_PROJECT.test(meta.cwd ?? '') || meta.source?.subagent?.other === 'guardian') continue;
    const name = meta.parent_thread_id ? `${meta.parent_thread_id}/subagents/${meta.id}` : meta.id;
    add(`codex/${name}`, source, read(source, fromCodex));
  }

  for (const [name, text] of files)
    if (leaks(text, patterns) > 0) throw new Error(`Private data is still present in ${name}. Nothing written.`);

  mkdirSync(dirname(out), { recursive: true });
  const temp = mkdtempSync(`${out}.tmp-`);
  try {
    const sha256 = (text) => createHash('sha256').update(text).digest('hex');
    const names = [...files.keys()].sort();
    for (const name of names) {
      mkdirSync(dirname(join(temp, name)), { recursive: true });
      writeFileSync(join(temp, name), files.get(name));
    }
    writeFileSync(join(temp, 'manifest.json'), JSON.stringify({ files: Object.fromEntries(names.map((n) => [n, sha256(files.get(n))])) }, null, 2) + '\n');
    if (existsSync(join(out, 'README.md'))) cpSync(join(out, 'README.md'), join(temp, 'README.md'));

    const problems = verify(temp);
    if (problems.length) throw new Error(`The export failed its check. Nothing written.\n${problems.slice(0, 20).join('\n')}`);

    const before = listJsonl(out);
    const stale = before.filter((f) => !files.has(f));
    rmSync(out, { recursive: true, force: true });
    renameSync(temp, out);
    return { transcripts: files.size / 2, skipped, stale };
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const { transcripts, skipped, stale } = exportHistory({
      projects: join(homedir(), '.claude/projects'),
      codex: join(homedir(), '.codex/sessions'),
      patternFile: join(homedir(), '.claude/ai-history-private-patterns.txt'),
      out: join(dirname(fileURLToPath(import.meta.url)), '../ai-history'),
    });
    if (skipped) console.log(`Skipped ${skipped} transcripts of other projects.`);
    if (stale.length) console.log(`Removed ${stale.length} stale transcripts: ${stale.join(', ')}`);
    console.log(`Exported ${transcripts} transcripts to ai-history/.`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
