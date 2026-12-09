import { services } from '../content/services';
import { publishedEntries } from './public-content';

export const MAX_RELATED_ENTRIES = 3;

export function entryKey({ kind, slug }) {
  return kind + '/' + slug;
}

export function editorialLinkOptions(entries, currentKey) {
  return entries.filter(entry => entryKey(entry) !== currentKey && !entry.sample && !entry.noindex);
}

export async function loadEditorialLinkOptions(database, currentKey) {
  const entries = await database.collection('entries').find(
    { kind: { $in: ['blog', 'case-study'] }, status: 'published' },
    { projection: { _id: 0, kind: 1, slug: 1, title: 1, sample: 1, noindex: 1 } },
  ).sort({ title: 1 }).toArray();
  return editorialLinkOptions(entries, currentKey).map(entry => ({
    key: entryKey(entry), title: entry.title, kind: entry.kind,
  }));
}

export async function relatedEditorialLinks(entry) {
  const links = [];
  const service = services.find(({ slug }) => slug === entry.service);
  if (entry.kind === 'blog' && service) {
    links.push({ href: '/services/' + service.slug + '/', title: service.title });
  }
  if (!entry.relatedEntries?.length) return links;

  const [articles, studies] = await Promise.all([publishedEntries('blog'), publishedEntries('case-study')]);
  const allowed = new Map(editorialLinkOptions([...articles, ...studies], entryKey(entry)).map(
    item => [entryKey(item), item],
  ));
  for (const key of entry.relatedEntries.slice(0, MAX_RELATED_ENTRIES)) {
    const target = allowed.get(key);
    if (target) links.push({ href: target.href, title: target.title });
  }
  return links;
}
