// Self-check for the public check of the AI history. Run: node --test scripts/*.test.mjs
// Every fixture is made up and built at run time.
import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { verify } from './verify-ai-history.mjs';

const turn = (type, content, uuid) => JSON.stringify({ type, uuid, timestamp: '2026-01-01T00:00:00Z', message: { content } });
const GOOD = {
  's1.jsonl': [turn('user', 'Build the list.', 'u1'), turn('assistant', [{ type: 'text', text: 'Done.' }], 'u2')].join('\n') + '\n',
  's1.md': '# Session s1\n\n## user\n\nBuild the list.\n\n## assistant\n\nDone.\n',
  's1/subagents/agent-a.jsonl': turn('user', 'Explore the Feed.', 'u1') + '\n',
  's1/subagents/agent-a.md': '# Session s1/subagents/agent-a\n\n## user\n\nExplore the Feed.\n',
};

/** Writes an export folder. `pin: false` leaves the manifest as it was for GOOD, like a merge that changed a file. */
function folder(files, { pin = true } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'verify-test-'));
  const hash = (text) => createHash('sha256').update(text).digest('hex');
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
  const pinned = pin ? files : GOOD;
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ files: Object.fromEntries(Object.entries(pinned).map(([n, t]) => [n, hash(t)])) }));
  writeFileSync(join(dir, 'README.md'), '# AI history\nMail the owner at owner@example.com.\n');
  return dir;
}
const withLine = (line) => ({ ...GOOD, 's1.jsonl': GOOD['s1.jsonl'] + line + '\n' });

test('verify passes a clean export', () => {
  assert.deepEqual(verify(folder(GOOD)), []);
});

test('verify reports each kind of problem by category, without the value', async (t) => {
  const blob = Buffer.from(Array.from({ length: 300 }, (_, i) => (i * 37) % 256)).toString('base64');
  const token = 'ghp_' + 'a1B2'.repeat(10);
  const cases = {
    'embedded binary data': withLine(turn('user', [{ type: 'tool_result', content: blob }], 'u3')),
    'data URL with a payload': withLine(turn('user', [{ type: 'tool_result', content: `data:image/png;base64,${blob.slice(0, 40)}` }], 'u3')),
    'image file header': withLine(turn('user', [{ type: 'tool_result', content: 'iVBORw0KGgo' + blob.slice(0, 60) }], 'u3')),
    'home folder path': withLine(turn('user', [{ type: 'tool_result', content: '/Users/jane/work' }], 'u3')),
    'email address': withLine(turn('user', [{ type: 'tool_result', content: 'jane@example.com' }], 'u3')),
    'injected system block': withLine(turn('user', [{ type: 'tool_result', content: '<system-reminder>rule</system-reminder>' }], 'u3')),
    'device identifier': withLine(turn('user', [{ type: 'tool_result', content: '0000' + '8130-000A1B2C3D4E5F60' }], 'u3')),
    'access token': withLine(turn('user', [{ type: 'tool_result', content: token }], 'u3')),
    'private key': withLine(turn('user', [{ type: 'tool_result', content: '-----BEGIN ' + 'PRIVATE KEY-----' }], 'u3')),
    'thinking block': withLine(turn('assistant', [{ type: 'thinking', thinking: 'A private thought.' }], 'u3')),
    'not valid JSON': withLine('<<<<<<< HEAD'),
    'not a user or assistant turn': withLine(JSON.stringify({ type: 'attachment', timestamp: 't' })),
    'no timestamp': withLine(JSON.stringify({ type: 'user', message: { content: [] } })),
    'duplicate record id': withLine(turn('user', [], 'u1')),
    'does not match the transcript': { ...GOOD, 's1.md': '# Session s1\n\n## user\n\nBuild the list.\n' },
    's1.md: missing': Object.fromEntries(Object.entries(GOOD).filter(([n]) => n !== 's1.md')),
    'no transcript for this file': { ...GOOD, 'old.md': '# Session old\n' },
    'the session that started this agent is missing': Object.fromEntries(Object.entries(GOOD).filter(([n]) => !/^s1\.(jsonl|md)$/.test(n))),
    'the session is exported 2 times': { ...GOOD, 'copy/s1.jsonl': GOOD['s1.jsonl'], 'copy/s1.md': GOOD['s1.md'] },
  };
  for (const [category, files] of Object.entries(cases)) {
    await t.test(category, () => {
      const problems = verify(folder(files)).join('\n');
      assert.ok(problems.includes(category), problems);
      for (const value of [blob.slice(0, 40), token, 'jane']) assert.ok(!problems.includes(value));
    });
  }
});

test('verify sees a file that a merge changed, brought back, or removed', () => {
  const changed = verify(folder({ ...GOOD, 's1.md': GOOD['s1.md'] + '\nA line from another branch.\n' }, { pin: false }));
  assert.deepEqual(changed, ['s1.md: differs from the manifest']);

  const stale = verify(folder({ ...GOOD, 'old.jsonl': '\n', 'old.md': '# Session old\n' }, { pin: false }));
  assert.deepEqual(stale, ['old.jsonl: not in the manifest (stale, or written by an old export)', 'old.md: not in the manifest (stale, or written by an old export)']);

  const dir = folder(GOOD);
  rmSync(join(dir, 's1/subagents'), { recursive: true });
  assert.deepEqual(verify(dir), ['s1/subagents/agent-a.jsonl: in the manifest, but missing', 's1/subagents/agent-a.md: in the manifest, but missing']);

  const none = folder(GOOD);
  rmSync(join(none, 'manifest.json'));
  assert.deepEqual(verify(none), ['manifest.json: missing']);
});

// This is the check that CI runs: it reads only the committed files.
test('the AI history in this repository passes', () => {
  assert.deepEqual(verify(join(dirname(fileURLToPath(import.meta.url)), '../ai-history')), []);
});
