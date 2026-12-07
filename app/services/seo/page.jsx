import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({"path": "/services/seo/", "title": "SEO Services in Chennai", "description": "Make it easier for people nearby to discover your business, explore your services and get in touch.", "image": "/services/seo.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="seo" /><section className="wrap mp-body" id="service-details"><h2 className="mp-section-title">What we can work on</h2><div className="mp-grid"><article className="mp-card reveal"><h3 className="service-summary-heading">Local visibility</h3><p>Review your Google Business Profile, key location details and services people search for nearby.</p></article><article className="mp-card reveal"><h3 className="service-summary-heading">Website SEO</h3><p>Improve page titles, headings, content and internal links. Identify technical issues that make pages harder to find.</p></article><article className="mp-card reveal"><h3 className="service-summary-heading">Track progress</h3><p>Review relevant searches, qualified traffic and enquiries as changes take effect.</p></article></div></section><ServiceSections slug="seo" /><FrequentlyAsked items={serviceFaqs["seo"]} service="seo" /><ConnectedServices slug="seo" />
      <DiscoveryBanner service="seo" />
    </>
  );
}
