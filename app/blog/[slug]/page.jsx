import { notFound } from 'next/navigation';
import ArticlePage from '../../../components/blog/article-page';
import { EntrySchema } from '../../../components/seo/structured-data';
import { publishedEntries } from '../../../lib/public-content';
import { entryMeta } from '../../../lib/seo';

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
  return <><EntrySchema entry={article} /><ArticlePage article={article} related={articles.filter(item => item.slug !== slug).slice(0, 2)} /></>;
}
