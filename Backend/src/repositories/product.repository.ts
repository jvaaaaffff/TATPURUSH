import { Db } from 'mongodb';
import { CustomProductDocument } from '../models/documents.js';

export class ProductRepository {
  private readonly products;

  constructor(db: Db) {
    this.products = db.collection<CustomProductDocument>('customProducts');
  }

  async create(product: CustomProductDocument) {
    await this.products.insertOne(product);
    return product;
  }

  async list() {
    const products = await this.products
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
    return products.map(({ _id: _ignored, ...product }) => product);
  }

  async findById(id: string) {
    const product = await this.products.findOne({ id });
    if (!product) return null;
    const { _id: _ignored, ...publicProduct } = product;
    return publicProduct;
  }
}
