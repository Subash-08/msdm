import { notFound } from 'next/navigation';
import { publishedEntries } from '../../../lib/public-content';
import { entryMeta } from '../../../lib/seo';
import { EntrySchema } from '../../../components/seo/structured-data';
import { company } from '../../../content/company';
import { services } from '../../../content/services';
import CaseCard from '../../../components/case-study/case-card';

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
  const contactHref = services.some(({ slug }) => slug === study.service)
    ? '/contact/?service=' + study.service
    : '/contact/';
  const nextStudy = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <article className="case-detail">
      {!study.sample && <EntrySchema entry={study} />}
      <header className="story-container case-intro">
        <a className="story-back" href="/case-study/">← All case studies</a>
        <p className="story-kicker">{study.name}{study.sample && " / Sample case study"}</p>
        <h1>{study.title}</h1><p className="story-deck">{study.description}</p>
        <dl className="case-facts"><div><dt>Business</dt><dd>{study.name}</dd></div><div><dt>Scope</dt><dd>{study.scope}</dd></div><div><dt>Objective</dt><dd>{study.goal}</dd></div><div><dt>Project status</dt><dd>{study.sample ? "Fictional demonstration" : "Client project"}</dd></div></dl>
      </header>
      <figure className={'case-cover story-container' + (study.evidenceImage ? ' case-cover-evidence' : '')} data-reveal="image"><img src={study.image} alt={study.alt} width={study.imageWidth || 640} height={study.imageHeight || 480} fetchPriority="high" />{study.sample && <figcaption>Illustrative imagery for a fictional project brief.</figcaption>}{study.evidenceImage && <figcaption>Catering imagery with the original Meta Ads Manager campaign row. The screenshot is also available separately below.</figcaption>}</figure>
      <div className="story-container case-narrative">
        <aside className="story-contents"><nav aria-label="Case study contents"><p>Inside this project</p><a href="#challenge">The challenge</a><a href="#approach">Our approach</a><a href="#deliverables">{study.sample ? "The proposed work" : "The work"}</a><a href="#review">{study.sample ? "How we would measure it" : "Results"}</a></nav></aside>
        <div className="case-chapters">
          <section id="challenge" data-stagger><h2 data-reveal="text">The challenge</h2><p data-reveal="text">{study.challenge}</p></section>
          <section id="approach" data-stagger><h2 data-reveal="text">A focused starting point.</h2><p data-reveal="text">{study.approach}</p><ol className="case-steps">{study.steps.map(step => <li key={step} data-reveal="up">{step}</li>)}</ol></section>
          <section className="case-deliverables" id="deliverables" data-stagger><h2 data-reveal="text">{study.resultValue ? 'Campaign figures' : study.sample ? "What the plan includes" : "What we delivered"}</h2><ul>{study.deliverables.map(item => <li key={item} data-reveal="up"><span aria-hidden="true">✓</span>{item}</li>)}</ul>{study.resultValue && <p className="hp-case-goal"><span>{study.resultLabel}</span><strong>{study.resultValue}</strong></p>}</section>
          <section id="review" data-stagger><h2 data-reveal="text">{study.sample ? "How we would measure it" : "Results"}</h2><p data-reveal="text">{study.review}</p>{study.sample && <p className="sample-note">Illustrative project and measurement plan.</p>}<a className="story-action" href={contactHref}>{company.discoveryCta}<span aria-hidden="true">↗</span></a></section>
          {study.evidenceImage && <section className="case-source" aria-labelledby="campaign-evidence-title">
            <h2 id="campaign-evidence-title">Campaign evidence</h2>
            <p>{study.evidenceNote}</p>
            <figure className="case-source-image">
              <img src={study.evidenceImage} alt="Original Meta Ads Manager screenshot: Brahmin Catering campaign TNKLKA and its column headings" width="997" height="89" loading="lazy" decoding="async" />
              <figcaption>Original screenshot, enlarged and lightly sharpened. <a href={study.evidenceOriginalImage || study.evidenceImage} target="_blank" rel="noopener noreferrer">Open original screenshot ↗</a></figcaption>
            </figure>
            {study.evidenceDisplayImage && <figure className="case-source-image">
              <img src={study.evidenceDisplayImage || study.evidenceImage} alt="Brahmin Catering campaign TNKLKA: 89 messaging conversations, ₹49.00 average cost per conversation, ₹4,361.26 amount spent and 48,296 impressions" width={study.evidenceDisplayImage ? 1536 : 997} height={study.evidenceDisplayImage ? 1024 : 89} loading="lazy" decoding="async" />
              {study.evidenceDisplayImage && <figcaption>Readable recreation of the supplied campaign figures.</figcaption>}
            </figure>}
            <a href={study.evidenceOriginalImage || study.evidenceImage} target="_blank" rel="noopener noreferrer">View original Meta Ads Manager row ↗</a>
          </section>}
        </div>
      </div>
      {nextStudy.slug !== study.slug && <section className="story-container case-next" aria-labelledby="next-study"><p id="next-study">Explore the next case study</p><CaseCard study={nextStudy} /></section>}
    </article>
  );
}
