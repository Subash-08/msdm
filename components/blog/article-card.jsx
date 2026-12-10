
import Link from 'next/link';
export default function ArticleCard({ article }) {
  return (
    <Link className="journal-card" href={article.href}>
      <div className="journal-card-image"><img src={article.image} alt="" width={article.imageWidth || 640} height={article.imageHeight || 480} loading="lazy" /><span aria-hidden="true">↗</span></div>
      <p className="journal-meta"><span>{article.category}</span>{article.readTime}</p>
      <h2>{article.title}</h2><p>{article.description}</p>
    </Link>
  );
}
