import Link from 'next/link';
import { company } from '../../content/company';
import { legacyArticleServices, services } from '../../content/services';
import { iso } from '../../lib/seo';
import ArticleCard from './article-card';

export default function ArticlePage({ article, related, editorialLinks = [] }) {
  const service = article.service === undefined ? legacyArticleServices[article.slug] : undefined;
  const serviceHref = service && services.some(({ slug }) => slug === service.slug)
    ? `/services/${service.slug}/`
    : null;

  return (
    <article className="journal-article">
      <header className="story-container article-intro">
        <Link className="story-back" href="/blog/">← Back to the journal</Link>
        <p className="journal-meta"><span>{article.category}</span>{article.readTime}</p>
        <h1>{article.title}</h1><p className="story-deck">{article.description}</p>
        <div className="article-byline"><img src="/msdm-icon.png" alt="" width="156" height="177" /><span>By {article.author || company.name}<small>{iso(article.publishedAt) ? <time dateTime={iso(article.publishedAt)}>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(article.publishedAt))}</time> : 'Practical marketing notes'}</small></span><a href="#article-body">Start reading ↓</a></div>
      </header>
      <div className="story-container article-cover"><img src={article.image} alt={article.alt || ""} width={article.imageWidth || 640} height={article.imageHeight || 480} fetchPriority="high" /></div>
      <div className="story-container article-layout" id="article-body">
        <aside className="story-contents"><nav aria-label="On this page"><p>In this article</p>{article.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}<a href="#article-checklist">Your next steps</a></nav></aside>
        <div className="article-prose">
          {article.sections.map(section => <section key={section.id} id={section.id} data-stagger><h2 data-reveal="text">{section.heading}</h2>{section.body.split(/\n+/).map((paragraph, index) => <p data-reveal="text" key={index}>{paragraph}</p>)}</section>)}
          <section className="article-checklist" id="article-checklist"><h2>Make a start</h2><p>Use this checklist as you review your business.</p>{article.sections.map(section => <label key={section.id}><input type="checkbox" /><span>{section.heading}</span></label>)}</section>
          {editorialLinks.length > 0 && <aside aria-label="Related resources"><h2>Related resources</h2><ul>{editorialLinks.map(link => <li key={link.href}><a className="story-context-link" href={link.href}>{link.title}</a></li>)}</ul></aside>}
          <aside className="article-enquiry" data-stagger>
            <h2 data-reveal="text">Put the ideas to work.</h2>
            <p>{serviceHref
              ? <>Explore our <Link className="story-context-link" href={serviceHref}>{service.label}</Link> to see what we can help with.</>
              : 'Talk through your website, audience and marketing priorities with our team.'}</p>
            <Link className="story-action" href="/contact/">{company.discoveryCta}<span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </div>
      {related.length > 0 && <section className="story-container article-related" aria-labelledby="related-title"><h2 id="related-title">Keep reading</h2><div className="related-grid">{related.map(item => <ArticleCard key={item.href} article={item} />)}</div></section>}
    </article>
  );
}
