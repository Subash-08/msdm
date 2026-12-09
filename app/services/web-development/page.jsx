import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({
  path: '/services/web-development/',
  title: 'Website Design & Development in Chennai',
  description: 'Build or redesign a business website with MS Digital Media. Plan your pages, review the mobile design and test forms, calls and WhatsApp links before launch.',
  image: '/services/web-development.webp',
  alt: 'Responsive website design and development by MS Digital Media',
});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="web-development" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">Plan, review and launch your business website</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Plan around the questions buyers ask</h3><p>We start with the services you want to grow and what buyers need to know before they contact you. That helps us decide which pages you need, what belongs on each one and where an enquiry should go.</p></article>
          <article className="mp-card reveal"><h3>Design and build for mobile</h3><p>Your customers should be able to scan a service page, find the details they came for and act without hunting through menus. We build responsive layouts with clear navigation and calls to action that fit the page.</p></article>
          <article className="mp-card reveal"><h3>Run a launch and handover check</h3><p>Test forms, click-to-call and WhatsApp links where included. Review page titles and the URLs that are changing. Agree who has access to edit the site and who handles updates after launch.</p></article>
        </div>
      </section><ServiceSections slug="web-development" /><FrequentlyAsked items={serviceFaqs["web-development"]} service="web-development" /><ConnectedServices slug="web-development" />
      <DiscoveryBanner service="web-development" />
    </>
  );
}
