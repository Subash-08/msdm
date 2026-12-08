import 'server-only';
import { cache } from 'react';
import { db } from './db.mjs';
import { seedEntries } from './seed.mjs';

const pendingReads = globalThis[Symbol.for('msdm.public-content.pending')] ??= new Map();
const temporaryConnectionErrors = new Set([
  'MongoWaitQueueTimeoutError', 'MongoServerSelectionError', 'MongoNetworkError',
  'MongoNetworkTimeoutError', 'MongoTopologyClosedError', 'MongoPoolClearedError',
]);

async function readPublished(kind) {
  // Share concurrent reads across requests without retaining stale publication states.
  if (pendingReads.has(kind)) return pendingReads.get(kind);
  const pending = (async () => {
    try {
      return await (await db()).collection('entries')
        .find({ kind, status: 'published' }, { projection: { _id: 0 }, maxTimeMS: 5000 })
        .sort({ publishedAt: -1, slug: 1 }).toArray();
    } catch (error) {
      if (!temporaryConnectionErrors.has(error.name)) throw error;
      // Never substitute demo content or previously unpublished entries during an outage.
      console.error('[public-content] Database temporarily unavailable:', error.name);
      return [];
    }
  })();
  pendingReads.set(kind, pending);
  try {
    return await pending;
  } finally {
    if (pendingReads.get(kind) === pending) pendingReads.delete(kind);
  }
}

export const publishedEntries = cache(async kind => {
  const entries = process.env.MONGODB_URI
    ? await readPublished(kind)
    : seedEntries.filter(entry => entry.kind === kind);
  return entries.map(entry => ({ ...entry, href: '/' + kind + '/' + entry.slug + '/' }));
});
