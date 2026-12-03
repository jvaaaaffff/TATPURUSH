import { randomBytes } from 'node:crypto';
import { ExportMailer } from '../config/mailer.js';
import {
  BulkInquiry,
  QuoteRequest,
} from '../validation/schemas.js';
import {
  InquiryDocument,
  QuoteDocument,
} from '../models/documents.js';
import { SubmissionRepository } from '../repositories/submission.repository.js';

function createReference(prefix: 'EXP' | 'MSG') {
  const year = new Date().getFullYear();
  const suffix = randomBytes(4).toString('hex').toUpperCase();
  return `TP-${prefix}-${year}-${suffix}`;
}

export class SubmissionService {
  constructor(
    private readonly repository: Pick<
      SubmissionRepository,
      | 'saveQuote'
      | 'setQuoteNotificationStatus'
      | 'saveInquiry'
      | 'setInquiryNotificationStatus'
    >,
    private readonly mailer: ExportMailer
  ) {}

  private async updateNotificationStatus(
    update: () => Promise<void>,
    recordType: 'quote' | 'inquiry',
    reference: string
  ) {
    try {
      await update();
    } catch (error) {
      console.error(`Unable to persist ${recordType} email notification status.`, {
        reference,
        error,
      });
    }
  }

  async createQuote(input: QuoteRequest) {
    const record: QuoteDocument = {
      ...input,
      refCode: createReference('EXP'),
      totalLots: input.items.reduce((total, item) => total + item.batches, 0),
      notificationStatus: 'pending',
      createdAt: new Date(),
    };

    await this.repository.saveQuote(record);
    const notification = await this.mailer.sendQuoteNotification(record);
    await this.updateNotificationStatus(
      () =>
        this.repository.setQuoteNotificationStatus(
          record.refCode,
          notification.status
        ),
      'quote',
      record.refCode
    );

    return {
      refCode: record.refCode,
      totalLots: record.totalLots,
      incoterm: record.incoterm,
      receivedAt: record.createdAt.toISOString(),
      notificationSent: notification.sent,
    };
  }

  async createInquiry(input: BulkInquiry) {
    const record: InquiryDocument = {
      ...input,
      ticketId: createReference('MSG'),
      notificationStatus: 'pending',
      createdAt: new Date(),
    };

    await this.repository.saveInquiry(record);
    const notification = await this.mailer.sendInquiryNotification(record);
    await this.updateNotificationStatus(
      () =>
        this.repository.setInquiryNotificationStatus(
          record.ticketId,
          notification.status
        ),
      'inquiry',
      record.ticketId
    );

    return {
      ticketId: record.ticketId,
      orderType: record.orderType,
      receivedAt: record.createdAt.toISOString(),
      notificationSent: notification.sent,
    };
  }
}
