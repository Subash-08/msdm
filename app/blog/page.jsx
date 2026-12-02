import { pageMeta } from '../../lib/seo';
import { publishedEntries } from '../../lib/public-content';
import ArticleCard from '../../components/blog/article-card';
import FilterCollection from '../../components/behavior/filter-collection';

export const metadata = pageMeta({"path": "/blog/", "title": "Digital Marketing Journal", "description": "Practical guides to local search, paid campaigns, content and website copy."});

export const dynamic = 'force-dynamic';
export default async function Page() {
  const insights = await publishedEntries('blog');
  const featured = insights[0];
  return (
    <div className="story-container journal-index">
      <header className="journal-intro"><p className="story-kicker">The MSDM journal</p><h1>Good questions.<br />Useful answers.</h1><p className="story-deck">Practical notes on getting found, reaching your audience and making your website work harder.</p></header>
      {featured && <a className="journal-feature" href={featured.href}>
        <div className="journal-feature-image"><img src={featured.image} alt={featured.alt || ""} width={featured.imageWidth || 640} height={featured.imageHeight || 480} fetchPriority="high" /></div>
        <div className="journal-feature-copy"><p className="journal-meta"><span>Featured / {featured.category}</span>{featured.readTime}</p><h2>{featured.title}</h2><p>{featured.description}</p><span className="journal-feature-link">Read the guide <span aria-hidden="true">↗</span></span></div>
      </a>}
      {!featured && <p>There are no published articles yet.</p>}
      <section className="journal-archive" aria-labelledby="journal-articles"><h2 id="journal-articles" data-reveal="text">Explore the journal</h2><FilterCollection label="Filter articles by topic" items={insights.map(article => ({id: article.href, category: article.category, content: <ArticleCard article={article} />}))} /></section>
    </div>
  );
}
