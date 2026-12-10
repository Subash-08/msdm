import Link from 'next/link';
import { company } from '../../content/company';
import { faqs } from '../../content/faqs';
import { publishedEntries } from '../../lib/public-content';

const briefs = [
  ['Help customers find our venue and check availability.', 'Weddings & events', 'Local SEO and enquiry pages'],
  ['Show people what we offer before they contact us.', 'Hospitality & catering', 'Search visibility and short videos'],
  ['Explain what makes our programme a good fit.', 'Education & training', 'Service pages and paid campaigns'],
  ['Give buyers enough detail to request a consultation.', 'Real estate & interiors', 'Search and landing pages'],
  ['Keep our products visible between promotions.', 'Retail', 'Publishing and campaign creative'],
  ['Help the right prospects understand our offer.', 'B2B services', 'Positioning and website copy'],
];

export function ClientBriefs() {
  return (
    <section className="client-briefs" aria-labelledby="briefs-title">
      <div className="closing-wrap">
        <header className="briefs-heading" data-stagger>
          <h2 id="briefs-title" data-reveal="text">What businesses ask us to solve</h2>
          <p data-reveal="text">Example briefs for industries we work with.</p>
        </header>
        <div className="briefs-grid" data-stagger>
          {briefs.map(([goal, sector, approach]) => (
            <article className="brief-card" key={sector} data-reveal="up">
              <p className="brief-bubble">{goal}</p>
              <div className="brief-caption">
                <span className="brief-symbol" aria-hidden="true">↗</span>
                <div><h3>{sector}</h3><p>{approach}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightCards({ insights }) {
  return (
    <div className="insight-grid" data-stagger>
      {insights.map(({ href, category, title, image, alt, imageWidth, imageHeight }) => (
        <article className="insight-card" key={href} data-stagger>
          <div className="insight-image" data-reveal="image">
            <img src={image} alt={alt || ""} width={imageWidth || 640} height={imageHeight || 480} loading="lazy" decoding="async" />
          </div>
          <p className="insight-category" data-reveal="text">{category}</p>
          <h3 data-reveal="text">{title}</h3>
          <Link href={href} aria-label={`Read more: ${title}`} data-reveal="text">Read article <span aria-hidden="true">↗</span></Link>
        </article>
      ))}
    </div>
  );
}

export async function LatestInsights() {
  const insights = (await publishedEntries('blog')).slice(0, 3);
  if (!insights.length) return null;
  return (
    <section className="closing-wrap insights-section" aria-labelledby="insights-title">
      <header className="insights-heading">
        <div data-stagger>
          <p className="closing-label" data-reveal="text">News & articles</p>
          <h2 id="insights-title" data-reveal="text">Practical ideas for<br /> better digital marketing.</h2>
        </div>
        <p data-reveal="text">Straightforward guides to local search, paid campaigns and copy that answers your customers’ questions.</p>
      </header>
      <InsightCards insights={insights} />
    </section>
  );
}

export function FrequentlyAsked({ items = faqs, service, heading = 'Frequently asked questions', label = 'FAQ', showSupport = true }) {
  return (
    <section className="closing-wrap closing-faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro" data-stagger>
        <p className="closing-label" data-reveal="text">{label}</p>
        <h2 id="faq-title" data-reveal="text">{heading}</h2>
        <p data-reveal="text">What to expect before starting a project with MS Digital Media.</p>
        {showSupport && <aside className="faq-support" data-reveal="up">
          <span aria-hidden="true">↗</span>
          <h3>Have another question?</h3>
          <p>Tell us what you’re working on and we’ll talk through where to start.</p>
          <Link className="closing-button" href={service ? `/contact/?service=${service}#enquiry` : "/contact/#enquiry"}>{company.discoveryCta}</Link>
        </aside>}
      </div>
      <div className="faq-list" data-stagger>
        {items.map(([question, answer]) => (
          <details data-reveal="up" name="msdm-faq" key={question}>
            <summary>{question}<span aria-hidden="true" /></summary>
            <p>{answer}{service === 'seo' && question.startsWith('Does SEO') && <span className="faq-sources"><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Google guidance</a><a href="https://developers.openai.com/api/docs/bots">OpenAI crawler guidance</a></span>}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function DiscoveryBanner({ service, copy, showPhone, showBenefits }) {
  const paidSocial = service === 'social-media-marketing';
  return (
    <section className="discovery-banner" aria-labelledby="discovery-title">
      <div className="closing-wrap">
        <div className="discovery-copy" data-stagger>
          <p className="discovery-label" data-reveal="text">{copy?.label ?? (paidSocial ? 'Let’s plan your next campaign' : service === 'seo' ? 'Improve your search presence' : 'Start with a conversation')}</p>
          <h2 id="discovery-title" data-reveal="text">{copy?.heading ?? (paidSocial ? 'Your next customer could be one campaign away.' : service === 'seo' ? 'Your customers are searching. Can they find you?' : <>Get found.<br /><em>Turn attention</em> into enquiries.</>)}</h2>
          <p data-reveal="text">{copy?.description ?? (paidSocial ? 'Tell us what you want to achieve. We’ll discuss what to advertise, who to reach and how to measure the response.' : service === 'seo' ? 'Let’s review your current search presence and identify where improvements could help more customers find you.' : 'Tell us where you want to grow. We’ll help you choose a starting point across paid ads, SEO, content and your website.')}</p>
          <div className="discovery-actions" data-reveal="up">
            <Link className="closing-button" href={service ? `/contact/?service=${service}#enquiry` : '/contact/'}>{copy?.action || company.discoveryCta} <span aria-hidden="true">↗</span></Link>
            {(showPhone ?? (service === 'seo' || service === 'google-ads' || paidSocial)) && <a className="closing-button alternate" href={company.phoneHref}>{company.phone}</a>}
            <a className="closing-button alternate" href={company.whatsapp} target="_blank" rel="noopener">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        {(showBenefits ?? (!paidSocial && service !== 'google-ads')) && <ul className="discovery-benefits" data-stagger>
          <li data-reveal="up"><strong>Clear priorities</strong><span>Know where to start.</span></li>
          <li data-reveal="up"><strong>Connected campaigns</strong><span>Bring ads, search and content together.</span></li>
          <li data-reveal="up"><strong>Measurable progress</strong><span>Review what leads to enquiries.</span></li>
        </ul>}
      </div>
    </section>
  );
}
