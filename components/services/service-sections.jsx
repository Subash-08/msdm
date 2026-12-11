import Link from 'next/link';
import { ServiceUseCases, ServicePreparation } from './service-guides';
import ServiceReview from './service-review';
import { ServiceScope } from './service-map';
import { servicePlans } from '../../content/service-plans';
import { publishedEntries } from '../../lib/public-content';

const serviceGuides = {
  'social-media-marketing': {
    slug: 'before-running-social-ads',
    label: 'preparing to run social ads',
  },
};

export default async function ServiceSections({ slug, approachOnly = false, approachImage, approachVisual, approachCaption, approachNote, betweenApproachAndProcess, processNote }) {
  const plan = servicePlans[slug];
  const guide = serviceGuides[slug];
  const [studies, articles] = await Promise.all([
    slug === 'seo' || approachOnly ? [] : publishedEntries('case-study'),
    guide ? publishedEntries('blog') : [],
  ]);
  const study = studies.find(item => item.service === slug && !item.sample && !item.noindex);
  const article = guide && articles.find(item => item.slug === guide.slug && !item.noindex && !item.sample);

  return (
    <>
      {!approachOnly && <ServiceUseCases slug={slug} />}
      <section className="service-focus" aria-labelledby="service-focus-title">
        <div className="story-container service-focus-layout">
          <div className="service-focus-copy" data-stagger>
            <p className="service-section-label" data-reveal="text">{plan.approachLabel || 'The thinking behind the work'}</p>
            <h2 id="service-focus-title" data-reveal="text">{plan.heading}</h2>
            <p data-reveal="text">{plan.intro}</p>
            {plan.focus?.length > 0 && <dl className="service-focus-list">
              {plan.focus.map(([title, description]) => (
                <div key={title} data-reveal="up"><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>}
            {approachNote}
          </div>
          {approachVisual ?? <figure className="service-focus-image" data-reveal="image">
            {approachImage
              ? <img {...approachImage} loading="lazy" decoding="async" />
              : slug === 'seo'
              ? <img src="/about-story-workspace.webp" alt="Illustrative workspace with a search performance dashboard and campaign reports" width="1000" height="848" loading="lazy" />
              : approachOnly
                ? <img src="/services/social-campaign-team.webp" alt="People reviewing printed charts together around a laptop" width="1280" height="853" loading="lazy" decoding="async" />
                : <img src={`/services/${slug}.webp`} alt="" width="1536" height="1024" loading="lazy" />}
            {approachCaption && <figcaption>{approachCaption}</figcaption>}
          </figure>}
        </div>
      </section>

      {betweenApproachAndProcess}

      {plan.process && <section className="story-container service-method" aria-labelledby="service-method-title">
        <div className="service-method-intro" data-stagger>
          <p className="service-section-label" data-reveal="text">How we work together</p>
          <h2 id="service-method-title" data-reveal="text">{plan.processHeading || <>A clear process.<br />Room for your input.</>}</h2>
          <p data-reveal="text">{plan.checkpoint}</p>
          {article && <p>Read our guide on <Link className="story-context-link" href={article.href}>{guide.label}</Link>.</p>}
          {processNote}
          <Link className="service-method-link" href={`/contact/?service=${slug}#enquiry`}>{plan.processAction || 'Discuss your brief'} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-method-steps" data-stagger>
          {plan.process.map(([title, description], index) => (
            <details name={`${slug}-method`} open={index === 0} key={title} data-reveal="up">
              <summary><span className="service-step-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><span className="service-step-toggle" aria-hidden="true" /></summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </section>}

      {slug !== 'seo' && !approachOnly && <>
        <ServiceScope slug={slug} />
        <ServiceReview slug={slug} />
        <ServicePreparation slug={slug} />
      </>}

      {study && <section className="service-project" aria-labelledby="service-project-title">
        <div className="story-container service-project-layout">
          <Link className={`service-project-image${study.evidenceImage ? ' service-project-evidence' : ''}`} href={study.href} data-reveal="image" aria-label={`Read case study: ${study.name}`}>
            <img src={study.image} alt={study.alt} width={study.imageWidth || 640} height={study.imageHeight || 480} loading="lazy" decoding="async" />
            <span className="case-open" aria-hidden="true">↗</span>
          </Link>
          <div className="service-project-copy" data-stagger>
            <p className="service-section-label" data-reveal="text">A related project</p>
            <h2 id="service-project-title" data-reveal="text">{study.title}</h2>
            <p data-reveal="text">{study.description}</p>
            <Link className="service-method-link" href={study.href}>Read the case study <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>}
    </>
  );
}
