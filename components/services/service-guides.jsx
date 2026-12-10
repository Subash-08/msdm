import Link from 'next/link';
import { company } from '../../content/company';
import { services } from '../../content/services';
import { serviceGuides } from '../../content/service-guides';
import '../../styles/service-guides.css';

export function ServiceUseCases({ slug }) {
  const guide = serviceGuides[slug];
  return <section className="service-guide-use" aria-labelledby="service-guide-title">
    <div className="service-guide-inner">
      <header className="service-guide-heading" data-stagger>
        <p className="service-guide-label" data-reveal="text">When this service fits</p>
        <h2 id="service-guide-title" data-reveal="text">{guide.heading}</h2>
        <p className="service-guide-intro" data-reveal="text">{guide.intro}</p>
      </header>
      <div className="service-guide-cases" data-stagger>{guide.situations.map(([title, description]) =>
        <article key={title} data-reveal="up"><h3>{title}</h3><p>{description}</p></article>
      )}</div>
    </div>
  </section>;
}

export function ServicePreparation({ slug }) {
  const guide = serviceGuides[slug];
  return <>
    <section className="service-guide-prepare" aria-labelledby="service-prepare-title">
      <div className="service-guide-inner">
        <div className="service-prepare-layout">
          <div data-stagger>
            <p className="service-guide-label" data-reveal="text">A clear starting point</p>
            <h2 id="service-prepare-title" data-reveal="text">What to bring to your discovery call</h2>
            <p data-reveal="text">Share what you already have. We can use the conversation to agree on the information and access needed for your brief.</p>
            <Link className="service-guide-action" href={'/contact/?service=' + slug} data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="service-prepare-list" data-stagger>{guide.prepare.map(item => <li key={item} data-reveal="up"><span aria-hidden="true">✓</span>{item}</li>)}</ul>
        </div>
        <aside className="service-guide-expectation" data-stagger>
          <h3 data-reveal="text">Agreeing scope and expectations</h3>
          <p data-reveal="text">{guide.expectation}</p>
        </aside>
      </div>
    </section>
    <section className="service-guide-choice" aria-labelledby="service-choice-title">
      <div className="service-guide-inner">
        <header className="service-choice-heading" data-stagger>
          <h2 id="service-choice-title" data-reveal="text">How this fits with your other priorities</h2>
          <p data-reveal="text">Compare the work involved before choosing your next step.</p>
        </header>
        <div className="service-choice-grid" data-stagger>{guide.compare.map(([relatedSlug, title, description]) => {
          const service = services.find(item => item.slug === relatedSlug);
          return <Link href={'/services/' + relatedSlug + '/'} key={relatedSlug} data-reveal="up">
            <span className="service-choice-name">{service.title}<span aria-hidden="true">↗</span></span>
            <h3>{title}</h3><p>{description}</p>
          </Link>;
        })}</div>
        <div className="service-guide-contact">
          <Link href="/about/">{company.name}<span>{company.location} · {company.reach}</span></Link>
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </>;
}
