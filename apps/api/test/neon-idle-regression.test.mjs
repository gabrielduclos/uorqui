import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
test('periodic Render liveness cannot hit Neon and readiness still checks schema', () => {
  assert.match(read('../../../render.yaml'), /healthCheckPath: \/health\s*\n/);
  const server = read('../src/server.ts');
  assert.match(server, /app\.get\('\/health', async \(\) => \(\{\s*ok: true,\s*service: 'uorqui-api',\s*database: 'not_checked'/);
  assert.match(server, /app\.inject\(\{ method: 'GET', url: '\/health\/db' \}\)/);
});
test('background scans allow idle time and align with the keepalive schedule', () => {
  const poll = read('../src/mail-poller.ts');
  assert.match(poll, /MAIL_POLL_INTERVAL_MS \?\? 900_000/);
  assert.match(poll, /interval - \(Date\.now\(\) % interval\)/);
  const worker = read('../../web/worker/index.ts');
  assert.match(worker, /new Date\(scheduledAt\)\.getUTCMinutes\(\) % 30 !== 0\) return;[\s\S]*await flushAccountMediaCleanup/);
  assert.match(worker, /new URL\('\/health', origin\)/);
});
test('both SSE listeners release the connection only after the last subscriber', () => {
  for (const path of ['../src/dm-events.ts','../src/community-events.ts']) {
    const code = read(path);
    assert.match(code, /function releaseIdleListener\(\)\s*\{\s*if\s*\(subscribers\.size\s*!==\s*0\)\s*return;/);
    assert.match(code, /releaseIdleListener\(\);/);
    assert.match(code, /if\s*\(closing\s*\|\|\s*subscribers\.size\s*===\s*0\)\s*\{\s*await connection\.end/);
  }
  assert.match(read('../src/community-routes.ts'), /if\(ended\|\|response\.destroyed\)\{unsubscribe\(\);finish\(\);return;\}/);
});
