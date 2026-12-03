import { Db } from 'mongodb';
import {
  InquiryDocument,
  NotificationStatus,
  QuoteDocument,
} from '../models/documents.js';

export class SubmissionRepository {
  private readonly quotes;
  private readonly inquiries;

  constructor(db: Db) {
    this.quotes = db.collection<QuoteDocument>('quotes');
    this.inquiries = db.collection<InquiryDocument>('inquiries');
  }

  async saveQuote(quote: QuoteDocument) {
    await this.quotes.insertOne(quote);
  }

  async setQuoteNotificationStatus(
    refCode: string,
    status: NotificationStatus
  ) {
    await this.quotes.updateOne({ refCode }, { $set: { notificationStatus: status } });
  }

  async saveInquiry(inquiry: InquiryDocument) {
    await this.inquiries.insertOne(inquiry);
  }

  async setInquiryNotificationStatus(
    ticketId: string,
    status: NotificationStatus
  ) {
    await this.inquiries.updateOne(
      { ticketId },
      { $set: { notificationStatus: status } }
    );
  }
}
