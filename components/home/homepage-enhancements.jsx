import Link from 'next/link';
import { company } from '../../content/company';
import { services } from '../../content/services';
import { clientLogos, businessResults, testimonials, sampleTestimonials, team, certifications } from '../../content/homepage-proof';
import { publishedEntries } from '../../lib/public-content';

const principles = [
  ['Start with the enquiry you want', 'We agree on the customer, offer and next action before deciding where to spend or what to build.'],
  ['Bring research and creative together', 'Search terms, audience research and customer questions help us shape the message and the destination page.'],
  ['Review what reaches your team', 'We look at campaign data alongside your feedback on enquiries, then agree on what to test next.'],
];

function SectionHeading({ id, label, children }) {
  return <header className="hp-heading" data-stagger>
    <p data-reveal="text">{label}</p><h2 id={id} data-reveal="text">{children}</h2>
  </header>;
}

const logos = clientLogos.filter(item => item.published && item.name && (item.textOnly || (item.image && item.width > 0 && item.height > 0)));

export function ClientLogos() {
  if (!logos.length) return null;
  return <section className="hp-clients" aria-labelledby="hp-clients">
    <header className="hp-client-heading" data-stagger>
      <h2 id="hp-clients" data-reveal="text">Trusted by growing businesses</h2>
      <p data-reveal="text">We work with businesses across industries.</p>
    </header>
    <div className={logos.length >= 8 ? 'hp-logo-display hp-logo-motion' : 'hp-logo-display'}>
      <div className="hp-logo-viewport">
        <div className="hp-logo-track">
          {[false, ...(logos.length >= 8 ? [true] : [])].map(duplicate =>
            <ul className="hp-logos" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {logos.map(logo => <li key={logo.name} data-logo-fit={logo.fit}>
                {logo.textOnly
                  ? <span className="hp-client-wordmark">{logo.name}</span>
                  : <img src={logo.image} alt={duplicate ? '' : logo.name} width={logo.width} height={logo.height} loading="lazy" />}
              </li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  </section>;
}

const companyFacts = [
  { value: company.founded, label: 'Year founded', icon: 'M4 7h16v13H4zM4 11h16M8 4v5m8-5v5m-7 7 2 2 4-4' },
  { value: logos.length, label: 'Client brands featured', icon: 'M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6m3 15v-2a4 4 0 0 0-4-4M4 21v-2a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v2' },
  { value: services.length, label: 'Digital marketing services', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { value: 'India', label: 'Serving businesses across India', icon: 'M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z' },
];

export function CompanyFacts() {
  return <section className="hp-facts" aria-label="MS Digital Media at a glance">
    <dl className="hp-fact-grid" data-stagger>
      {companyFacts.map(({ value, label, icon }) => <div className="hp-fact" key={label} data-reveal="up">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path d={icon} />
        </svg>
        <dt>{label}</dt><dd>{value}</dd>
      </div>)}
    </dl>
  </section>;
}

export function HomepageAbout() {
  const people = team.filter(person => person.published && person.name && person.role && person.bio && person.photo && person.width > 0 && person.height > 0);
  const credentials = certifications.filter(item => item.published && item.name && item.issuer && item.url);
  return <section className="hp-about hp-band" aria-labelledby="home-about-title">
    <div className="hp-width hp-about-layout">
      <div className="hp-about-copy" data-stagger>
        <p className="hp-label" data-reveal="text">Who we are</p>
        <h2 id="home-about-title" data-reveal="text">Meet {company.name}</h2>
        <p data-reveal="text">{company.name} is a digital marketing agency in Chennai. We help businesses reach new customers through Google Ads, Meta Ads and SEO.</p>
        <p data-reveal="text">Our founder, Malathy M Suresh, brings over 20 years of professional experience across customer service, human resources and entrepreneurship.</p>
        <Link className="home-about-link" href="/about/" data-reveal="up">Our story <span aria-hidden="true">→</span></Link>
      </div>
      <div className="hp-about-visual" data-stagger>
        <div className="hp-about-photo" data-reveal="image">
          <img src="/msdm-founder-home.webp" alt="Malathy M Suresh, founder of MS Digital Media" width="716" height="1600" loading="lazy" decoding="async" />
        </div>
      </div>
      {!!people.length && <div className="hp-team">{people.map(person => <article key={person.name}>
        <img src={person.photo} alt="" width={person.width} height={person.height} loading="lazy" />
        <h3>{person.name}</h3><p>{person.role}</p><p>{person.bio}</p>
      </article>)}</div>}
      {!!credentials.length && <ul className="hp-credentials">{credentials.map(item => <li key={item.url}><a href={item.url}>{item.name}</a> · {item.issuer}</li>)}</ul>}
    </div>
  </section>;
}

export function VerifiedResults() {
  const results = businessResults.filter(item => item.published && item.title && Number.isFinite(item.value) && item.description && item.project && item.period && item.evidenceUrl);
  if (!results.length) return null;
  const format = new Intl.NumberFormat('en-IN');
  return <section className="hp-band hp-width" aria-labelledby="hp-results">
    <SectionHeading id="hp-results" label="Campaign results">What changed for clients</SectionHeading>
    <div className="hp-proof-grid" data-stagger>{results.map(item => <article key={item.evidenceUrl + item.title} data-reveal="up">
      <h3>{item.title}</h3><strong>{format.format(item.value)}{item.unit}</strong><p>{item.description}</p>
      <p>{item.project} · {item.period}</p><a href={item.evidenceUrl}>View supporting evidence</a>
    </article>)}</div>
  </section>;
}

export async function FeaturedWork() {
  const entries = await publishedEntries('case-study');
  const ready = entries.filter(entry => entry.image && entry.title && entry.description);
  const actual = ready.filter(entry => entry.sample === false);
  const featured = [...actual.filter(entry => entry.slug === 'consultancy-website'), ...actual.filter(entry => entry.slug !== 'consultancy-website'), ...ready.filter(entry => entry.sample === true)].slice(0, 1);
  if (!featured.length) return null;
  return <section className="hp-work hp-band" aria-labelledby="hp-work-title">
    <div className="hp-width">
      <SectionHeading id="hp-work-title" label={actual.length ? 'Case studies' : 'Illustrative case studies'}>
        {actual.length ? 'A closer look at the work.' : 'From a business challenge to a clear plan.'}
      </SectionHeading>
      <div className="hp-case-features">
        {featured.map(study => <article className="hp-case-feature" key={study.slug}>
          <Link className={'hp-case-image' + (study.evidenceImage ? ' hp-case-image-evidence' : '')} href={study.href} aria-label={'Read case study: ' + study.title} data-reveal="image">
            <img src={study.image} alt={study.alt || ''} width={study.imageWidth || 640} height={study.imageHeight || 480} loading="lazy" decoding="async" />
            <span>{study.sample ? 'Sample project' : study.category}</span>
          </Link>
          <div className="hp-case-details">
            <div className="hp-case-intro" data-stagger>
              <p className="hp-case-client" data-reveal="text">{study.name}</p>
              <h3 data-reveal="text"><Link href={study.href}>{study.title}</Link></h3>
              <p data-reveal="text">{study.description}</p>
              {study.scope && <p className="hp-case-scope" data-reveal="text"><strong>Scope</strong>{study.scope}</p>}
              <Link className="hp-case-link" href={study.href} data-reveal="up">Read case study <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hp-case-evidence" data-stagger>
              <h4 data-reveal="text">{study.resultValue ? 'What we measured' : study.sample ? 'What we would measure' : 'Results & review'}</h4>
              <p data-reveal="text">{study.review || study.approach}</p>
              {(study.resultValue || study.goal) && <div className="hp-case-goal" data-reveal="up"><span>{study.resultLabel || 'Project goal'}</span><strong>{study.resultValue || study.goal}</strong></div>}
              {!!study.deliverables?.length && <div className="hp-case-deliverables" data-reveal="up">
                <h4>{study.resultValue ? 'Campaign figures' : study.sample ? 'Planned deliverables' : 'Project deliverables'}</h4>
                <ul>{study.deliverables.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
              </div>}
            </div>
          </div>
        </article>)}
      </div>
      <div className="hp-case-more"><Link className="pill primary" href="/case-study/">View more case studies <span aria-hidden="true">↗</span></Link></div>
    </div>
  </section>;
}

export function WhyMsdm() {
  return <section className="hp-why hp-band" aria-labelledby="hp-why-title">
    <div className="hp-width hp-why-layout">
      <SectionHeading id="hp-why-title" label="Why work with MSDM?">Know what we’re working on and why.</SectionHeading>
      <div className="hp-principles" data-stagger>{principles.map(([title, description], index) => <details key={title} name="hp-principles" open={index === 0} data-reveal="up">
        <summary>{title}<span aria-hidden="true" /></summary><p>{description}</p>
      </details>)}</div>
    </div>
  </section>;
}

export function ClientTestimonials() {
  const approved = testimonials.filter(item => item.published && item.name && item.company && item.quote);
  const samples = !approved.length;
  const reviews = samples ? sampleTestimonials : approved;
  return <section className="hp-reviews hp-band hp-width" aria-labelledby="hp-testimonials">
    <SectionHeading id="hp-testimonials" label={samples ? "Sample testimonials" : "Client feedback"}>{samples ? "A preview of client feedback" : "What clients say"}</SectionHeading>
    {samples && <p className="hp-testimonial-note">Sample quotes and stock portraits for this design preview. The people pictured represent fictional clients.</p>}
    <div className="hp-review-grid" data-stagger>{reviews.map(item => <figure className="hp-review" key={item.name + item.company} data-reveal="up">
      <span className="hp-review-quote" aria-hidden="true">“</span><blockquote>{item.quote}</blockquote>
      <figcaption>
        {item.photo && <img className="hp-review-portrait" src={item.photo} alt="" width="72" height="72" loading="lazy" />}
        <strong>{item.name}</strong><span>{[item.role, item.company].filter(Boolean).join(' · ')}</span>
        {item.logo && <img className="hp-review-logo" src={item.logo} alt="" width="90" height="48" loading="lazy" />}
      </figcaption>
      {item.sourceUrl && <a href={item.sourceUrl}>Read the original review</a>}
      {item.videoUrl && <a href={item.videoUrl}>Watch the testimonial</a>}
    </figure>)}</div>
  </section>;
}

export function HomepageDiscovery() {
  return <section className="hp-discovery hp-band" aria-labelledby="discovery-title">
    <div className="hp-width hp-discovery-layout">
      <SectionHeading id="discovery-title" label="Start with a conversation">What would you like your marketing to do next?</SectionHeading>
      <div className="hp-discovery-copy" data-stagger>
        <p data-reveal="text">Bring a goal, a campaign you’re already running or a question about where to start. We’ll talk through your audience, offer and next steps.</p>
        <div className="hp-discovery-actions" data-reveal="up">
          <Link className="story-action" href="/contact/">{company.discoveryCta} <span aria-hidden="true">↗</span></Link>
          <a className="hp-whatsapp" href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
        <p className="hp-contact-options" data-reveal="text"><a href={company.phoneHref}>{company.phone}</a><a href={'mailto:' + company.email}>{company.email}</a></p>
      </div>
    </div>
  </section>;
}
