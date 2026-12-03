import { FormulationItem } from '../data/catalog';

export interface QuoteRequestPayload {
  company: string;
  email: string;
  country: string;
  incoterm: 'FOB' | 'CIF' | 'EXW';
  privateLabel: boolean;
  items: { id: string; name: string; moq: string; batches: number }[];
}

export interface QuoteResponse {
  refCode: string;
  totalLots: number;
  incoterm: 'FOB' | 'CIF' | 'EXW';
  receivedAt: string;
}

export interface BulkInquiryPayload {
  name: string;
  email: string;
  companyCountry: string;
  orderType: string;
  message: string;
}

export interface BulkInquiryResponse {
  ticketId: string;
  orderType: string;
  receivedAt: string;
}

export async function submitExportQuote(
  payload: QuoteRequestPayload
): Promise<QuoteResponse> {
  const response = await fetch('/api/quotes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : 'Unable to submit export inquiry. Please try again.'
    );
  }

  return data as QuoteResponse;
}

export async function submitBulkInquiry(
  payload: BulkInquiryPayload
): Promise<BulkInquiryResponse> {
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : 'Unable to send bulk inquiry message. Please try again.'
    );
  }

  return data as BulkInquiryResponse;
}

export async function createCustomProductApi(
  product: Omit<FormulationItem, 'id'>
): Promise<FormulationItem | null> {
  try {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return (data?.product as FormulationItem) || null;
  } catch {
    return null;
  }
}
