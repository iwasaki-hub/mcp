import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';
let connected = true;
const server = createApp(() => connected).listen(0, '127.0.0.1');
await once(server, 'listening');
const base = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch();
  for (const width of [320,375,768,895,896,897,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},bypassCSP:true});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    connected = true;
    const response = await page.goto(base + '/dashboard');
    assert.equal(response.status(), 200);
    const iconUrl=await page.locator('head link[rel="icon"]').evaluate(e=>e.href);
    assert.equal(iconUrl,base+'/favicon.svg');
    const icon=await page.request.get(iconUrl);
    assert.equal(icon.status(),200);
    assert.match(icon.headers()['content-type'],/image\/svg\+xml/);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('html').getAttribute('lang'), 'ja');
    assert.equal(await page.locator('.state').nth(1).innerText(), '接続済み');
    assert.equal(await page.locator('body').evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(240, 247, 244)');
    const checkWidth = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'overflow at ' + width);
    await checkWidth();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('href'), '#main');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
    for (const link of await page.locator('main a, header a').all()) {
      const box = await link.boundingBox();
      assert.ok(box && box.height >= 44, 'link target height');
    }
    connected = false;
    await page.getByRole('link',{name:'状態を再確認する'}).click();
    assert.equal(await page.locator('.state').nth(1).innerText(), '未接続');
    await checkWidth();
    await page.addStyleTag({content:'html{font-size:200%}'});
    await checkWidth();
    await page.reload();
    await page.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
    await checkWidth();
    await page.getByRole('link',{name:'ヘルスチェック JSON を確認'}).click();
    assert.equal(new URL(page.url()).pathname, '/health');
    assert.match(await page.locator('body').innerText(), /disconnected/);
    assert.deepEqual(errors, []);
    await page.close();
    console.log('EJS browser checks passed: '+width+'px');
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
