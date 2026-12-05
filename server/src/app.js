import express from 'express';

export function createApp(isConnected) {
  const app = express();
  app.disable('x-powered-by');
  app.get('/', (_req, res) => res.json({ status: 'ok' }));
  app.get('/health', (_req, res) => {
    const connected = isConnected();
    res.set('Cache-Control', 'no-store');
    res.status(connected ? 200 : 503).json({
      status: connected ? 'ok' : 'unavailable',
      database: connected ? 'connected' : 'disconnected'
    });
  });
  return app;
}
