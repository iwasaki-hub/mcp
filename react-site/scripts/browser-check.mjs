import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
const expectedRender = readdirSync(new URL('../../docs/render/', import.meta.url)).filter(f => f.endsWith('.md') && /^---\r?\n[\s\S]*?\r?\nlearning_record: true\r?\n/.test(readFileSync(new URL('../../docs/render/'+f, import.meta.url),'utf8'))).sort();
assert.ok(expectedRender.length >= 7);
const serverDashboardUrl = 'https://mcp-learning-api.onrender.com/dashboard';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'});
let browser;
try {
 const base='http://127.0.0.1:4173/mcp/';
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch();
 for(const width of [320,375,768,895,896,897,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);await page.locator('main h1').waitFor();
  assert.equal(await page.locator('main h1').count(),1);
  const favicon=page.locator('head link[rel="icon"]');
  assert.equal(await favicon.count(),1);
  const iconUrl=await favicon.evaluate(e=>e.href);
  assert.equal(iconUrl,base+'favicon.svg');
  const iconResponse=await page.request.get(iconUrl);
  assert.equal(iconResponse.status(),200);
  assert.match(iconResponse.headers()['content-type'],/image\/svg\+xml/);
  assert.match(await iconResponse.text(),/<svg\b/);
  assert.ok(await page.locator('header svg.lab-icon').count()>0);
  assert.equal(await page.locator('svg.lab-icon:not([aria-hidden="true"])').count(),0);
  assert.ok(!(await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name))).some(n=>/\/(Dashboard|RecordDetail|Records)-[^/]+\.js$/.test(n)),'Home must not fetch lazy route chunks');
  await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'#main');
  const course=page.locator('#render-course');
  const renderLinks=course.locator('ol a');assert.equal(await renderLinks.count(),expectedRender.length);
  assert.deepEqual(await renderLinks.evaluateAll(es=>es.map(e=>new URL(e.href).pathname.split('/').at(-1))),expectedRender.map(f=>f.replace(/\.md$/,'.html')));
  const serverLink=course.getByRole('link',{name:'サーバーダッシュボード（EJS）'});
  assert.equal(await serverLink.getAttribute('href'),serverDashboardUrl);
  assert.equal(await serverLink.getAttribute('target'),null);
  await page.route(serverDashboardUrl,route=>route.fulfill({status:200,contentType:'text/html',body:'<h1>External navigation test</h1>'}));
  await serverLink.focus();await page.keyboard.press('Enter');await page.waitForURL(serverDashboardUrl);
  await page.goBack();await page.locator('#hero-title').waitFor();
  await page.unroute(serverDashboardUrl);
  const firstRender=await renderLinks.first().getAttribute('href');
  assert.ok(firstRender.endsWith('/01-render-overview.html'));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'home overflow '+width);
  await renderLinks.first().focus();await page.keyboard.press('Enter');
  await page.locator('main h1').waitFor();assert.ok(new URL(page.url()).pathname.endsWith('/01-render-overview.html'));
  await page.getByRole('link',{name:'次へ：02 Render MCP の利用'}).click();
  await page.waitForURL('**/02-render-mcp.html');
  await page.getByRole('link',{name:'学習ホームへ戻る'}).click();await page.locator('#hero-title').waitFor();
  const dashboard=page.locator('#dashboard');
  await page.evaluate(()=>{window.__spaMarker=123});
  assert.ok(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--chakra-colors-emerald-lab-accent').trim().length>0),'Chakra theme token');
  const toggle=page.locator('.menu-toggle');
  if(width<896){
   assert.equal(await toggle.isVisible(),true);
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   const size=await toggle.boundingBox();assert.ok(size.width>=44&&size.height>=44);
   await toggle.focus();await page.keyboard.press('Enter');
   assert.equal(await toggle.getAttribute('aria-expanded'),'true');
   await page.keyboard.press('Tab');await page.keyboard.press('Escape');
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   assert.equal(await toggle.evaluate(e=>document.activeElement===e),true);
   await toggle.click();
  }else{assert.equal(await toggle.isVisible(),false);}
  const visibleNav=page.locator('.learning-nav:visible');
  assert.equal(await visibleNav.count(),1);
  assert.equal(await visibleNav.locator('> ul.side-list > li').count(),6);
  assert.equal(await visibleNav.locator('.side-group').count(),0);
  assert.equal(await visibleNav.locator('.side-empty').count(),1);
  assert.equal(await visibleNav.locator('.side-link[aria-current="page"]').count(),1);
  for(const link of await visibleNav.locator('.side-link').all()){
    const bounds=await link.boundingBox();assert.ok(bounds&&bounds.height>=44);
    assert.equal(await link.evaluate(e=>getComputedStyle(e).flexDirection),'row');
  }
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'navigation overflow '+width);
  const showAll=visibleNav.getByRole('checkbox',{name:'未学習の記事も表示'});
  await showAll.check();
  assert.equal(await visibleNav.locator('.side-sublist[aria-label="Render"] > li').count(),expectedRender.length);
  const lessonLink=visibleNav.locator('.side-sublist[aria-label="Render"] a').first();
  const lessonHref=await lessonLink.getAttribute('href');
  await lessonLink.click();
  await page.waitForURL(url=>url.pathname===lessonHref);
  await page.locator('main article h1').waitFor();
  if(width<896)await toggle.click();
  await showAll.uncheck();
  assert.equal(await visibleNav.locator('.side-sublist a[aria-current="page"]').count(),1);
  await visibleNav.getByRole('link',{name:/学習ホーム/}).click();
  await page.locator('#hero-title').waitFor();
  if(width<896)await toggle.click();
  assert.equal(await visibleNav.locator('.side-group').count(),0);
  const externalHeader=page.locator('header a[href="'+serverDashboardUrl+'"]:visible');
  assert.equal(await externalHeader.count(),1);
  const externalSize=await externalHeader.boundingBox();assert.ok(externalSize.height>=44);
  if(width>=896)assert.equal(await page.locator('.learning-sidebar a[href="'+serverDashboardUrl+'"]:visible').count(),1);
  const headerLink=page.locator('header a[href$="/dashboard/"]:visible');
  assert.equal(await headerLink.count(),1);
  await headerLink.focus();await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).pathname,'/mcp/dashboard/');
  if(width<896)assert.equal(await toggle.getAttribute('aria-expanded'),'false');
  else await page.locator('.learning-sidebar a[href$="/dashboard/"]').click();
  await dashboard.waitFor();assert.equal(await dashboard.locator('.dashboard-stats > div').count(),4);assert.equal(await dashboard.locator('.dashboard-service').filter({has:page.getByRole('heading',{name:'Render',exact:true})}).locator('li').count(),expectedRender.length);assert.equal(await dashboard.locator('.dashboard-stats svg.lab-icon').count(),4);
  assert.equal(await page.evaluate(()=>window.__spaMarker),123);
  await page.goBack();await page.locator('#hero-title').waitFor();await page.goForward();await dashboard.waitFor();
  const contrast=await page.evaluate(()=>{
   const css=getComputedStyle(document.documentElement);
   const lum=hex=>{const a=hex.trim().slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]};
   return [['--text','--bg'],['--muted','--bg'],['--accent','--bg'],['--accent','--surface'],['--accent','--accent-soft'],['--accent-hover','--surface'],['--focus','--bg']].map(([a,b])=>{const x=lum(css.getPropertyValue(a)),y=lum(css.getPropertyValue(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)});
  });
  assert.ok(contrast.every(v=>v>=4.5),'theme contrast '+contrast);
  const renderGroup=dashboard.locator('.dashboard-service').filter({has:page.getByRole('heading',{name:'Render',exact:true})});
  const select=renderGroup.locator('select').first();
  const second=renderGroup.locator('select').nth(1);
  const assertFiltered=async count=>{
   if(width<896)await toggle.click();
   assert.equal(await visibleNav.locator('.side-sublist[aria-label="Render"] > li').count(),count);
   assert.equal(await visibleNav.locator('.side-group').count(),count?1:0);
   assert.equal(await visibleNav.locator('.side-empty').count(),count?0:1);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width<896)await toggle.click();
  };
  await select.selectOption('学習中');await assertFiltered(1);
  await second.selectOption('学習済み');await assertFiltered(2);
  await second.selectOption('未学習');await assertFiltered(1);
  await select.selectOption('学習済み');await assertFiltered(1);
  assert.ok((await dashboard.locator('[role=status]').innerText()).includes('保存しました'));
  await page.reload();await dashboard.waitFor();
  assert.equal(await select.inputValue(),'学習済み');await assertFiltered(1);
  await select.focus();await page.keyboard.press('Home');await page.keyboard.press('Enter');
  await select.selectOption('未学習');await assertFiltered(0);
  assert.equal(await dashboard.locator('progress').getAttribute('value'),'0');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'dashboard overflow '+width);
  await page.goto(base+'records/');await page.locator('#records-title').waitFor();
  const links=await page.locator('main a.record-link').evaluateAll(es=>es.map(e=>e.href));
  assert.ok(links.length>=3);
  for(const link of links){
   await page.goto(link);await page.locator('main h1').waitFor();
   assert.equal(await page.locator('head link[rel="icon"]').evaluate(e=>e.href),base+'favicon.svg');
   assert.ok(!(await page.locator('main').innerText()).includes('ページが見つかりません'));
   if(link.includes('2026-12-05-user-permissions')){const img=page.locator('main img[src$="mongodb-user-permissions.png"]');assert.equal(await img.count(),1);assert.ok(await img.getAttribute('alt'));assert.equal(await page.locator('main a[href$="mongodb-user-permissions.png"]').count(),1);}
   for(const img of await page.locator('main img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width+' '+link);
  }
  if(width<896)await page.locator('.menu-toggle').click();
  await page.locator('header a[href$="/dashboard/"]:visible').click();await dashboard.waitFor();
  assert.equal(new URL(page.url()).pathname,'/mcp/dashboard/');
  await page.waitForFunction(()=>document.activeElement===document.getElementById('main'));
  await page.goto(base+'#dashboard');await dashboard.waitFor();assert.equal(new URL(page.url()).pathname,'/mcp/dashboard/');
  assert.deepEqual(errors,[]);await page.close();
 }
} finally {await browser?.close();server.kill();}
