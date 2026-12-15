// Self-check for the timeline data script. Run: node --test scripts/*.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { embed, inRange, minutes, ownerMessageTimes, reachedMain } from './timeline-data.mjs';

test('minutes gives the local time of day for any offset in the source', () => {
  assert.equal(minutes('2026-12-14T13:02:55Z'), 15 * 60 + 2);
  assert.equal(minutes('2026-12-14T13:14:26+02:00'), 13 * 60 + 14);
});

test('minutes keeps counting past midnight, and the range is day one and the next day', () => {
  assert.equal(minutes('2026-12-14T22:30:00Z'), 1470); // 00:30 local on the next day
  assert.equal(minutes('2026-12-15T00:30:10+02:00'), 1470);
  assert.ok(inRange(0) && inRange(1470));
  assert.ok(!inRange(minutes('2026-12-13T21:59:00Z')) && !inRange(minutes('2026-12-16T00:00:00+02:00')));
});

test('a commit is on main from the first commit of main that contains it', () => {
  const mains = [['m1', 741], ['m2', 902], ['m3', 940]];
  const contains = { m2: ['a', 'b'], m3: ['a', 'b', 'c'] };
  const isAncestor = (hash, merge) => (contains[merge] ?? []).includes(hash);

  assert.equal(reachedMain('a', mains, isAncestor), 902);
  assert.equal(reachedMain('c', mains, isAncestor), 940);
  // The head of a stacked pull request that was merged into another branch only.
  assert.equal(reachedMain('stacked', mains, isAncestor), null);
});

test('owner messages are the typed turns, not tool results or turns the tools write', () => {
  const turn = (content, more = {}) => JSON.stringify({ type: 'user', timestamp: '2026-12-14T10:00:00Z', message: { role: 'user', content }, ...more });
  const kept = [
    JSON.stringify({ type: 'user', timestamp: '2026-12-14T09:25:00Z', message: { role: 'user', content: 'do the thing' } }),
    JSON.stringify({ type: 'user', timestamp: '2026-12-14T09:30:00Z', message: { role: 'user', content: [{ type: 'text', text: 'yes to all' }] } }),
    JSON.stringify({ type: 'user', timestamp: '2026-12-14T09:31:00Z', message: { role: 'user', content: '<command-name>/handoff</command-name>' } }),
  ];
  const dropped = [
    turn([{ type: 'tool_result', content: 'ok' }]),
    turn('<task-notification>done</task-notification>'),
    turn('<local-command-stdout>Compacted</local-command-stdout>'),
    turn('Generate a short git branch name that summarizes the coding task'),
    turn('This session is being continued from a previous conversation'),
    turn('[Request interrupted by user]'),
    turn("The user hasn't heard from you in a while"),
    turn('[SYSTEM NOTIFICATION - NOT USER INPUT]'),
    turn('Message Type: FINAL_ANSWER', { author: '/root/spec' }),
    turn('prompt of a subagent', { isSidechain: true }),
    turn('injected', { isMeta: true }),
    JSON.stringify({ type: 'assistant', timestamp: '2026-12-14T10:00:00Z', message: { role: 'assistant', content: 'answer' } }),
  ];

  assert.deepEqual(ownerMessageTimes([...dropped, ...kept, ''].join('\n')),
    ['2026-12-14T09:25:00Z', '2026-12-14T09:30:00Z', '2026-12-14T09:31:00Z']);
});

test('embed replaces only the data block and cannot close the script element', () => {
  const html = '<p>story</p><script type="application/json" id="git-data">{"old":1}</script><script>run()</script>';
  const out = embed(html, { commits: [{ s: 'fix </script>' }] });

  assert.ok(out.startsWith('<p>story</p>') && out.endsWith('<script>run()</script>'));
  assert.ok(!out.includes('"old"'));
  assert.equal(out.match(/<\/script>/g).length, 2);
  assert.deepEqual(JSON.parse(out.match(/id="git-data">([\s\S]*?)<\/script>/)[1]), { commits: [{ s: 'fix </script>' }] });
});

test('embed fails when the page has no data block', () => {
  assert.throws(() => embed('<p>story</p>', {}), /no "git-data" block/);
});
