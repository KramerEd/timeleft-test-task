// Self-check for the export. Run: node --test scripts/*.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leaks, redactLine, toMarkdown, toPattern } from './export-ai-history.mjs';

const patterns = [toPattern('employee[-_]42')];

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
