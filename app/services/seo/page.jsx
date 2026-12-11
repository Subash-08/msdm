import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
import { SeoServices, SearchEvolution, SeoProof, SeoRelatedServices } from '../../../components/services/seo-discovery';
import '../../../styles/service-proof.css';
export const metadata = pageMeta({
  path: '/services/seo/',
  title: 'SEO Company in Chennai',
  description: 'Improve your organic visibility with MS Digital Media’s SEO services in Chennai, including technical SEO, local SEO, content strategy, AEO and GEO.',
  image: '/services/seo.webp',
  alt: 'Laptop displaying a map and local search results',
});

export default function Page() {
  return (
    <>
      <div className="seo-page">
        <ServiceHero slug="seo" />
        <SeoServices />
        <SearchEvolution />
        <ServiceSections slug="seo" />
        <SeoProof />
        <SeoRelatedServices />
        <FrequentlyAsked items={serviceFaqs.seo} service="seo" />
      </div>
      <DiscoveryBanner service="seo" />
    </>
  );
}
