import { createSystem, defaultConfig } from '@chakra-ui/react';
export const system = createSystem(defaultConfig, {
 preflight: false,
 theme: { tokens: {
  colors: { emeraldLab: {
   surface: { value: 'var(--surface)' },
   background: { value: 'var(--bg)' },
   text: { value: 'var(--text)' },
   muted: { value: 'var(--muted)' },
   accent: { value: 'var(--accent)' },
   border: { value: 'var(--border)' }
  }},
  radii: { lab: { value: 'var(--radius)' } }
 }}
});
