import { Document } from 'mongodb';
import { QuoteRequest, BulkInquiry, CustomProductInput } from '../validation/schemas.js';

export type NotificationStatus = 'pending' | 'sent' | 'not_configured' | 'failed';

export interface QuoteDocument extends Document, QuoteRequest {
  refCode: string;
  totalLots: number;
  notificationStatus: NotificationStatus;
  createdAt: Date;
}

export interface InquiryDocument extends Document, BulkInquiry {
  ticketId: string;
  notificationStatus: NotificationStatus;
  createdAt: Date;
}

export interface CustomProductDocument extends Document, CustomProductInput {
  id: string;
  cartName: string;
  createdAt: Date;
}
