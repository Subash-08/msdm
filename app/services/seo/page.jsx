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
<ServiceHero slug="seo" /><section className="wrap mp-body" id="service-details"><h2 className="mp-section-title">What we can work on</h2><div className="mp-grid"><article className="mp-card reveal"><h2>Local visibility</h2><p>Review your Google Business Profile, key location details and services people search for nearby.</p></article><article className="mp-card reveal"><h2>Website SEO</h2><p>Improve page titles, headings, content and internal links. Identify technical issues that make pages harder to find.</p></article><article className="mp-card reveal"><h2>Track progress</h2><p>Review relevant searches, qualified traffic and enquiries as changes take effect.</p></article></div></section><ServiceSections slug="seo" /><FrequentlyAsked items={serviceFaqs["seo"]} service="seo" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/web-development/">Web Development ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
      <DiscoveryBanner service="seo" />
    </>
  );
}
