import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { gzipSync } from 'node:zlib';
import { createApp } from '../src/app.js';

test('EJS dashboard is read-only, renders both connection states and meets budget', async () => {
  let connected = true;
  const server = createApp(() => connected).listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const icon = await fetch(base + '/favicon.svg');
    assert.equal(icon.status, 200);
    assert.match(icon.headers.get('content-type'), /image\/svg\+xml/);
    assert.match(await icon.text(), /<svg\b/);
    const css = await fetch(base + '/dashboard.css');
    assert.equal(css.status, 200);
    assert.match(css.headers.get('content-type'), /text\/css/);
    const cssText = await css.text();
    for (const state of [true, false]) {
      connected = state;
      const response = await fetch(base + '/dashboard?connected=malicious-marker');
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type'), /text\/html/);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.match(response.headers.get('content-security-policy'), /default-src 'none'/);
      const html = await response.text();
      assert.match(html, /rel="icon" type="image\/svg\+xml" href="\/favicon.svg"/);
      assert.match(response.headers.get('content-security-policy'), /img-src 'self'/);
      assert.match(html, /<html lang="ja">/);
      assert.match(html, /サーバーダッシュボード/);
      assert.match(html, state ? />接続済み</ : />未接続</);
      assert.doesNotMatch(html, /malicious-marker|mongodb\+srv:\/\/|MONGODB_URI|<script\b/);
      assert.match(html, /href="\/health"/);
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      const bytes = gzipSync(html).length + gzipSync(cssText).length;
      console.log('EJS HTML+CSS gzip: ' + (bytes/1024).toFixed(2) + ' KiB');
      assert.ok(bytes <= 100 * 1024);
    }
    assert.equal((await fetch(base + '/dashboard', { method: 'POST' })).status, 404);
    assert.equal((await fetch(base + '/.env')).status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
