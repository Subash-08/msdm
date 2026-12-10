import Link from 'next/link';
import { pageMeta } from '../../lib/seo';
import { publishedEntries } from '../../lib/public-content';
import ArticleCard from '../../components/blog/article-card';
import FilterCollection from '../../components/behavior/filter-collection';
import { BreadcrumbSchema } from '../../components/seo/structured-data';

export const metadata = pageMeta({ path: '/blog/', title: 'Digital Marketing Guides & Checklists', description: 'Read practical guides from MS Digital Media on local SEO for Chennai businesses, preparing social ad campaigns and writing useful website copy.' });

export const dynamic = 'force-dynamic';
export default async function Page() {
  const insights = await publishedEntries('blog');
  const featured = insights[0];
  return (
    <div className="story-container journal-index">
      <BreadcrumbSchema items={[[ 'Blog', '/blog/' ]]} />
      <header className="journal-intro"><p className="story-kicker">The MSDM journal</p><h1>Digital marketing guides</h1><p className="story-deck">Find practical checklists for local search, social ads and writing website pages that answer customers’ questions.</p></header>
      {featured && <Link className="journal-feature" href={featured.href}>
        <div className="journal-feature-image"><img src={featured.image} alt={featured.alt || ""} width={featured.imageWidth || 640} height={featured.imageHeight || 480} fetchPriority="high" /></div>
        <div className="journal-feature-copy"><p className="journal-meta"><span>Featured / {featured.category}</span>{featured.readTime}</p><h2>{featured.title}</h2><p>{featured.description}</p><span className="journal-feature-link">Read the guide <span aria-hidden="true">↗</span></span></div>
      </Link>}
      {!featured && <p>There are no published articles yet.</p>}
      <section className="journal-archive" aria-labelledby="journal-articles"><h2 id="journal-articles" data-reveal="text">Explore the journal</h2><FilterCollection label="Filter articles by topic" items={insights.map(article => ({id: article.href, category: article.category, content: <ArticleCard article={article} />}))} /></section>
    </div>
  );
}
