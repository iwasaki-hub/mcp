import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
test('existing records and figure are retained',()=>{const files=readdirSync('../docs/mongodb-atlas').filter(f=>f.endsWith('.md'));assert.ok(files.length>=4);assert.ok(readFileSync('../assets/images/mongodb-atlas-structure.png').length>0);assert.match(readFileSync('src/layout/Navigation.tsx','utf8'),/aria-current/);assert.match(readFileSync('src/pages/RecordDetail.tsx','utf8'),/skipHtml/);});
