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
        <section className="service-project" aria-labelledby="google-business-profile">
          <div className="story-container">
            <p className="service-section-label">Local SEO</p>
            <h2 id="google-business-profile">Help Nearby Customers Find the Right Details.</h2>
            <p>Google Business Profile, previously called Google My Business, helps eligible businesses show their details on Google Search and Maps. A useful profile tells customers what you do, where you work and how to contact you.</p>
            <p>We review business categories, services, contact details, opening hours and website links. We also help plan genuine business photos and replies to customer reviews, with your business keeping ownership of its profile.</p>
            <p>Eligibility and verification depend on Google’s rules. Local results depend on relevance, distance and how well known the business is, so a profile update cannot promise a particular position.</p>
            <a className="service-method-link" href="https://support.google.com/business/answer/7091">Read Google’s local ranking guidance ↗</a>
          </div>
        </section>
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
