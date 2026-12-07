import { ServiceUseCases, ServicePreparation } from '../../../components/services/service-guides';
import ServiceReview from '../../../components/services/service-review';
import { ServiceScope, ConnectedServices } from '../../../components/services/service-map';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  path: '/services/google-ads/', title: 'Google Ads Management in Chennai',
  description: 'Reach people searching for your services with Google Search Ads. Review search terms, campaign costs and the enquiries your team can serve.',
  image: '/services/seo.webp',
});

const questions = [
  ['Can you take over an existing Google Ads account?', 'We can review your current account and discuss taking over management. Keep ownership and grant access through Google Ads permissions.'],
  ['Is ad spend included in the management fee?', 'We discuss the management scope and the budget paid to Google separately before work starts.'],
  ['Do I need a new landing page?', 'We review the existing page against what the ad promises and what customers need to do next. A new page may be useful if the current page serves a different purpose.'],
];

export default function Page() {
  return <>
    <ServiceHero slug="google-ads" />
    <section className="wrap mp-body" id="service-details" aria-labelledby="search-ads-scope">
      <h2 id="search-ads-scope" className="mp-section-title">What Google Ads management covers</h2>
      <div className="mp-grid" data-stagger>
        <article className="mp-card" data-reveal="up"><h3>Choose which searches to pay for</h3><p>Start with your services, service area and budget. Group searches by intent and identify terms unlikely to lead to relevant work.</p></article>
        <article className="mp-card" data-reveal="up"><h3>Connect each ad to the right page</h3><p>Match the ad to a page that explains the offer and gives visitors a clear way to enquire.</p></article>
        <article className="mp-card" data-reveal="up"><h3>Review enquiries alongside costs</h3><p>Review search terms and recorded actions, then use sales feedback to decide what to adjust.</p></article>
      </div>
    </section>
    <section className="service-project google-ads-example"><div className="story-container service-project-layout">
      <div className="service-project-copy" data-stagger><p className="service-section-label" data-reveal="text">Illustrative example</p><h2 data-reveal="text">Find businesses looking for office catering.</h2><p data-reveal="text">A Chennai caterer could focus on office lunch searches, send visitors to a page about that service and ask for date, location and headcount. Job-related queries could be reviewed for exclusion.</p></div>
      <img src="/insight-1.webp" alt="" width="640" height="480" loading="lazy" />
    </div></section>
    <ServiceUseCases slug="google-ads" />
    <ServiceScope slug="google-ads" />
    <ServiceReview slug="google-ads" />
    <ServicePreparation slug="google-ads" />
    <ConnectedServices slug="google-ads" />
    <FrequentlyAsked items={questions} service="google-ads" />
    <DiscoveryBanner service="google-ads" />
  </>;
}
