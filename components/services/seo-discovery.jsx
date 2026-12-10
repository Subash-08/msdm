import Link from 'next/link';
import MarketingIcon from '../ui/marketing-icon';
import '../../styles/seo-discovery.css';

const areas = [
  ['SEO Audit & Strategy', 'Understand your current search performance, identify optimisation gaps and establish clear priorities for improvement.', 'seo'],
  ['On-Page SEO', 'Improve website content, page structure, metadata and internal links to align with relevant customer searches.', 'web-development'],
  ['Technical SEO', 'Address technical issues affecting website accessibility, indexing, mobile usability and search performance.', 'Plan'],
  ['Local SEO', 'Strengthen your business presence in location-based searches through Google Business Profile and relevant local content.', 'Discover'],
  ['Content & Keyword Strategy', 'Develop useful content around customer questions, product searches and commercial intent across the buying journey.', 'aeo'],
  ['Off-Page SEO', 'Review business listings, brand mentions and existing backlinks to identify where your business information or online references could be improved.', 'personal-branding'],
];
const discovery = [
  { icon: 'seo', acronym: 'SEO', name: 'Search Engine Optimisation', description: 'Help customers discover your website through relevant organic search results and accurate local business information.', examples: 'Google Search · Bing · Google Maps' },
  { icon: 'aeo', acronym: 'AEO', name: 'Answer Engine Optimisation', description: 'Make your content easier to understand and more useful when customers ask specific questions.', examples: 'Direct answers · Featured snippets · Voice search' },
  { icon: 'geo', acronym: 'GEO', name: 'Generative Engine Optimisation', description: 'Improve opportunities for your brand to be discovered and referenced through credible, accessible content in AI-powered search experiences.', examples: 'ChatGPT · Gemini · Perplexity · Google AI Overviews' },
];

export function SeoServices() {
  return <section className="seo-services" id="service-details" aria-labelledby="seo-services-title"><div className="story-container seo-services-layout">
    <header data-stagger><p className="service-section-label" data-reveal="text">Our SEO Services</p><h2 id="seo-services-title" data-reveal="text">A Complete Approach to Organic Search Growth</h2><p data-reveal="text">Every business has different search opportunities. As an SEO agency in Chennai, we develop strategies around your website, audience, competition and growth objectives.</p><Link className="service-method-link" href="/contact/?service=seo" data-reveal="up">Discuss your search priorities <span aria-hidden="true">↗</span></Link></header>
    <div className="seo-service-grid" data-stagger>{areas.map(([title,detail,icon])=><article key={title} data-reveal="up"><MarketingIcon name={icon} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
  </div></section>;
}

export function SearchEvolution() {
  return <section className="seo-evolution" aria-labelledby="seo-evolution-title"><div className="story-container">
    <header data-stagger><p className="service-section-label" data-reveal="text">The evolution of search</p><h2 id="seo-evolution-title" data-reveal="text">Be visible wherever your customers search.</h2><p data-reveal="text">Customers discover businesses through traditional search results, direct answers and AI-powered platforms. SEO, AEO and GEO bring these ways of finding your business into one strategy.</p></header>
    <div className="seo-discovery-grid" data-stagger>{discovery.map(item=><article id={item.icon} key={item.acronym} data-reveal="up"><div className="seo-discovery-mark"><MarketingIcon name={item.icon} /><strong>{item.acronym}</strong></div><h3>{item.name}</h3><p>{item.description}</p><span>{item.examples}</span></article>)}</div>
    <p>GEO focuses on discovery through public content. <Link className="story-context-link" href="/services/chatgpt-ads/">ChatGPT Ads</Link> are paid placements that OpenAI displays separately from its answers.</p>
    <footer data-stagger><strong data-reveal="text">One search strategy. Multiple ways to be discovered.</strong><p data-reveal="text">Useful content, accessible pages and established SEO practices underpin this work. Each platform decides which sites to show or cite.</p><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Read Google’s guidance on generative AI search ↗</a></footer>
  </div></section>;
}

const measurements = [
  ['Search visibility', 'Impressions, clicks and the queries that lead people to your pages.'],
  ['Organic traffic', 'Visits from search and the pages where those visits begin.'],
  ['Local search presence', 'Google Business Profile visibility and interactions, where applicable.'],
  ['Customer actions', 'Calls, forms and other agreed actions, with confirmed bookings or sales checked against your records when available.'],
];

export function SearchMeasurement() {
  return (
    <section className="seo-services" aria-labelledby="seo-measurement-title">
      <div className="story-container seo-services-layout">
        <header data-stagger>
          <p className="service-section-label" data-reveal="text">SEO in action</p>
          <h2 id="seo-measurement-title" data-reveal="text">What we measure</h2>
          <p data-reveal="text">We review how people find your business and what they do next. The measures depend on your goals, available data and tracking setup.</p>
          <Link className="service-method-link" href="/contact/?service=seo#enquiry">Discuss your SEO goals ↗</Link>
        </header>
        <dl className="seo-service-grid seo-measurement-grid" data-stagger>
          {measurements.map(([title, detail]) => (
            <div key={title} data-reveal="up"><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SeoRelatedServices() {
  return (
    <section className="connected-services" aria-labelledby="seo-related-title">
      <div className="connected-services-inner">
        <p className="service-section-label">Connected digital marketing</p>
        <h2 id="seo-related-title">Make search part of a stronger digital strategy.</h2>
        <div data-stagger>
          <Link href="/services/google-ads/" data-reveal="up"><span><strong>Google Ads Management</strong><br />Reach people actively searching through paid campaigns.</span><span aria-hidden="true">↗</span></Link>
          <Link href="/services/web-development/" data-reveal="up"><span><strong>Web Development</strong><br />Make your website easier to navigate and enquire through.</span><span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
