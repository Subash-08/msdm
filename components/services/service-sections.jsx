import { ServiceUseCases, ServicePreparation } from './service-guides';
import ServiceReview from './service-review';
import { ServiceScope } from './service-map';
import { services } from '../../content/services';
import { servicePlans } from '../../content/service-plans';
import { publishedEntries } from '../../lib/public-content';

export default async function ServiceSections({ slug }) {
  const service = services.find(item => item.slug === slug);
  const plan = servicePlans[slug];
  const study = plan.case && (await publishedEntries('case-study')).find(item => item.slug === plan.case);

  return (
    <>
      <ServiceUseCases slug={slug} />
      <section className="service-focus" aria-labelledby="service-focus-title">
        <div className="story-container service-focus-layout">
          <div className="service-focus-copy" data-stagger>
            <p className="service-section-label" data-reveal="text">The thinking behind the work</p>
            <h2 id="service-focus-title" data-reveal="text">{plan.heading}</h2>
            <p data-reveal="text">{plan.intro}</p>
            <dl className="service-focus-list">
              {plan.focus.map(([title, description]) => (
                <div key={title} data-reveal="up"><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
          <figure className="service-focus-image" data-reveal="image">
            {slug === 'seo'
              ? <img src="/about-story-workspace.webp" alt="Illustrative workspace with a search performance dashboard and campaign reports" width="1000" height="848" loading="lazy" />
              : <img src={`/services/${slug}.webp`} alt="" width="1536" height="1024" loading="lazy" />}
            <figcaption>{service.title}<span>Research. Create. Review.</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="story-container service-method" aria-labelledby="service-method-title">
        <div className="service-method-intro" data-stagger>
          <p className="service-section-label" data-reveal="text">How we work together</p>
          <h2 id="service-method-title" data-reveal="text">{plan.processHeading || <>A clear process.<br />Room for your input.</>}</h2>
          <p data-reveal="text">{plan.checkpoint}</p>
          <a className="service-method-link" href={`/contact/?service=${slug}#enquiry`}>{plan.processAction || 'Discuss your brief'} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="service-method-steps" data-stagger>
          {plan.process.map(([title, description], index) => (
            <details name={`${slug}-method`} open={index === 0} key={title} data-reveal="up">
              <summary><span className="service-step-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><span className="service-step-toggle" aria-hidden="true" /></summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </section>

      {slug !== 'seo' && <>
        <ServiceScope slug={slug} />
        <ServiceReview slug={slug} />
        <ServicePreparation slug={slug} />
      </>}

      {study && <section className="service-project" aria-labelledby="service-project-title">
        <div className="story-container service-project-layout">
          <a className="service-project-image" href={`/case-study/${study.slug}/`} data-reveal="image" aria-label={`Read case study: ${study.name}`}>
            <img src={study.image} alt={study.alt} width="640" height="480" loading="lazy" />
            {study.sample && <span className="sample-label">Sample case study</span>}
            <span className="case-open" aria-hidden="true">↗</span>
          </a>
          <div className="service-project-copy" data-stagger>
            <p className="service-section-label" data-reveal="text">{study.sample ? "A related sample brief" : "A related project"}</p>
            <h2 id="service-project-title" data-reveal="text">{study.title}</h2>
            <p data-reveal="text">{study.description}</p>
            <a className="service-method-link" href={`/case-study/${study.slug}/`}>{study.sample ? "Explore the sample plan" : "Read the case study"} <span aria-hidden="true">↗</span></a>
            {study.sample && <p className="sample-note">A fictional project showing a proposed approach and measurement plan.</p>}
          </div>
        </div>
      </section>}
    </>
  );
}
