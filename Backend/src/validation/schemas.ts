import { z } from 'zod';

const quoteItemSchema = z.object({
  id: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(140),
  moq: z.string().trim().min(1).max(60),
  batches: z.number().int().min(1).max(999),
});

export const quoteRequestSchema = z.object({
  company: z.string().trim().min(1).max(140),
  email: z.string().trim().email().max(160),
  country: z.string().trim().min(1).max(100),
  incoterm: z.enum(['FOB', 'CIF', 'EXW']),
  privateLabel: z.boolean().default(false),
  items: z.array(quoteItemSchema).max(50).default([]),
});

export const bulkInquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(160),
  companyCountry: z.string().trim().max(160).default(''),
  orderType: z.string().trim().min(1).max(120),
  message: z.string().trim().min(1).max(2000),
});

const isAllowedImageUrl = (value: string) => {
  if (
    value.startsWith('/assets/') ||
    value.startsWith('/src/assets/') ||
    value.startsWith('data:image/png;base64,') ||
    value.startsWith('data:image/jpeg;base64,') ||
    value.startsWith('data:image/webp;base64,')
  ) {
    return true;
  }
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default('');

export const customProductSchema = z.object({
  name: z.string().trim().min(1).max(120),
  cartName: optionalText(120),
  moq: z.string().trim().min(1).max(60),
  shortDesc: z.string().trim().min(1).max(260),
  division: z.enum(['tablets', 'capsules', 'liquids']),
  botanicalName: optionalText(140),
  standardization: optionalText(140),
  packaging: optionalText(140),
  hsCode: optionalText(30),
  shelfLife: optionalText(40),
  certifications: z
    .array(z.string().trim().min(1).max(50))
    .max(10)
    .default(['WHO-GMP', 'ISO 22000', 'AYUSH']),
  imageUrl: z
    .string()
    .trim()
    .max(350_000)
    .optional()
    .refine((value) => value === undefined || isAllowedImageUrl(value), {
      message: 'Image must be a local asset, supported image data URL, or HTTPS URL.',
    }),
  imageAlt: optionalText(180),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export type BulkInquiry = z.infer<typeof bulkInquirySchema>;
export type CustomProductInput = z.infer<typeof customProductSchema>;

export function formatValidationError(error: z.ZodError) {
  return error.issues
    .map((issue) => {
      const field = issue.path.length ? issue.path.join('.') : 'request';
      return `${field}: ${issue.message}`;
    })
    .join('; ');
}
