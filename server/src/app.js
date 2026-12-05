import express from 'express';
import { fileURLToPath } from 'node:url';

export function createApp(isConnected) {
  const app = express();
  app.disable('x-powered-by');
  app.set('view engine', 'ejs');
  app.set('views', fileURLToPath(new URL('../views/', import.meta.url)));
  app.get('/favicon.svg', (_req, res) => {
    res.set({'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});
    res.type('image/svg+xml').sendFile(fileURLToPath(new URL('../public/favicon.svg', import.meta.url)));
  });
  app.get('/dashboard.css', (_req, res) => res.sendFile(fileURLToPath(new URL('../public/dashboard.css', import.meta.url))));
  app.get('/dashboard', (_req, res) => {
    const connected = Boolean(isConnected());
    res.set({
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    });
    res.render('dashboard', { connected });
  });
  app.get('/', (_req, res) => res.json({ status: 'ok' }));
  app.get('/health', (_req, res) => {
    const connected = isConnected();
    res.set('Cache-Control', 'no-store');
    res.status(connected ? 200 : 503).json({
      status: connected ? 'ok' : 'unavailable',
      database: connected ? 'connected' : 'disconnected'
    });
  });
  app.use((err, _req, res, next) => {
    if (res.headersSent) return next(err);
    res.status(500).type('text').send('Internal server error');
  });
  return app;
}
