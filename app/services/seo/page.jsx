import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
import { SeoPriorities, SeoServices, SearchEvolution } from '../../../components/services/seo-discovery';
export const metadata = pageMeta({"path": "/services/seo/", "title": "SEO Company in Chennai | Organic & Local Search", "description": "Explore MS Digital Media’s SEO services in Chennai: audits, on-page and technical SEO, local search, content strategy and support for AI search visibility.", "image": "/services/seo.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
      <div className="seo-page"><ServiceHero slug="seo" /><SeoPriorities /><SeoServices /><SearchEvolution /><ServiceSections slug="seo" /><FrequentlyAsked items={serviceFaqs["seo"]} service="seo" /><ConnectedServices slug="seo" /></div>
      <DiscoveryBanner service="seo" />
    </>
  );
}
