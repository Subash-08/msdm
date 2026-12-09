import { absolute, entryLastModified, indexable, siteUrl } from '../lib/seo';
import { publishedEntries } from '../lib/public-content';
import { services } from '../content/services';

export const dynamic = 'force-dynamic';
export default async function sitemap() {
  // Show the URL inventory during local development without enabling indexing.
  const localPreview = process.env.NODE_ENV === 'development'
    && ['localhost', '127.0.0.1', '[::1]'].includes(new URL(siteUrl).hostname);
  if (!indexable && !localPreview) return [];
  const [articles, studies] = await Promise.all([publishedEntries('blog', true), publishedEntries('case-study', true)]);
  const paths = ['/', '/about/', '/contact/', '/services/', '/blog/', '/case-study/', '/privacy-policy/', ...services.map(({ slug }) => '/services/' + slug + '/')];
  return [
    ...paths.map(path => ({ url: absolute(path) })),
    ...[...articles, ...studies].filter(entry => !entry.noindex && !entry.sample).map(entry => ({
      url: absolute(entry.href), lastModified: entryLastModified(entry),
    })),
  ];
}
