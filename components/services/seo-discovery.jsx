import MarketingIcon from '../ui/marketing-icon';
import '../../styles/seo-discovery.css';

const priorities = [
  ['seo', 'Organic & Local Search Visibility', 'Help customers find your business in relevant searches and local listings.'],
  ['web-development', 'Website Content & Technical SEO', 'Give people useful information on pages that search engines can access.'],
  ['aeo', 'Answer Engines & AI Search', 'Make clear, credible answers available across evolving search experiences.'],
];
const areas = [
  ['SEO Audit & Strategy', 'Understand your current search performance, identify optimisation gaps and establish clear priorities for improvement.', 'seo'],
  ['On-Page SEO', 'Improve website content, page structure, metadata and internal links to align with relevant customer searches.', 'web-development'],
  ['Technical SEO', 'Address technical issues affecting website accessibility, indexing, mobile usability and search performance.', 'Plan'],
  ['Local SEO', 'Strengthen your business presence in location-based searches through Google Business Profile and relevant local content.', 'Discover'],
  ['Content & Keyword Strategy', 'Develop useful content around customer questions, product searches and commercial intent across the buying journey.', 'aeo'],
  ['Authority Building', 'Strengthen online credibility through relevant industry references, earned quality backlinks and consistent business information.', 'personal-branding'],
];
const discovery = [
  { icon: 'seo', acronym: 'SEO', name: 'Search Engine Optimisation', description: 'Help customers discover your website through relevant organic search results and accurate local business information.', examples: 'Google Search · Bing · Google Maps' },
  { icon: 'aeo', acronym: 'AEO', name: 'Answer Engine Optimisation', description: 'Make your content easier to understand and more useful when customers ask specific questions.', examples: 'Direct answers · Featured snippets · Voice search' },
  { icon: 'geo', acronym: 'GEO', name: 'Generative Engine Optimisation', description: 'Improve opportunities for your brand to be discovered and referenced through credible, accessible content in AI-powered search experiences.', examples: 'ChatGPT · Gemini · Perplexity · Google AI Overviews' },
];

export function SeoPriorities() {
  return <section className="seo-priorities story-container" aria-labelledby="seo-priorities-title">
    <header data-stagger><p className="service-section-label" data-reveal="text">Search priorities</p><h2 id="seo-priorities-title" data-reveal="text">Build a Stronger Search Presence.</h2></header>
    <div className="seo-priority-grid" data-stagger>{priorities.map(([icon,title,detail])=><article key={title} data-reveal="up"><MarketingIcon name={icon} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
  </section>;
}

export function SeoServices() {
  return <section className="seo-services" id="service-details" aria-labelledby="seo-services-title"><div className="story-container seo-services-layout">
    <header data-stagger><p className="service-section-label" data-reveal="text">Our SEO Services</p><h2 id="seo-services-title" data-reveal="text">A Complete Approach to Organic Search Growth</h2><p data-reveal="text">Every business has different search opportunities. As an SEO agency in Chennai, we develop strategies around your website, audience, competition and growth objectives.</p><a className="service-method-link" href="/contact/?service=seo" data-reveal="up">Discuss your search priorities <span aria-hidden="true">↗</span></a></header>
    <div className="seo-service-grid" data-stagger>{areas.map(([title,detail,icon])=><article key={title} data-reveal="up"><MarketingIcon name={icon} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
  </div></section>;
}

export function SearchEvolution() {
  return <section className="seo-evolution" aria-labelledby="seo-evolution-title"><div className="story-container">
    <header data-stagger><p className="service-section-label" data-reveal="text">The evolution of search</p><h2 id="seo-evolution-title" data-reveal="text">Search Is Changing.<br />So Are the Opportunities.</h2><p data-reveal="text">Customers discover businesses through traditional search results, direct answers and AI-powered platforms. We bring SEO, AEO and GEO together to support your brand’s visibility across these evolving search experiences.</p></header>
    <div className="seo-discovery-grid" data-stagger>{discovery.map(item=><article key={item.acronym} data-reveal="up"><div className="seo-discovery-mark"><MarketingIcon name={item.icon} /><strong>{item.acronym}</strong></div><h3>{item.name}</h3><p>{item.description}</p><span>{item.examples}</span></article>)}</div>
    <footer data-stagger><strong data-reveal="text">One Search Strategy. Multiple Discovery Opportunities.</strong><p data-reveal="text">Useful content, accessible pages and established SEO practices underpin this work. Search features and AI citations are selected by each platform and cannot be guaranteed.</p><a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer">Read Google’s guidance on AI features and your website ↗</a></footer>
  </div></section>;
}
