import { MongoClient } from 'mongodb';

// Keep one connection pool across requests and development module reloads.
const connectionKey = Symbol.for('msdm.mongodb.connection');
const connection = globalThis[connectionKey] ??= { promise: null };

export async function db() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');

  if (!connection.promise) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      minPoolSize: 0,
      maxIdleTimeMS: 60000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
      serverSelectionTimeoutMS: 5000,
      waitQueueTimeoutMS: 5000,
    });
    const invalidate = () => {
      if (connection.promise === pending) connection.promise = null;
    };
    client.once('topologyClosed', invalidate);
    const pending = client.connect().catch(async error => {
      invalidate();
      await client.close().catch(() => {});
      throw error;
    });
    connection.promise = pending;
  }

  const client = await connection.promise;
  return client.db(process.env.MONGODB_DB || 'msdm');
}
