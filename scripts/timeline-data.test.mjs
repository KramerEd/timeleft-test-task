// Self-check for the timeline data script. Run: node --test scripts/*.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { embed, minutes } from './timeline-data.mjs';

test('minutes gives the local time of day for any offset in the source', () => {
  assert.equal(minutes('2026-12-14T13:02:55Z'), 15 * 60 + 2);
  assert.equal(minutes('2026-12-14T13:14:26+02:00'), 13 * 60 + 14);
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
