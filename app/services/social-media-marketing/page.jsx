import Link from 'next/link';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { publishedEntries } from '../../../lib/public-content';
import { cateringCaseStudy } from '../../../content/catering-case-study';
import '../../../styles/paid-social.css';

export const metadata = pageMeta({
  path: '/services/social-media-marketing/',
  title: 'Social Media Marketing Company in Chennai',
  description: 'Plan Facebook and Instagram advertising with MS Digital Media in Chennai. Explore campaign strategy, creative testing and how we measure customer responses.',
  image: '/studio-photo.webp',
  alt: 'A laptop and printed materials on a worktable',
});

const capabilities = [
  ['Campaign strategy', 'Agree on the audience, offer, budget and the action you want people to take.'],
  ['Facebook and Instagram ads', 'Use Meta Ads management to reach new audiences and reconnect with people who have shown interest, where appropriate.'],
  ['Creative and communication', 'Develop and test messages and visuals. Match each ad to a message, lead form or landing page.'],
  ['Performance and optimisation', 'Review results with your sales team to decide which messages, audiences or enquiry steps to improve.'],
];

const questions = [
  ['How do I choose a social media marketing agency in Chennai?', 'Ask how the team learns about your customers, plans creative and reports on outcomes. Look for real campaign evidence and agree on what useful results look like before you spend.'],
  ['What is included in your Instagram marketing services?', 'Our paid campaigns can include audience planning, ad copy and creative, setup, testing and reporting. We agree on the formats, tracking and enquiry destination before launch.'],
  ['How much does social media marketing cost in Chennai?', 'The cost depends on the campaign scope, creative and budget. The management fee and the ad spend paid to Meta are discussed separately.'],
  ['How does AI support social media advertising?', 'AI can help compare creative ideas and highlight patterns in campaign data. A person reviews the output, checks it against the brief and decides what changes to make.'],
  ['What is the difference between social media marketing and social media management?', 'This service focuses on paid Facebook and Instagram campaigns. Social media management covers regular content planning, approvals and publishing.'],
  ['Can Facebook and Instagram advertising work for my business?', 'The fit depends on your offer, audience and ability to follow up. A discovery call can help you choose an objective, such as awareness, enquiries or bookings.'],
  ['How soon can I expect results from social media advertising?', 'Timing depends on the objective, budget, creative and follow-up. We agree on an initial review point and use the data to decide what to adjust.'],
];

function Campaigns({ studies }) {
  return (
    <section className="service-project paid-social-work" id="client-campaigns" aria-labelledby="client-campaigns-title">
      <div className="story-container">
        <p className="service-section-label">Our work in action</p>
        <h2 id="client-campaigns-title">Real campaigns. Measurable performance.</h2>
        {studies.map(study => {
          const isCatering = study.slug === cateringCaseStudy.slug
            && (study.evidenceOriginalImage || study.evidenceImage) === cateringCaseStudy.evidenceOriginalImage;
          const figures = isCatering
            ? [['89', 'Messaging conversations'], ['₹49.00', 'Average cost per conversation'], ['48,296', 'Impressions']]
            : [[study.resultValue, study.resultLabel]];
          return (
            <article className="service-project-layout paid-social-case" key={study.slug}>
              <div>
                <Link className="service-project-image service-project-evidence" data-reveal="image" href={study.href} aria-label={'View case study: ' + study.title}>
                  <img src={study.image} alt={study.alt || ''} width={study.imageWidth || 640} height={study.imageHeight || 480} loading="lazy" />
                </Link>
                <a className="story-context-link" href={study.evidenceOriginalImage || study.evidenceImage}>View the original evidence</a>
              </div>
              <div data-stagger>
                <p className="service-section-label" data-reveal="text">{study.category}</p>
                <h3 data-reveal="text">{study.title}</h3>
                <p data-reveal="text">{study.description}</p>
                <dl className="paid-social-figures">
                  {figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
                {study.evidenceNote && <p className="paid-social-source">{study.evidenceNote}</p>}
                <Link className="service-method-link" href={study.href}>View case study <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          );
        })}
        <div className="paid-social-measurement">
          <h3>What we measure</h3>
          <ul>
            <li>Reach and engagement</li>
            <li>Customer responses</li>
            <li>Cost per result</li>
            <li>Conversions and return on ad spend, where measurable</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export const dynamic = 'force-dynamic';
export default async function Page() {
  const studies = (await publishedEntries('case-study'))
    .filter(study => study.service === 'social-media-marketing' && !study.sample && !study.noindex && study.evidenceImage && study.resultLabel && study.resultValue)
    .sort((a, b) => Number(b.slug === cateringCaseStudy.slug) - Number(a.slug === cateringCaseStudy.slug))
    .slice(0, 3);

  return (
    <>
      <ServiceHero slug="social-media-marketing" actionHref={studies.length ? '#client-campaigns' : '#service-details'} actionLabel={studies.length ? undefined : 'Explore our services'} />
      <section className="wrap mp-body paid-social-services" id="service-details" aria-labelledby="service-scope">
        <p className="service-section-label">What we do</p>
        <h2 id="service-scope" className="mp-section-title">Built around your business. Focused on your goals.</h2>
        <p>As a social media marketing agency in Chennai, we bring audience research, creative and paid advertising together around your business goals.</p>
        <div className="mp-grid" data-stagger>
          {capabilities.map(([title, copy]) => <article className="mp-card" key={title} data-reveal="up"><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="paid-social-measurement">
          <h3>Campaign objectives</h3>
          <ul><li>Brand awareness</li><li>Lead generation</li><li>Customer acquisition</li><li>Sales and bookings</li></ul>
        </div>
      </section>
      {studies.length > 0 && <Campaigns studies={studies} />}
      <ServiceSections slug="social-media-marketing" approachOnly />
      <section className="connected-services" aria-labelledby="paid-social-related">
        <div className="connected-services-inner">
          <p className="service-section-label">Connected digital marketing</p>
          <h2 id="paid-social-related">Build a stronger digital presence.</h2>
          <div>
            <Link href="/services/social-media-management/">Social Media Management <span aria-hidden="true">↗</span></Link>
            <Link href="/services/web-development/">Web Development <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <FrequentlyAsked items={questions} service="social-media-marketing" heading="Your questions, answered." />
      <DiscoveryBanner service="social-media-marketing" />
    </>
  );
}
