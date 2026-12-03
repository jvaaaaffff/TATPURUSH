import { RequestHandler } from 'express';
import { ExportMailer } from '../config/mailer.js';
import { ProductService } from '../services/product.service.js';
import { SubmissionService } from '../services/submission.service.js';
import {
  bulkInquirySchema,
  customProductSchema,
  formatValidationError,
  quoteRequestSchema,
} from '../validation/schemas.js';
import { asyncHandler } from '../utils/async-handler.js';
import { Db } from 'mongodb';

export function createHealthController(db: Db, mailer: ExportMailer) {
  return asyncHandler(async (_req, res) => {
    await db.command({ ping: 1 });
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      service: 'tatpurush-backend',
      database: 'connected',
      emailNotificationsConfigured: mailer.isConfigured,
      timestamp: new Date().toISOString(),
    });
  });
}

export function createQuoteController(
  submissions: SubmissionService
): RequestHandler {
  return asyncHandler(async (req, res) => {
    const parsed = quoteRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: formatValidationError(parsed.error) });
      return;
    }

    const result = await submissions.createQuote(parsed.data);
    res.status(201).json(result);
  });
}

export function createInquiryController(
  submissions: SubmissionService
): RequestHandler {
  return asyncHandler(async (req, res) => {
    const parsed = bulkInquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: formatValidationError(parsed.error) });
      return;
    }

    const result = await submissions.createInquiry(parsed.data);
    res.status(201).json(result);
  });
}

export function createProductsController(products: ProductService) {
  const list: RequestHandler = asyncHandler(async (_req, res) => {
    const customProducts = await products.list();
    res.setHeader('Cache-Control', 'no-store');
    res.json({ total: customProducts.length, customProducts });
  });

  const getById: RequestHandler = asyncHandler(async (req, res) => {
    const product = await products.getById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product });
  });

  const create: RequestHandler = asyncHandler(async (req, res) => {
    const parsed = customProductSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: formatValidationError(parsed.error) });
      return;
    }

    const product = await products.create(parsed.data);
    res.status(201).json({ product });
  });

  return { list, getById, create };
}
