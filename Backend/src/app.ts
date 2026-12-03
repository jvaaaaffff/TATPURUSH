import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { Db } from 'mongodb';
import { BackendConfig } from './config/env.js';
import { ExportMailer } from './config/mailer.js';
import { errorHandler } from './middleware/error-handler.js';
import { notFoundHandler } from './middleware/not-found.js';
import { ProductRepository } from './repositories/product.repository.js';
import { SubmissionRepository } from './repositories/submission.repository.js';
import { createApiRouter } from './routes/api.routes.js';
import { ProductService } from './services/product.service.js';
import { SubmissionService } from './services/submission.service.js';

export function createApp(
  config: BackendConfig,
  db: Db,
  mailer: ExportMailer
) {
  const app = express();
  const allowedOrigins = new Set(config.corsOrigins);
  const submissions = new SubmissionService(
    new SubmissionRepository(db),
    mailer
  );
  const products = new ProductService(new ProductRepository(db));

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('CORS_ORIGIN_DENIED'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'X-Admin-Api-Key'],
      maxAge: 600,
    })
  );
  app.use(express.json({ limit: '400kb' }));

  const writeRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: 'Too many requests. Please wait a few minutes and try again.',
    },
  });
  app.post('/api/quotes', writeRateLimit);
  app.post('/api/inquiries', writeRateLimit);
  app.post('/api/products', writeRateLimit);
  app.use(
    '/api',
    createApiRouter({ db, mailer, products, submissions, config })
  );

  app.use('/api', notFoundHandler);
  app.use(errorHandler);

  return app;
}
