import {existsSync,readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
for(const service of readdirSync('../docs',{withFileTypes:true}).filter(e=>e.isDirectory())) for(const f of readdirSync('../docs/'+service.name).filter(f=>f.endsWith('.md'))) assert.ok(existsSync('dist/docs/'+service.name+'/'+f.replace(/\.md$/,'.html')),f);
assert.ok(existsSync('dist/assets/images/mongodb-atlas-structure.png'));
assert.ok(existsSync('dist/.nojekyll'));
assert.match(readFileSync('dist/index.html','utf8'),/\/mcp\/assets\//);
console.log('Output routes and image verified');
for(const route of ['dashboard','records'])assert.ok(existsSync('dist/'+route+'/index.html'));
assert.ok(existsSync('dist/404.html'));
