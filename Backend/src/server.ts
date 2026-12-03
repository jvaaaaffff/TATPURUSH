import 'dotenv/config';
import { Server } from 'node:http';
import { connectDatabase } from './config/database.js';
import { loadConfig } from './config/env.js';
import { createMailer } from './config/mailer.js';
import { createApp } from './app.js';

async function startServer() {
  const config = loadConfig();
  const { client, db } = await connectDatabase(config);
  const mailer = createMailer(config.smtp);
  const app = createApp(config, db, mailer);
  const server: Server = app.listen(config.port, '0.0.0.0', () => {
    console.info(`TATPURUSH API listening on port ${config.port}.`);
    if (!mailer.isConfigured) {
      console.warn('SMTP is not configured; form requests will be stored without email notifications.');
    }
  });

  let isShuttingDown = false;
  const shutdown = async (signal: string) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.info(`Received ${signal}; shutting down the API.`);
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    mailer.close();
    await client.close();
  };

  process.once('SIGINT', () => {
    void shutdown('SIGINT').catch((error) => {
      console.error('Graceful shutdown failed.', error);
      process.exitCode = 1;
    });
  });
  process.once('SIGTERM', () => {
    void shutdown('SIGTERM').catch((error) => {
      console.error('Graceful shutdown failed.', error);
      process.exitCode = 1;
    });
  });

  server.once('error', (error) => {
    console.error('API HTTP server failed.', error);
    mailer.close();
    void client.close().catch((closeError: unknown) => {
      console.error('Unable to close MongoDB after the HTTP server failed.', closeError);
    });
    process.exitCode = 1;
  });
}

startServer().catch((error: unknown) => {
  console.error('TATPURUSH API failed to start.', error);
  process.exitCode = 1;
});
