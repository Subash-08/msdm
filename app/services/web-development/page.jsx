import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({"path": "/services/web-development/", "title": "Web Development for Chennai Businesses", "description": "MS Digital Media designs and builds responsive business websites in Chennai. Plan your service pages, mobile experience and enquiry flow with our team.", "image": "/services/web-development.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="web-development" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">What our web development services cover</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Plan around the questions buyers ask</h3><p>We start with the services you want to grow and what buyers need to know before they contact you. That helps us decide which pages you need, what belongs on each one and where an enquiry should go.</p></article>
          <article className="mp-card reveal"><h3>Design and build for mobile</h3><p>Your customers should be able to scan a service page, find the details they came for and act without hunting through menus. We build responsive layouts with clear navigation and calls to action that fit the page.</p></article>
          <article className="mp-card reveal"><h3>Check the enquiry journey before launch</h3><p>We review the site on mobile, check page titles and descriptions, and test the agreed contact paths. If you run campaigns, we also discuss which actions you need to track, such as form submissions or clicks to call.</p></article>
        </div>
      </section><ServiceSections slug="web-development" /><FrequentlyAsked items={serviceFaqs["web-development"]} service="web-development" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/seo/">SEO ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
      <DiscoveryBanner service="web-development" />
    </>
  );
}
