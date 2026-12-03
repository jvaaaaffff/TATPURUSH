import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadConfig } from '../src/config/env.js';

const developmentEnv: NodeJS.ProcessEnv = {
  NODE_ENV: 'development',
  MONGODB_URI: 'mongodb://localhost:27017',
  CORS_ORIGINS: 'http://localhost:3000',
};

test('requires a MongoDB URI', () => {
  assert.throws(
    () => loadConfig({ NODE_ENV: 'development' }),
    /MONGODB_URI/
  );
});

test('requires an explicit frontend origin in production', () => {
  assert.throws(
    () =>
      loadConfig({
        NODE_ENV: 'production',
        MONGODB_URI: 'mongodb+srv://cluster.example.mongodb.net',
        ADMIN_API_KEY: 'a'.repeat(32),
      }),
    /CORS_ORIGINS/
  );
});

test('allows SMTP notifications to remain disabled during local development', () => {
  const config = loadConfig(developmentEnv);
  assert.equal(config.smtp, null);
});

test('rejects incomplete SMTP configuration rather than silently disabling email', () => {
  assert.throws(
    () => loadConfig({ ...developmentEnv, SMTP_HOST: 'smtp.example.com' }),
    /Configure SMTP_HOST/
  );
});

test('requires a long admin key before production startup', () => {
  assert.throws(
    () =>
      loadConfig({
        NODE_ENV: 'production',
        MONGODB_URI: 'mongodb+srv://cluster.example.mongodb.net',
        CORS_ORIGINS: 'https://tatpurush.in',
      }),
    /ADMIN_API_KEY/
  );
});
