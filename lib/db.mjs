import { MongoClient } from 'mongodb';

let client;
export async function db() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
  client ??= new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 10, serverSelectionTimeoutMS: 5000, waitQueueTimeoutMS: 5000,
  });
  return client.db(process.env.MONGODB_DB || 'msdm');
}
