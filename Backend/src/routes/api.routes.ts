import { timingSafeEqual } from 'node:crypto';
import { RequestHandler } from 'express';
import { Router } from 'express';
import { Db } from 'mongodb';
import { BackendConfig } from '../config/env.js';
import { ExportMailer } from '../config/mailer.js';
import {
  createHealthController,
  createInquiryController,
  createProductsController,
  createQuoteController,
} from '../controllers/api.controller.js';
import { ProductService } from '../services/product.service.js';
import { SubmissionService } from '../services/submission.service.js';

interface ApiRouteDependencies {
  db: Db;
  mailer: ExportMailer;
  products: ProductService;
  submissions: SubmissionService;
  config: BackendConfig;
}

export function createApiRouter({
  db,
  mailer,
  products,
  submissions,
  config,
}: ApiRouteDependencies) {
  const router = Router();
  const productControllers = createProductsController(products);

  router.get('/health', createHealthController(db, mailer));
  router.get('/products', productControllers.list);
  router.get('/products/:id', productControllers.getById);
  const requireAdminKey: RequestHandler = (req, _res, next) => {
    const providedKey = req.get('X-Admin-Api-Key') || '';
    const expectedKey = config.adminApiKey;
    const providedBytes = Buffer.from(providedKey);
    const expectedBytes = expectedKey ? Buffer.from(expectedKey) : null;
    if (
      !expectedBytes ||
      providedBytes.length !== expectedBytes.length ||
      !timingSafeEqual(providedBytes, expectedBytes)
    ) {
      next(new Error(expectedKey ? 'INVALID_ADMIN_KEY' : 'ADMIN_KEY_NOT_CONFIGURED'));
      return;
    }
    next();
  };
  router.post('/products', requireAdminKey, productControllers.create);
  router.post('/quotes', createQuoteController(submissions));
  router.post('/inquiries', createInquiryController(submissions));

  return router;
}
