import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
const root = resolve(import.meta.dirname, '..');
export default defineConfig({build:{manifest:true},
  base: '/mcp/',
  plugins: [react(), {
    name: 'preserve-legacy-paths',
    closeBundle() {
      const out = resolve(import.meta.dirname, 'dist');
      const html = readFileSync(resolve(out, 'index.html'), 'utf8');
      for (const service of readdirSync(resolve(root, 'docs'), {withFileTypes:true}).filter(e => e.isDirectory())) {
        for (const file of readdirSync(resolve(root, 'docs', service.name)).filter(f => f.endsWith('.md'))) {
          const target = resolve(out, 'docs', service.name, file.replace(/\.md$/, '.html'));
          mkdirSync(dirname(target), {recursive:true});
          writeFileSync(target, html);
        }
      }
      for(const route of ['dashboard','records']) { mkdirSync(resolve(out,route),{recursive:true}); writeFileSync(resolve(out,route,'index.html'),html); }
      writeFileSync(resolve(out,'404.html'),html);
      cpSync(resolve(root, 'assets/images'), resolve(out, 'assets/images'), {recursive:true});
      writeFileSync(resolve(out, '.nojekyll'), '');
    }
  }],
  server: {fs:{allow:[root]}}
});