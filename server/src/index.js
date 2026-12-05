import { createApp } from './app.js';
import { connectDatabase, isConnected, disconnectDatabase } from './db.js';

try {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid port');
  await connectDatabase(process.env.MONGODB_URI);
  const server = createApp(isConnected).listen(port, '0.0.0.0', () => {
    console.log('Server started');
  });
  server.on('error', async () => {
    console.error('HTTP server failed');
    try { await disconnectDatabase(); } finally { process.exit(1); }
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => {
      const timeout = setTimeout(() => process.exit(1), 10000);
      timeout.unref();
      server.close(async () => {
        try { await disconnectDatabase(); process.exit(0); }
        catch { process.exit(1); }
      });
    });
  }
} catch {
  console.error('Startup failed: check database configuration and network access');
  process.exit(1);
}
