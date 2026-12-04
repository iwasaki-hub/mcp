import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'});
let browser;
try {
 const base='http://127.0.0.1:4173/mcp/';
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch();
 for(const width of [320,375,768,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);await page.locator('main h1').waitFor();
  assert.equal(await page.locator('main h1').count(),1);
  await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'#main');
  const links=await page.locator('main a.record-link').evaluateAll(es=>es.map(e=>e.href));
  assert.ok(links.length>=3);
  for(const link of links){
   await page.goto(link);await page.locator('main h1').waitFor();
   assert.ok(!(await page.locator('main').innerText()).includes('ページが見つかりません'));
   for(const img of await page.locator('main img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width+' '+link);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
} finally {await browser?.close();server.kill();}
