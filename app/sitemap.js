import { absolute, indexable } from '../lib/seo';
import { publishedEntries } from '../lib/public-content';
import { services } from '../content/services';

export const dynamic = 'force-dynamic';
export default async function sitemap() {
  if (!indexable) return [];
  const [articles, studies] = await Promise.all([publishedEntries('blog'), publishedEntries('case-study')]);
  const paths = ['/', '/about/', '/contact/', '/services/', '/blog/', '/case-study/', '/privacy-policy/', ...services.map(({ slug }) => '/services/' + slug + '/')];
  return [
    ...paths.map(path => ({ url: absolute(path) })),
    ...[...articles, ...studies].filter(entry => !entry.noindex && !entry.sample).map(entry => ({
      url: absolute(entry.href), lastModified: entry.updatedAt || entry.publishedAt,
    })),
  ];
}
