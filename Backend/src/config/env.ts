export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
  to: string;
}

export interface BackendConfig {
  nodeEnv: string;
  port: number;
  mongoUri: string;
  mongoDatabaseName: string;
  adminApiKey: string | null;
  corsOrigins: string[];
  smtp: SmtpConfig | null;
}

function parsePort(value: string | undefined, fallback: number, name: string) {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`${name} must be a valid port number.`);
  }
  return parsed;
}

function parseOrigins(value: string | undefined, isProduction: boolean) {
  const origins = (value || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (isProduction && origins.length === 0) {
    throw new Error('CORS_ORIGINS must include the deployed frontend origin in production.');
  }

  for (const origin of origins) {
    let parsed: URL;
    try {
      parsed = new URL(origin);
    } catch {
      throw new Error(`CORS_ORIGINS contains an invalid origin: ${origin}`);
    }

    if (parsed.origin !== origin || parsed.protocol !== 'https:' && parsed.hostname !== 'localhost') {
      throw new Error(`CORS_ORIGINS must contain exact origins, not paths: ${origin}`);
    }
  }

  return origins;
}

export function loadConfig(
  env: NodeJS.ProcessEnv = process.env
): BackendConfig {
  const nodeEnv = env.NODE_ENV || 'development';
  const mongoUri = env.MONGODB_URI?.trim();
  if (!mongoUri || !/^mongodb(\+srv)?:\/\//i.test(mongoUri)) {
    throw new Error('MONGODB_URI must be a valid MongoDB connection URI.');
  }

  const adminApiKey = env.ADMIN_API_KEY?.trim() || null;
  if (nodeEnv === 'production' && !adminApiKey) {
    throw new Error('ADMIN_API_KEY is required in production.');
  }
  if (adminApiKey && adminApiKey.length < 32) {
    throw new Error('ADMIN_API_KEY must contain at least 32 characters.');
  }

  const smtpValues = [
    env.SMTP_HOST,
    env.SMTP_USER,
    env.SMTP_PASS,
    env.SMTP_FROM,
  ].map((value) => value?.trim() || '');
  const smtpConfigured = smtpValues.some(Boolean);
  if (smtpConfigured && smtpValues.some((value) => !value)) {
    throw new Error('Configure SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_FROM together.');
  }

  const smtp = smtpConfigured
    ? {
        host: smtpValues[0],
        port: parsePort(env.SMTP_PORT, 587, 'SMTP_PORT'),
        user: smtpValues[1],
        password: smtpValues[2],
        from: smtpValues[3],
        to: env.SMTP_TO_EMAIL?.trim() || 'exports@tatpurushexports.com',
      }
    : null;

  return {
    nodeEnv,
    port: parsePort(env.PORT, 3001, 'PORT'),
    mongoUri,
    mongoDatabaseName: env.MONGODB_DB_NAME?.trim() || 'tatpurush_exports',
    adminApiKey,
    corsOrigins: parseOrigins(env.CORS_ORIGINS, nodeEnv === 'production'),
    smtp,
  };
}
