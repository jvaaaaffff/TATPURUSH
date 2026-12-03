import { randomUUID } from 'node:crypto';
import { CustomProductDocument } from '../models/documents.js';
import { ProductRepository } from '../repositories/product.repository.js';
import { CustomProductInput } from '../validation/schemas.js';

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  async list() {
    return this.repository.list();
  }

  async getById(id: string) {
    return this.repository.findById(id);
  }

  async create(input: CustomProductInput) {
    const name = input.name.trim();
    const product: CustomProductDocument = {
      ...input,
      id: `custom-${randomUUID()}`,
      cartName: input.cartName || name,
      botanicalName:
        input.botanicalName || 'Standardized Ayurvedic Botanical Blend',
      standardization:
        input.standardization || 'WHO-GMP Standardized Extract',
      packaging: input.packaging || '60N Export HDPE Bottle',
      hsCode: input.hsCode || '3004.9011',
      shelfLife: input.shelfLife || '36 Months',
      certifications:
        input.certifications.length > 0
          ? input.certifications
          : ['WHO-GMP', 'ISO 22000', 'AYUSH'],
      imageAlt: input.imageAlt || name,
      createdAt: new Date(),
    };
    return this.repository.create(product);
  }
}
