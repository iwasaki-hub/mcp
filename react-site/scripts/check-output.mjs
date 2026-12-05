import {existsSync,readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
for(const service of readdirSync('../docs',{withFileTypes:true}).filter(e=>e.isDirectory())) for(const f of readdirSync('../docs/'+service.name).filter(f=>f.endsWith('.md'))) assert.ok(existsSync('dist/docs/'+service.name+'/'+f.replace(/\.md$/,'.html')),f);
assert.ok(existsSync('dist/assets/images/mongodb-atlas-structure.png'));
assert.ok(existsSync('dist/.nojekyll'));
assert.match(readFileSync('dist/index.html','utf8'),/\/mcp\/assets\//);
console.log('Output routes and image verified');
for(const route of ['dashboard','records'])assert.ok(existsSync('dist/'+route+'/index.html'));
assert.ok(existsSync('dist/404.html'));

import {gzipSync} from 'node:zlib';
const manifest=JSON.parse(readFileSync('dist/.vite/manifest.json','utf8'));
const entries=Object.keys(manifest).filter(k=>manifest[k].isEntry);
assert.ok(entries.length,'manifest entry required');
const initial=new Set(), css=new Set(), visited=new Set();
function visit(key){if(visited.has(key))return;visited.add(key);const item=manifest[key];assert.ok(item,key);if(item.file.endsWith('.js'))initial.add(item.file);for(const f of item.css??[])css.add(f);for(const dep of item.imports??[])visit(dep);}
entries.forEach(visit);
const bytes=files=>[...files].reduce((sum,f)=>sum+gzipSync(readFileSync('dist/'+f)).length,0);
const js=bytes(initial), htmlCss=bytes(css)+gzipSync(readFileSync('dist/index.html')).length;
console.log('Initial JS gzip: '+(js/1024).toFixed(2)+' KiB; HTML+CSS gzip: '+(htmlCss/1024).toFixed(2)+' KiB');
assert.ok(js<=200*1024,'Initial JS budget exceeded');
assert.ok(htmlCss<=100*1024,'HTML+CSS budget exceeded');
const lazyEntries=Object.values(manifest).filter(m=>m.isDynamicEntry);
assert.ok(lazyEntries.length>=3,'Expected three lazy route entries');
for(const item of lazyEntries){assert.ok(!initial.has(item.file),'Lazy route included in initial bundle');}
