import 'server-only';
import { cache } from 'react';
import { db } from './db.mjs';
import { seedEntries } from './seed.mjs';

export const publishedEntries = cache(async kind => {
  const entries = process.env.MONGODB_URI
    ? await (await db()).collection('entries').find({ kind, status: 'published' }, { projection: { _id: 0 } }).sort({ publishedAt: -1, slug: 1 }).toArray()
    : seedEntries.filter(entry => entry.kind === kind);
  return entries.map(entry => ({ ...entry, href: '/' + kind + '/' + entry.slug + '/' }));
});
