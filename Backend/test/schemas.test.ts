import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  bulkInquirySchema,
  customProductSchema,
  quoteRequestSchema,
} from '../src/validation/schemas.js';

test('quote schema accepts valid frontend submissions and defaults an empty item list', () => {
  const result = quoteRequestSchema.safeParse({
    company: '  TATPURUSH Trading  ',
    email: 'buyer@example.com',
    country: 'Germany',
    incoterm: 'CIF',
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.company, 'TATPURUSH Trading');
    assert.deepEqual(result.data.items, []);
    assert.equal(result.data.privateLabel, false);
  }
});

test('quote schema rejects invalid email addresses and excessive lots', () => {
  const invalidEmail = quoteRequestSchema.safeParse({
    company: 'Trading Co.',
    email: 'not-an-email',
    country: 'France',
    incoterm: 'FOB',
  });
  const invalidLots = quoteRequestSchema.safeParse({
    company: 'Trading Co.',
    email: 'buyer@example.com',
    country: 'France',
    incoterm: 'FOB',
    items: [{ id: 'herb-1', name: 'Herbal Tablets', moq: '500 bottles', batches: 1000 }],
  });

  assert.equal(invalidEmail.success, false);
  assert.equal(invalidLots.success, false);
});

test('inquiry schema accepts optional company and country details', () => {
  const result = bulkInquirySchema.safeParse({
    name: 'Buyer',
    email: 'buyer@example.com',
    orderType: 'Bulk Ayurvedic Tablets & Capsules',
    message: 'Please share MOQ and pricing.',
  });

  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.companyCountry, '');
});

test('custom product schema rejects unsafe image URLs', () => {
  const result = customProductSchema.safeParse({
    name: 'Herbal Tablets',
    moq: '500 Bottles',
    shortDesc: 'Standardized botanical formulation',
    division: 'tablets',
    imageUrl: 'javascript:alert(1)',
  });

  assert.equal(result.success, false);
});
