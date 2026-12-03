import { Db, MongoClient } from 'mongodb';
import { BackendConfig } from './env.js';

export interface DatabaseConnection {
  client: MongoClient;
  db: Db;
}

export async function connectDatabase(
  config: BackendConfig
): Promise<DatabaseConnection> {
  const client = new MongoClient(config.mongoUri);
  await client.connect();

  try {
    const db = client.db(config.mongoDatabaseName);
    await db.command({ ping: 1 });
    await Promise.all([
      db.collection('quotes').createIndex({ refCode: 1 }, { unique: true }),
      db.collection('quotes').createIndex({ createdAt: -1 }),
      db.collection('inquiries').createIndex({ ticketId: 1 }, { unique: true }),
      db.collection('inquiries').createIndex({ createdAt: -1 }),
      db.collection('customProducts').createIndex({ id: 1 }, { unique: true }),
      db.collection('customProducts').createIndex({ createdAt: -1 }),
    ]);

    return { client, db };
  } catch (error) {
    await client.close();
    throw error;
  }
}
