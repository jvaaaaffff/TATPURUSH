import assert from 'node:assert/strict';
import { once } from 'node:events';
import { Server } from 'node:http';
import { test } from 'node:test';
import { Db } from 'mongodb';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { ExportMailer } from '../src/config/mailer.js';

function createTestDatabase() {
  const collection = {
    find: () => ({
      sort() {
        return this;
      },
      limit() {
        return this;
      },
      toArray: async () => [],
    }),
  };
  return {
    command: async () => ({ ok: 1 }),
    collection: () => collection,
  } as unknown as Db;
}

test('health endpoint checks MongoDB and reports email configuration', async (context) => {
  const db = createTestDatabase();
  const mailer: ExportMailer = {
    isConfigured: false,
    sendQuoteNotification: async () => ({
      sent: false,
      status: 'not_configured',
    }),
    sendInquiryNotification: async () => ({
      sent: false,
      status: 'not_configured',
    }),
    close: () => {},
  };
  const app = createApp(
    loadConfig({
      NODE_ENV: 'test',
      MONGODB_URI: 'mongodb://localhost:27017',
      CORS_ORIGINS: 'http://localhost:5173',
    }),
    db,
    mailer
  );
  const server = app.listen(0, '127.0.0.1');
  context.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`, {
    headers: { Origin: 'http://localhost:5173' },
  });
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173');
  assert.equal(result.status, 'ok');
  assert.equal(result.database, 'connected');
  assert.equal(result.emailNotificationsConfigured, false);
});

test('custom product writes reject requests without administrator credentials', async (context) => {
  const mailer: ExportMailer = {
    isConfigured: false,
    sendQuoteNotification: async () => ({
      sent: false,
      status: 'not_configured',
    }),
    sendInquiryNotification: async () => ({
      sent: false,
      status: 'not_configured',
    }),
    close: () => {},
  };
  const app = createApp(
    loadConfig({
      NODE_ENV: 'test',
      MONGODB_URI: 'mongodb://localhost:27017',
      CORS_ORIGINS: 'http://localhost:5173',
      ADMIN_API_KEY: 'a'.repeat(32),
    }),
    createTestDatabase(),
    mailer
  );
  const server = app.listen(0, '127.0.0.1');
  context.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  const response = await fetch(`http://127.0.0.1:${address.port}/api/products`, {
    method: 'POST',
    headers: {
      Origin: 'http://localhost:5173',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'Private product',
      moq: '500 Bottles',
      shortDesc: 'Test product',
      division: 'tablets',
    }),
  });
  const result = await response.json();

  assert.equal(response.status, 401);
  assert.match(result.error, /administrator key/);
});
