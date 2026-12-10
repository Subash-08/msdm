import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publishedEntries } from '../../../lib/public-content';
import { entryMeta } from '../../../lib/seo';
import { EntrySchema } from '../../../components/seo/structured-data';
import { company } from '../../../content/company';
import { services } from '../../../content/services';
import CaseCard from '../../../components/case-study/case-card';
import { relatedEditorialLinks } from '../../../lib/editorial-links';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = (await publishedEntries('case-study', true)).find(item => item.slug === slug);
  return study ? entryMeta(study) : { robots: { index: false, follow: false } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const caseStudies = await publishedEntries('case-study', true);
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) notFound();
  const service = services.find(({ slug }) => slug === study.service);
  const contactHref = service
    ? '/contact/?service=' + service.slug + '#enquiry'
    : '/contact/#enquiry';
  const editorialLinks = await relatedEditorialLinks(study);
  const linkedPaths = new Set(editorialLinks.map(item => item.href));
  const nextStudy = caseStudies.find(item => item.slug !== study.slug && !item.sample && !item.noindex && !linkedPaths.has(item.href));
  return (
    <article className="case-detail">
      {!study.sample && <EntrySchema entry={study} />}
      <header className="story-container case-intro">
        <Link className="story-back" href="/case-study/">← All case studies</Link>
        <p className="story-kicker">{study.name}{study.sample && " / Sample case study"}</p>
        <h1>{study.title}</h1><p className="story-deck">{study.description}</p>
        <dl className="case-facts"><div><dt>Business</dt><dd>{study.name}</dd></div><div><dt>Scope</dt><dd>{study.scope}</dd></div><div><dt>Objective</dt><dd>{study.goal}</dd></div><div><dt>Project status</dt><dd>{study.sample ? "Fictional demonstration" : "Client project"}</dd></div></dl>
      </header>
      <figure className={'case-cover story-container' + (study.evidenceImage ? ' case-cover-evidence' : '')} data-reveal="image"><img src={study.image} alt={study.alt} width={study.imageWidth || 640} height={study.imageHeight || 480} fetchPriority="high" />{study.sample && <figcaption>Illustrative imagery for a fictional project brief.</figcaption>}</figure>
      <div className="story-container case-narrative">
        <aside className="story-contents"><nav aria-label="Case study contents"><p>Inside this project</p><a href="#challenge">The challenge</a><a href="#approach">Our approach</a><a href="#deliverables">{study.sample ? "The proposed work" : "The work"}</a><a href="#review">{study.sample ? "How we would measure it" : "Results"}</a></nav></aside>
        <div className="case-chapters">
          <section id="challenge" data-stagger><h2 data-reveal="text">The challenge</h2><p data-reveal="text">{study.challenge}</p></section>
          <section id="approach" data-stagger><h2 data-reveal="text">A focused starting point.</h2><p data-reveal="text">{study.approach}</p><ol className="case-steps">{study.steps.map(step => <li key={step} data-reveal="up">{step}</li>)}</ol></section>
          <section className="case-deliverables" id="deliverables" data-stagger><h2 data-reveal="text">{study.resultValue ? 'Campaign figures' : study.sample ? "What the plan includes" : "What we delivered"}</h2><ul>{study.deliverables.map(item => <li key={item} data-reveal="up"><span aria-hidden="true">✓</span>{item}</li>)}</ul>{study.resultValue && <p className="hp-case-goal"><span>{study.resultLabel}</span><strong>{study.resultValue}</strong></p>}</section>
          <section id="review" data-stagger>
            <h2 data-reveal="text">{study.sample ? 'How we would measure it' : 'Results'}</h2>
            <p data-reveal="text">{study.review}</p>
            {study.sample && <p className="sample-note">Illustrative project and measurement plan.</p>}
            {service && !study.sample && <p>See what’s included in <Link className="story-context-link" href={`/services/${service.slug}/`}>{service.title}</Link>.</p>}
            <Link className="story-action" href={contactHref}>{company.discoveryCta}<span aria-hidden="true">↗</span></Link>
          </section>
          {study.evidenceImage && <section className="case-source" aria-labelledby="campaign-evidence-title">
            <h2 id="campaign-evidence-title">Project evidence</h2>
            <p>{study.evidenceNote}</p>
            <figure className="case-source-image">
              <img src={study.evidenceImage} alt={study.evidenceAlt || 'Supporting evidence for ' + study.name} width={study.evidenceImageWidth || undefined} height={study.evidenceImageHeight || undefined} loading="lazy" decoding="async" />
              <figcaption><a href={study.evidenceOriginalImage || study.evidenceImage} target="_blank" rel="noopener noreferrer">Open evidence image ↗</a></figcaption>
            </figure>
            {study.evidenceDisplayImage && <figure className="case-source-image">
              <img src={study.evidenceDisplayImage} alt={study.evidenceDisplayAlt || 'Readable summary of the reported project figures'} loading="lazy" decoding="async" />
              {study.evidenceDisplayImage && <figcaption>Readable recreation of the supplied campaign figures.</figcaption>}
            </figure>}
          </section>}
          {editorialLinks.length > 0 && <aside aria-label="Related resources"><h2>Related resources</h2><ul>{editorialLinks.map(link => <li key={link.href}><a className="story-context-link" href={link.href}>{link.title}</a></li>)}</ul></aside>}
        </div>
      </div>
      {nextStudy && <section className="story-container case-next" aria-labelledby="next-study"><p id="next-study">Explore another case study</p><CaseCard study={nextStudy} /></section>}
    </article>
  );
}
