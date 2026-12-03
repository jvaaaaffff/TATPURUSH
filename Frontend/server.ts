import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  TATPURUSH_WELLNESS_PRODUCTS,
  ALL_WELLNESS_GOALS,
} from './src/data/tatpurushProducts';
import type { FormulationItem } from './src/data/catalog';
import { LIQUIDS_AND_EXTRACTS } from './src/data/liquidsAndExtracts';
import {
  EXPORT_CERTIFICATES,
  COUNTRY_EXPORT_RULES,
} from './src/data/certifications';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const RATE_LIMIT_MAX = Math.max(
  10,
  Number(process.env.API_RATE_LIMIT_MAX) || 60
);
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

interface StoredQuote {
  refCode: string;
  company: string;
  email: string;
  country: string;
  incoterm: 'FOB' | 'CIF' | 'EXW';
  privateLabel: boolean;
  items: { id: string; name: string; moq: string; batches: number }[];
  totalLots: number;
  createdAt: string;
}

interface StoredInquiry {
  ticketId: string;
  name: string;
  email: string;
  companyCountry: string;
  orderType: string;
  message: string;
  createdAt: string;
}

const quotesStore: StoredQuote[] = [];
const inquiriesStore: StoredInquiry[] = [];
const customProductsStore: FormulationItem[] = [];
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isSafeImageUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/assets/') || url.startsWith('/src/')) return true;
  if (url.startsWith('data:image/png;base64,') || url.startsWith('data:image/jpeg;base64,') || url.startsWith('data:image/webp;base64,')) {
    return url.length < 350_000;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function writeRateLimiter(req: Request, res: Response, next: NextFunction) {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const current = rateBuckets.get(key);

  if (!current || now > current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (current.count >= RATE_LIMIT_MAX) {
    res.setHeader('Retry-After', String(Math.ceil((current.resetAt - now) / 1000)));
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes and try again.',
    });
  }

  current.count += 1;
  return next();
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Global security & Lighthouse Best-Practices HTTP headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), interest-cohort=()'
    );
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  app.use(express.json({ limit: '150kb' }));

  // =========================================================================
  // TATPURUSH OWN REST API (100% Independent — Zero External AI Dependencies)
  // =========================================================================

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      service: 'tatpurush-export-api',
      version: '2.0.0',
      timestamp: new Date().toISOString(),
      catalog: {
        wellnessProducts: TATPURUSH_WELLNESS_PRODUCTS.length,
        bulkExtracts: LIQUIDS_AND_EXTRACTS.length,
        customProducts: customProductsStore.length,
        countriesSupported: COUNTRY_EXPORT_RULES.length,
      },
    });
  });

  // GET /api/products — Queryable official Health & Wellness + Bulk Extract Catalog
  app.get('/api/products', (req, res) => {
    const format = sanitizeText(req.query.format, 40).toLowerCase();
    const goal = sanitizeText(req.query.goal, 60).toLowerCase();
    const q = sanitizeText(req.query.q, 120).toLowerCase();

    const filteredWellness = TATPURUSH_WELLNESS_PRODUCTS.filter((item) => {
      const matchesFormat =
        !format || format === 'all' || item.format.toLowerCase() === format;
      const matchesGoal =
        !goal || goal === 'all' || item.wellnessGoal.toLowerCase() === goal;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.botanicalName.toLowerCase().includes(q) ||
        item.wellnessGoal.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchesFormat && matchesGoal && matchesQuery;
    });

    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      total: filteredWellness.length,
      goals: ALL_WELLNESS_GOALS,
      products: filteredWellness,
      bulkExtracts: LIQUIDS_AND_EXTRACTS,
      customProducts: customProductsStore,
    });
  });

  // GET /api/products/:id — Single Product Full Detail + Related Formulations
  app.get('/api/products/:id', (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const product = TATPURUSH_WELLNESS_PRODUCTS.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const alternatePack = product.alternatePackId
      ? TATPURUSH_WELLNESS_PRODUCTS.find(
          (p) => p.id === product.alternatePackId
        ) || null
      : null;

    const related = TATPURUSH_WELLNESS_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.id !== product.alternatePackId &&
        p.wellnessGoal === product.wellnessGoal
    ).slice(0, 4);

    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json({
      product,
      alternatePack,
      related,
    });
  });

  // POST /api/products — Register a Custom Catalogue SKU via TATPURUSH API
  app.post('/api/products', writeRateLimiter, (req, res) => {
    const name = sanitizeText(req.body?.name, 120);
    const moq = sanitizeText(req.body?.moq, 60);
    const shortDesc = sanitizeText(req.body?.shortDesc, 260);
    const divisionRaw = sanitizeText(req.body?.division, 20);
    const botanicalName = sanitizeText(req.body?.botanicalName, 140);
    const standardization = sanitizeText(req.body?.standardization, 140);
    const packaging = sanitizeText(req.body?.packaging, 140);
    const hsCode = sanitizeText(req.body?.hsCode, 30) || '3004.9011';
    const shelfLife = sanitizeText(req.body?.shelfLife, 40) || '36 Months';
    const imageUrl = sanitizeText(req.body?.imageUrl, 360_000);

    if (!name || !moq || !shortDesc) {
      return res.status(400).json({
        error: 'Product name, MOQ, and short description are required.',
      });
    }

    const division: FormulationItem['division'] =
      divisionRaw === 'capsules' || divisionRaw === 'liquids'
        ? divisionRaw
        : 'tablets';

    if (imageUrl && !isSafeImageUrl(imageUrl)) {
      return res.status(400).json({
        error: 'Invalid product image URL format.',
      });
    }

    const newItem: FormulationItem = {
      id: `custom-${crypto.randomBytes(4).toString('hex')}`,
      name,
      cartName: name,
      moq,
      shortDesc,
      division,
      botanicalName: botanicalName || 'Standardized Ayurvedic Botanical Blend',
      standardization: standardization || 'WHO-GMP Standardized Extract',
      packaging: packaging || '60N Export HDPE Bottle',
      hsCode,
      shelfLife,
      certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH'],
      imageUrl: imageUrl || undefined,
      imageAlt: name,
    };

    customProductsStore.push(newItem);
    return res.status(201).json({ product: newItem });
  });

  // GET /api/certificates — Export Certificates, Country Rules & Exporter FAQs
  app.get('/api/certificates', (req, res) => {
    const region = sanitizeText(req.query.region, 60).toLowerCase();
    const countries =
      !region || region === 'all'
        ? COUNTRY_EXPORT_RULES
        : COUNTRY_EXPORT_RULES.filter(
            (c) => c.region.toLowerCase() === region
          );

    res.setHeader('Cache-Control', 'public, max-age=600');
    res.json({
      certificates: EXPORT_CERTIFICATES,
      countries,
    });
  });

  // POST /api/quotes — Submit Export Inquiry Cart Proforma Request
  app.post('/api/quotes', writeRateLimiter, (req, res) => {
    const company = sanitizeText(req.body?.company, 140);
    const email = sanitizeText(req.body?.email, 160);
    const country = sanitizeText(req.body?.country, 100);
    const incotermRaw = sanitizeText(req.body?.incoterm, 10).toUpperCase();
    const privateLabel = Boolean(req.body?.privateLabel);
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

    if (!company || !email || !country) {
      return res.status(400).json({
        error: 'Company name, business email, and destination country are required.',
      });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({
        error: 'Please enter a valid business email address.',
      });
    }

    const incoterm: 'FOB' | 'CIF' | 'EXW' =
      incotermRaw === 'CIF' || incotermRaw === 'EXW' ? incotermRaw : 'FOB';

    const sanitizedItems: { id: string; name: string; moq: string; batches: number }[] =
      rawItems.slice(0, 50).map((entry: Record<string, unknown>) => ({
        id: sanitizeText(entry?.id, 80) || 'sku',
        name: sanitizeText(entry?.name, 140) || 'TATPURUSH Formulation',
        moq: sanitizeText(entry?.moq, 60) || '500 Bottles',
        batches: Math.min(999, Math.max(1, Number(entry?.batches) || 1)),
      }));

    const totalLots = sanitizedItems.reduce((sum: number, i) => sum + i.batches, 0);
    const refCode = `TP-EXP-${new Date().getFullYear()}-${crypto
      .randomInt(1000, 9999)
      .toString()}`;

    const record: StoredQuote = {
      refCode,
      company,
      email,
      country,
      incoterm,
      privateLabel,
      items: sanitizedItems,
      totalLots,
      createdAt: new Date().toISOString(),
    };

    quotesStore.push(record);
    return res.status(201).json({
      refCode: record.refCode,
      totalLots: record.totalLots,
      incoterm: record.incoterm,
      receivedAt: record.createdAt,
    });
  });

  // POST /api/inquiries — Submit Direct Bulk Order Message
  app.post('/api/inquiries', writeRateLimiter, (req, res) => {
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const companyCountry = sanitizeText(req.body?.companyCountry, 160);
    const orderType =
      sanitizeText(req.body?.orderType, 120) ||
      'Bulk Ayurvedic Tablets & Capsules';
    const message = sanitizeText(req.body?.message, 2000);

    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Name, business email, and inquiry message are required.',
      });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({
        error: 'Please enter a valid business email address.',
      });
    }

    const ticketId = `TP-MSG-${new Date().getFullYear()}-${crypto
      .randomInt(1000, 9999)
      .toString()}`;

    const inquiry: StoredInquiry = {
      ticketId,
      name,
      email,
      companyCountry,
      orderType,
      message,
      createdAt: new Date().toISOString(),
    };

    inquiriesStore.push(inquiry);
    return res.status(201).json({
      ticketId: inquiry.ticketId,
      orderType: inquiry.orderType,
      receivedAt: inquiry.createdAt,
    });
  });

  // =========================================================================
  // SEO CRAWLABILITY ENDPOINTS (Sitemap + Robots for Lighthouse SEO 100)
  // =========================================================================

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: /sitemap.xml\n');
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL || `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
    const today = new Date().toISOString().split('T')[0];

    const urls = [
      { loc: `${baseUrl}/`, priority: '1.0' },
      { loc: `${baseUrl}/#products`, priority: '0.9' },
      { loc: `${baseUrl}/#certificates`, priority: '0.8' },
      { loc: `${baseUrl}/#blog`, priority: '0.8' },
      { loc: `${baseUrl}/#about`, priority: '0.7' },
      ...TATPURUSH_WELLNESS_PRODUCTS.map((p) => ({
        loc: `${baseUrl}/#product/${encodeURIComponent(p.id)}`,
        priority: '0.85',
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`
      )
      .join('\n')}\n</urlset>`;

    res.type('application/xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  });

  // =========================================================================
  // FRONTEND SERVING (Vite Dev Middleware vs Production Static Dist)
  // =========================================================================
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const assetsDir = path.resolve(distDir, 'assets');
    const publicAssetsDir = path.resolve(distDir, 'assets/products');

    if (fs.existsSync(publicAssetsDir)) {
      app.use(
        '/assets/products',
        express.static(publicAssetsDir, {
          maxAge: '7d',
          etag: true,
        })
      );
    }

    if (fs.existsSync(assetsDir)) {
      app.use(
        '/assets',
        express.static(assetsDir, {
          maxAge: '365d',
          immutable: true,
        })
      );
    }

    app.use(
      express.static(distDir, {
        maxAge: '1h',
        etag: true,
      })
    );

    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TATPURUSH web & API server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start TATPURUSH server:', err);
  process.exit(1);
});
