// Self-check for the export. Run: node --test scripts/*.test.mjs
// Every fixture is made up. Encoded payloads and tokens are built at run time, so no real value sits in this file.
import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
// A namespace import: against an older export script, a missing function fails one test, not the whole file.
import * as exporter from './export-ai-history.mjs';

const { leaks, redactLine, toMarkdown, toPattern } = exporter;
const patterns = [toPattern('employee[-_]42')];

const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(300, 7)]).toString('base64');
const BLOB = Buffer.from(Array.from({ length: 300 }, (_, i) => (i * 37) % 256)).toString('base64');
const TOKEN = 'ghp_' + 'a1B2'.repeat(10);
const HOME = '/Users/jane';
const user = (content, extra = {}) => JSON.stringify({ type: 'user', timestamp: 't', cwd: `${HOME}/work/timeleft-test-task`, message: { content }, ...extra });
const assistant = (content) => JSON.stringify({ type: 'assistant', timestamp: 't', message: { content } });
const clean = (raw) => JSON.stringify(redactLine(raw, patterns));

const fixture = JSON.stringify({
  type: 'user',
  cwd: '/Users/jane/work/app',
  message: {
    content: [
      {
        type: 'text',
        text: 'Fix the list.<system-reminder>\nprivate rule\n</system-reminder> Mail jane@example.com, id EMPLOYEE-42, pattern employee[-_]42.',
      },
      { type: 'image', source: { type: 'base64', data: 'AAAA' } },
    ],
  },
});

test('redactLine removes every private value and keeps the prompt', () => {
  assert.ok(leaks(fixture, patterns) > 0);

  const line = redactLine(fixture, patterns);
  const out = JSON.stringify(line);

  assert.equal(leaks(out, patterns), 0);
  assert.equal(line.cwd, '~/work/app');
  assert.equal(line.message.content[0].text, 'Fix the list. Mail [email], id [redacted], pattern [redacted].');
  assert.equal(line.message.content[1].source.data, '[image removed]');
});

test('redactLine keeps public addresses and drops service lines', () => {
  const commit = JSON.stringify({ type: 'assistant', message: { content: 'Co-Authored-By: Claude <noreply@anthropic.com>' } });
  assert.match(redactLine(commit, patterns).message.content, /noreply@anthropic\.com/);
  assert.equal(redactLine(JSON.stringify({ type: 'attachment', attachment: { content: 'private rule' } }), patterns), null);
});

test('toMarkdown prints the turns, and each tool call as one line', () => {
  const md = toMarkdown([
    { type: 'user', message: { content: 'Run the tests' } },
    { type: 'user', isMeta: true, message: { content: 'injected skill text' } },
    { type: 'assistant', message: { content: [{ type: 'thinking', thinking: 'hm' }, { type: 'text', text: 'Running.' }] } },
    { type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Bash', input: { command: 'npm test\n--watch' } }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', content: 'ok' }] } },
  ]);
  assert.equal(md, '\n## user\n\nRun the tests\n\n## assistant\n\nRunning.\n\n- `Bash` {"command":"npm test\\n--watch"}\n');
});

// The confirmed leak: Claude Code keeps a second copy of a screenshot in toolUseResult.file.base64.
test('redactLine removes an image stored in toolUseResult.file.base64', () => {
  const raw = user([{ type: 'tool_result', tool_use_id: 'a', content: [{ type: 'image', source: { type: 'base64', data: PNG } }] }], {
    toolUseResult: { type: 'image', file: { base64: PNG, type: 'image/png', originalSize: 308 } },
  });
  const line = redactLine(raw, patterns);

  assert.ok(!JSON.stringify(line).includes(PNG.slice(0, 40)));
  assert.equal(line.toolUseResult.file.base64, '[image removed]');
  assert.equal(line.toolUseResult.file.type, 'image/png', 'the safe metadata stays');
  assert.equal(line.message.content[0].content[0].source.data, '[image removed]');
});

test('redactLine removes encoded files in every shape, and several in one result', () => {
  const nested = { stdout: `saved\n${PNG}\ndone`, attachments: [{ items: [{ payload: BLOB }, { url: `data:image/png;base64,${PNG}` }] }] };
  const raw = user(
    [
      { type: 'tool_result', tool_use_id: 'a', content: `<img src="data:image/jpeg;base64,${BLOB}"> and data:application/pdf;base64,${BLOB}` },
      // The same data, as JSON inside a string.
      { type: 'tool_result', tool_use_id: 'b', content: JSON.stringify(JSON.stringify(nested)) },
      { type: 'tool_result', tool_use_id: 'c', content: BLOB.replaceAll('/', '_').replaceAll('+', '-') },
      { type: 'tool_result', tool_use_id: 'd', content: BLOB.match(/.{1,64}/g).join('\n') },
    ],
    { toolUseResult: nested },
  );
  const out = clean(raw);

  for (const payload of [PNG, BLOB]) assert.ok(!out.includes(payload.slice(8, 48)), 'no part of a payload survives');
  assert.match(out, /<img src=\\"\[image removed\]\\"> and \[binary removed\]/);
  assert.match(out, /saved\\n\[image removed\]\\ndone/);
});

test('redactLine removes thinking and keeps the rest of the turn', () => {
  const thought = { type: 'thinking', thinking: 'The list is slow.', signature: BLOB };
  const line = redactLine(assistant([thought, { type: 'text', text: 'I will profile the list.' }]), patterns);
  assert.deepEqual(line.message.content, [{ type: 'text', text: 'I will profile the list.' }]);
  // A turn that held only thinking has nothing left to show.
  assert.equal(redactLine(assistant([thought]), patterns), null);
  assert.equal(redactLine(assistant([{ type: 'redacted_thinking', data: BLOB }]), patterns), null);
});

test('redactLine removes the hardware id of a physical device and keeps a simulator id', () => {
  const out = clean(user([{ type: 'tool_result', content: 'device 0000' + '8130-000A1B2C3D4E5F60, simulator 6255C9C0-A574-489B-BABA-4A40DACFCC34' }]));
  assert.ok(out.includes('device [device id removed], simulator 6255C9C0-A574-489B-BABA-4A40DACFCC34'), out);
});

test('redactLine removes tokens and private keys', () => {
  const key = ['-----BEGIN RSA PRIVATE KEY-----', 'abc', '-----END RSA PRIVATE KEY-----'].join('\n');
  const out = clean(user([{ type: 'tool_result', tool_use_id: 'a', content: `GITHUB_TOKEN=${TOKEN}\n${key}\nnext line` }]));
  assert.ok(!out.includes(TOKEN) && !out.includes('PRIVATE KEY'));
  assert.match(out, /GITHUB_TOKEN=\[secret removed\]\\n\[secret removed\]\\nnext line/);
});

test('the source code of this project, long lines and failed attempts stay as they are', () => {
  const code = `export const formatEventTime = (iso: string) => new Intl.DateTimeFormat('en', { hour: 'numeric' }).format(new Date(iso));\n${'-'.repeat(300)}\n${'x'.repeat(300)}`;
  const turns = [
    user('The sort is wrong again. Seats left must count only seats a user can book.'),
    assistant([{ type: 'text', text: 'My first fix was wrong: it sorted by capacity. I reverted it.' }, { type: 'tool_use', id: 'a', name: 'Read', input: { file_path: `${HOME}/work/timeleft-test-task/domain/formatEventTime.ts` } }]),
    user([{ type: 'tool_result', tool_use_id: 'a', is_error: true, content: code }], { toolUseResult: { file: { content: code } } }),
  ];
  const lines = exporter.redactTranscript(turns.join('\n'), patterns);

  assert.equal(lines[0].message.content, 'The sort is wrong again. Seats left must count only seats a user can book.');
  assert.equal(lines[1].message.content[0].text, 'My first fix was wrong: it sorted by capacity. I reverted it.');
  assert.equal(lines[1].message.content[1].input.file_path, '~/work/timeleft-test-task/domain/formatEventTime.ts');
  assert.equal(lines[2].message.content[0].content, code);
  assert.equal(lines[2].message.content[0].is_error, true);
  assert.equal(lines[2].toolUseResult.file.content, code);
});

// The confirmed leak: a research agent read the owner's other repository, and the file contents came into the export.
test('redactTranscript removes what a tool read outside the project, and keeps the call', () => {
  const secretSource = 'export const fleetMargin = 0.37; // other-repo business rule';
  const turns = [
    assistant([
      { type: 'text', text: 'I will look at how the other app draws its intro.' },
      { type: 'tool_use', id: 'read', name: 'Read', input: { file_path: `${HOME}/work/other-repo/src/intro.tsx` } },
      { type: 'tool_use', id: 'bash', name: 'Bash', input: { command: 'cat ~/work/other-repo/.env' } },
      { type: 'tool_use', id: 'skill', name: 'Read', input: { file_path: `${HOME}/.claude/skills/expo/SKILL.md` } },
      { type: 'tool_use', id: 'agent', name: 'Agent', input: { prompt: `Study ${HOME}/work/other-repo and report.` } },
      { type: 'tool_use', id: 'rules', name: 'Bash', input: { command: 'cat $HOME/.claude/rules/private.md' } },
    ]),
    user([{ type: 'tool_result', tool_use_id: 'rules', content: 'A private global rule.' }]),
    user([{ type: 'tool_result', tool_use_id: 'read', content: secretSource }], { toolUseResult: { file: { content: secretSource } } }),
    user([{ type: 'tool_result', tool_use_id: 'bash', content: [{ type: 'text', text: secretSource }] }], { toolUseResult: { stdout: secretSource } }),
    user([{ type: 'tool_result', tool_use_id: 'skill', content: 'Use Expo Router.' }]),
    user([{ type: 'tool_result', tool_use_id: 'agent', content: 'The other app opens with a circle. We can reuse the idea.' }]),
  ];
  const lines = exporter.redactTranscript(turns.join('\n'), patterns);
  const out = JSON.stringify(lines);

  assert.ok(!out.includes('fleetMargin') && !out.includes('A private global rule'));
  assert.equal(lines[1].message.content[0].content, '[unrelated private content removed]', 'a private tool folder is outside the project too');
  assert.equal(lines[2].message.content[0].content, '[unrelated private content removed]');
  assert.equal(lines[2].toolUseResult, '[unrelated private content removed]');
  assert.equal(lines[3].message.content[0].content, '[unrelated private content removed]');
  assert.equal(lines[0].message.content[1].input.file_path, '~/work/other-repo/src/intro.tsx', 'the call shows what the agent read');
  assert.equal(lines[0].message.content[0].text, 'I will look at how the other app draws its intro.');
  assert.equal(lines[4].message.content[0].content, 'Use Expo Router.', 'a public skill is not private');
  assert.equal(lines[5].message.content[0].content, 'The other app opens with a circle. We can reuse the idea.', 'the report of the agent stays');
});

test('redactTranscript names the line of malformed or incomplete input, not its content', () => {
  assert.throws(() => exporter.redactTranscript(`${user('ok')}\n{"type":"user","mess`, patterns), /^Error: line 2: not valid JSON$/);
  assert.throws(() => exporter.redactTranscript(JSON.stringify({ type: 'assistant', timestamp: 't' }), patterns), /line 1: a turn has no message/);
});

test('fromCodex keeps the conversation and the tool calls, and drops instructions and reasoning', () => {
  const item = (payload) => JSON.stringify({ timestamp: 't', type: 'response_item', payload });
  const rollout = [
    JSON.stringify({ timestamp: 't', type: 'session_meta', payload: { id: 's1', cwd: `${HOME}/work/timeleft-test-task`, base_instructions: { text: 'private base' } } }),
    item({ type: 'message', role: 'developer', content: [{ type: 'input_text', text: 'private developer rule' }] }),
    item({ type: 'message', role: 'user', id: 'm1', content: [{ type: 'input_text', text: '# AGENTS.md instructions\nprivate global rule' }, { type: 'input_text', text: 'Review the export script.' }] }),
    item({ type: 'reasoning', encrypted_content: BLOB }),
    item({ type: 'function_call', name: 'exec_command', call_id: 'c1', arguments: '{"cmd":"git log"}' }),
    item({ type: 'function_call_output', call_id: 'c1', output: [{ type: 'input_text', text: `ok ${HOME}/work/timeleft-test-task` }] }),
    item({ type: 'message', role: 'assistant', content: [{ type: 'output_text', text: 'The script misses file.base64.' }] }),
  ].join('\n');
  const lines = exporter.fromCodex(rollout, patterns);
  const out = JSON.stringify(lines);

  assert.ok(!/private|base_instructions/.test(out) && !out.includes(BLOB.slice(0, 40)));
  assert.deepEqual(lines.map((l) => l.type), ['user', 'assistant', 'user', 'assistant']);
  assert.equal(lines[0].sessionId, 's1');
  assert.equal(toMarkdown(lines), '\n## user\n\nReview the export script.\n\n## assistant\n\n- `exec_command` {"input":"{\\"cmd\\":\\"git log\\"}"}\n\nThe script misses file.base64.\n');
});

// A whole export, from made-up source folders to the output folder.
function sandbox() {
  const root = mkdtempSync(join(tmpdir(), 'ai-history-test-'));
  const paths = { projects: join(root, 'projects'), codex: join(root, 'codex'), patternFile: join(root, 'patterns.txt'), out: join(root, 'repo/ai-history') };
  const write = (file, text) => (mkdirSync(join(file, '..'), { recursive: true }), writeFileSync(file, text));
  write(paths.patternFile, '# the private list\nemployee[-_]42\n');
  write(join(paths.projects, '-Users-jane-work-timeleft-test-task/s1.jsonl'), [user('Build the list. I am employee-42.'), assistant([{ type: 'text', text: 'Done.' }])].join('\n') + '\n');
  write(join(paths.projects, '-Users-jane-work-timeleft-test-task/s1/subagents/agent-a.jsonl'), user('Explore the Feed.') + '\n');
  // The folder name matches, but the session ran in another project.
  write(join(paths.projects, '-Users-jane-work-not-timeleft-test-task-notes/other.jsonl'), JSON.stringify({ type: 'user', timestamp: 't', cwd: `${HOME}/work/notes`, message: { content: 'Private notes.' } }) + '\n');
  write(join(paths.out, 'README.md'), '# AI history\n');
  return { ...paths, write };
}
const snapshot = (dir) => Object.fromEntries(readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => [join(e.parentPath, e.name), readFileSync(join(e.parentPath, e.name), 'utf8')]));

test('exportHistory writes clean pairs, a manifest, and the same bytes on a second run', () => {
  const box = sandbox();
  box.write(join(box.out, 'old-session.jsonl'), 'a stale transcript with private data\n');

  const result = exporter.exportHistory(box);
  const first = snapshot(box.out);

  assert.deepEqual(result, { transcripts: 2, skipped: 1, stale: ['old-session.jsonl'] });
  assert.deepEqual(readdirSync(box.out, { recursive: true }).sort(), ['README.md', 'manifest.json', 's1', 's1.jsonl', 's1.md', 's1/subagents', 's1/subagents/agent-a.jsonl', 's1/subagents/agent-a.md']);
  assert.match(first[join(box.out, 's1.jsonl')], /I am \[redacted\]/);
  assert.equal(first[join(box.out, 's1.md')], '# Session s1\n\n## user\n\nBuild the list. I am [redacted].\n\n## assistant\n\nDone.\n');

  exporter.exportHistory(box);
  assert.deepEqual(snapshot(box.out), first);
});

test('exportHistory changes nothing when a check fails', async (t) => {
  const cases = {
    'a missing pattern file': (box) => (box.patternFile = join(box.out, 'none.txt')),
    'an empty pattern file': (box) => box.write(box.patternFile, '# only a comment\n\n'),
    'a malformed transcript': (box) => box.write(join(box.projects, '-Users-jane-work-timeleft-test-task/s2.jsonl'), '{"type":"user","mess'),
    'a turn with no message': (box) => box.write(join(box.projects, '-Users-jane-work-timeleft-test-task/s2.jsonl'), '{"type":"user","timestamp":"t"}\n'),
    'two transcripts with one output name': (box) => box.write(join(box.projects, '-Users-jane-orca-timeleft-test-task-koi/s1.jsonl'), user('Another worktree.') + '\n'),
  };
  for (const [name, breakIt] of Object.entries(cases)) {
    await t.test(name, () => {
      const box = sandbox();
      exporter.exportHistory(box);
      const before = snapshot(join(box.out, '..'));
      breakIt(box);
      assert.throws(() => exporter.exportHistory(box));
      assert.deepEqual(snapshot(join(box.out, '..')), before, 'no file changed, no temporary folder left');
    });
  }
});

test('exportHistory stops when the final check still finds a private value', () => {
  const box = sandbox();
  exporter.exportHistory(box);
  const before = snapshot(join(box.out, '..'));
  // The cleaning reads a tab here. The final check reads the JSON text, where the tab is an escape that it flattens.
  box.write(join(box.projects, '-Users-jane-work-timeleft-test-task/s2.jsonl'), user('badge\t777') + '\n');
  box.write(box.patternFile, 'badge 777\n');

  assert.throws(() => exporter.exportHistory(box), /Private data is still present in s2\.jsonl/);
  assert.deepEqual(snapshot(join(box.out, '..')), before);
});
