import nodemailer, { Transporter } from 'nodemailer';
import { SmtpConfig } from './env.js';
import {
  InquiryDocument,
  NotificationStatus,
  QuoteDocument,
} from '../models/documents.js';

export interface NotificationResult {
  sent: boolean;
  status: Exclude<NotificationStatus, 'pending'>;
}

export interface ExportMailer {
  readonly isConfigured: boolean;
  sendQuoteNotification(quote: QuoteDocument): Promise<NotificationResult>;
  sendInquiryNotification(inquiry: InquiryDocument): Promise<NotificationResult>;
  close(): void;
}

function safeErrorCode(error: unknown) {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String(error.code);
  }
  return 'unknown';
}

export function createMailer(config: SmtpConfig | null): ExportMailer {
  const transporter: Transporter | null = config
    ? nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.port === 465,
        requireTLS: config.port !== 465,
        auth: {
          user: config.user,
          pass: config.password,
        },
      })
    : null;

  const deliver = async (
    subject: string,
    text: string
  ): Promise<NotificationResult> => {
    if (!transporter || !config) {
      return { sent: false, status: 'not_configured' };
    }

    try {
      await transporter.sendMail({
        from: config.from,
        to: config.to,
        subject,
        text,
      });
      return { sent: true, status: 'sent' };
    } catch (error) {
      console.error('SMTP notification delivery failed.', {
        code: safeErrorCode(error),
      });
      return { sent: false, status: 'failed' };
    }
  };

  return {
    isConfigured: Boolean(transporter),
    sendQuoteNotification: (quote) =>
      deliver(
        `New export quotation request ${quote.refCode}`,
        [
          'A new export quotation request was submitted.',
          '',
          `Reference: ${quote.refCode}`,
          `Company: ${quote.company}`,
          `Business email: ${quote.email}`,
          `Destination: ${quote.country}`,
          `Incoterm: ${quote.incoterm}`,
          `Private label: ${quote.privateLabel ? 'Yes' : 'No'}`,
          `Total MOQ lots: ${quote.totalLots}`,
          '',
          'Products:',
          ...quote.items.map(
            (item) => `- ${item.name} (${item.moq}) x ${item.batches}`
          ),
        ].join('\n')
      ),
    sendInquiryNotification: (inquiry) =>
      deliver(
        `New bulk inquiry ${inquiry.ticketId}`,
        [
          'A new bulk export inquiry was submitted.',
          '',
          `Ticket: ${inquiry.ticketId}`,
          `Name: ${inquiry.name}`,
          `Business email: ${inquiry.email}`,
          `Company / country: ${inquiry.companyCountry || 'Not provided'}`,
          `Inquiry type: ${inquiry.orderType}`,
          '',
          'Message:',
          inquiry.message,
        ].join('\n')
      ),
    close: () => transporter?.close(),
  };
}
