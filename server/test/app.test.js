import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { spawnSync } from 'node:child_process';
import { createApp } from '../src/app.js';
import { connectDatabase } from '../src/db.js';

test('HTTP routes and database readiness', async () => {
  let connected = true;
  const server = createApp(() => connected).listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const url = 'http://127.0.0.1:' + server.address().port;
    const root = await fetch(url);
    assert.equal(root.status, 200);
    assert.deepEqual(await root.json(), { status: 'ok' });
    for (const state of [true, false]) {
      connected = state;
      const response = await fetch(url + '/health');
      assert.equal(response.status, state ? 200 : 503);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.equal(response.headers.get('x-powered-by'), null);
      assert.deepEqual(await response.json(), {
        status: state ? 'ok' : 'unavailable',
        database: state ? 'connected' : 'disconnected'
      });
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('missing URI is rejected', async () => {
  await assert.rejects(connectDatabase(''), /MONGODB_URI is required/);
});

test('startup fails without printing credentials', () => {
  const result = spawnSync(process.execPath, ['src/index.js'], {
    env: { ...process.env, MONGODB_URI: 'invalid-secret-marker' },
    encoding: 'utf8', timeout: 15000
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Startup failed/);
  assert.doesNotMatch(result.stdout + result.stderr, /invalid-secret-marker/);
});
