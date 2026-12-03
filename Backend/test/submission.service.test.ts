import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ExportMailer } from '../src/config/mailer.js';
import {
  InquiryDocument,
  QuoteDocument,
} from '../src/models/documents.js';
import { SubmissionService } from '../src/services/submission.service.js';
import { BulkInquiry, QuoteRequest } from '../src/validation/schemas.js';

test('stores quote requests and reports SMTP delivery failure without losing the request', async () => {
  const savedQuotes: QuoteDocument[] = [];
  let savedStatus = '';
  const service = new SubmissionService(
    {
      saveQuote: async (quote) => {
        savedQuotes.push(quote);
      },
      setQuoteNotificationStatus: async (_refCode, status) => {
        savedStatus = status;
      },
      saveInquiry: async () => {},
      setInquiryNotificationStatus: async () => {},
    },
    {
      isConfigured: true,
      sendQuoteNotification: async () => ({
        sent: false,
        status: 'failed',
      }),
      sendInquiryNotification: async () => ({
        sent: true,
        status: 'sent',
      }),
      close: () => {},
    } satisfies ExportMailer
  );

  const quote: QuoteRequest = {
    company: 'Distributor',
    email: 'buyer@example.com',
    country: 'Germany',
    incoterm: 'CIF',
    privateLabel: false,
    items: [
      { id: 'one', name: 'Tablets', moq: '500 bottles', batches: 2 },
      { id: 'two', name: 'Capsules', moq: '500 bottles', batches: 1 },
    ],
  };
  const result = await service.createQuote(quote);

  assert.equal(savedQuotes.length, 1);
  assert.equal(savedQuotes[0].totalLots, 3);
  assert.equal(savedStatus, 'failed');
  assert.equal(result.totalLots, 3);
  assert.equal(result.notificationSent, false);
  assert.match(result.refCode, /^TP-EXP-\d{4}-[A-F0-9]{8}$/);
});

test('stores bulk inquiries and returns the email notification status', async () => {
  const savedInquiries: InquiryDocument[] = [];
  let savedStatus = '';
  const service = new SubmissionService(
    {
      saveQuote: async () => {},
      setQuoteNotificationStatus: async () => {},
      saveInquiry: async (inquiry) => {
        savedInquiries.push(inquiry);
      },
      setInquiryNotificationStatus: async (_ticketId, status) => {
        savedStatus = status;
      },
    },
    {
      isConfigured: true,
      sendQuoteNotification: async () => ({
        sent: true,
        status: 'sent',
      }),
      sendInquiryNotification: async () => ({
        sent: true,
        status: 'sent',
      }),
      close: () => {},
    } satisfies ExportMailer
  );

  const inquiry: BulkInquiry = {
    name: 'Buyer',
    email: 'buyer@example.com',
    companyCountry: 'Company, France',
    orderType: 'Bulk Extracts',
    message: 'Please share MOQ details.',
  };
  const result = await service.createInquiry(inquiry);

  assert.equal(savedInquiries.length, 1);
  assert.equal(savedStatus, 'sent');
  assert.equal(result.orderType, 'Bulk Extracts');
  assert.equal(result.notificationSent, true);
  assert.match(result.ticketId, /^TP-MSG-\d{4}-[A-F0-9]{8}$/);
});
