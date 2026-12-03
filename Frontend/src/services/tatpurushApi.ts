import { FormulationItem } from '../data/catalog';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') ||
  (import.meta.env.DEV ? 'http://localhost:3001' : '');

function apiUrl(path: string) {
  return `${API_BASE_URL}${path}`;
}

function getApiError(data: unknown, fallback: string) {
  if (
    typeof data === 'object' &&
    data !== null &&
    'error' in data &&
    typeof data.error === 'string'
  ) {
    return data.error;
  }
  return fallback;
}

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
  notificationSent?: boolean;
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
  notificationSent?: boolean;
}

export async function getCustomProductsApi(): Promise<FormulationItem[]> {
  const response = await fetch(apiUrl('/api/products'), {
    headers: { Accept: 'application/json' },
  });
  const data: { customProducts?: FormulationItem[]; error?: string } | null =
    await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiError(data, 'Unable to load custom products from the backend.')
    );
  }
  if (!Array.isArray(data?.customProducts)) {
    throw new Error('The backend returned an invalid custom products response.');
  }
  return data.customProducts;
}

export async function submitExportQuote(
  payload: QuoteRequestPayload
): Promise<QuoteResponse> {
  const response = await fetch(apiUrl('/api/quotes'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      getApiError(data, 'Unable to submit export inquiry. Please try again.')
    );
  }

  return data as QuoteResponse;
}

export async function submitBulkInquiry(
  payload: BulkInquiryPayload
): Promise<BulkInquiryResponse> {
  const response = await fetch(apiUrl('/api/inquiries'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      getApiError(data, 'Unable to send bulk inquiry message. Please try again.')
    );
  }

  return data as BulkInquiryResponse;
}

export async function createCustomProductApi(
  product: Omit<FormulationItem, 'id'>,
  adminApiKey: string
): Promise<FormulationItem> {
  const response = await fetch(apiUrl('/api/products'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Api-Key': adminApiKey,
    },
    body: JSON.stringify(product),
  });
  const data: { product?: FormulationItem; error?: string } | null =
    await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiError(data, 'Unable to save the custom product to the backend.')
    );
  }

  if (!data?.product) {
    throw new Error('The backend returned an invalid custom product response.');
  }

  return data.product;
}
