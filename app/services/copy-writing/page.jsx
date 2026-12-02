import { pageMeta } from '../../../lib/seo';
import { DiscoveryBanner } from '../../../components/home/closing-sections';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
export const metadata = pageMeta({"path": "/services/copy-writing/", "title": "Website and Marketing Copywriting", "description": "Website, ad and social copy built around the questions your customers ask and the next step you want them to take.", "image": "/services/copy-writing.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="copy-writing" /><section className="wrap mp-body" id="service-details"><h2 className="mp-section-title">What we can work on</h2><div className="mp-grid"><article className="mp-card reveal"><h2>Get the brief right</h2><p>Agree on the audience, offer, tone of voice and job each piece of copy needs to do.</p></article><article className="mp-card reveal"><h2>Write and refine</h2><p>Develop website pages, ad copy or social scripts. Review the language against your audience’s needs.</p></article><article className="mp-card reveal"><h2>Check before publishing</h2><p>Review facts, claims and calls to action with your team before copy goes live.</p></article></div></section><ServiceSections slug="copy-writing" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/seo/">SEO ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/web-development/">Web Development ↗</a></div></section>
      <DiscoveryBanner service="copy-writing" />
    </>
  );
}
