import { notFound } from 'next/navigation';
import ArticlePage from '../../../components/blog/article-page';
import { EntrySchema } from '../../../components/seo/structured-data';
import { publishedEntries } from '../../../lib/public-content';
import { entryMeta } from '../../../lib/seo';
import { relatedEditorialLinks } from '../../../lib/editorial-links';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = (await publishedEntries('blog', true)).find(item => item.slug === slug);
  return article ? entryMeta(article) : { robots: { index: false, follow: false } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const articles = await publishedEntries('blog', true);
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  const editorialLinks = await relatedEditorialLinks(article);
  const linkedPaths = new Set(editorialLinks.map(item => item.href));
  const related = articles.filter(item => item.slug !== slug && !item.sample && !item.noindex && !linkedPaths.has(item.href))
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 2);
  return <><EntrySchema entry={article} /><ArticlePage article={article} related={related} editorialLinks={editorialLinks} /></>;
}
