import PlatformExpertise from '../components/home/platform-expertise';
import WorkflowSummary from '../components/home/workflow-summary';
import PartnershipReasons from '../components/home/partnership-reasons';
import { ServiceMap } from '../components/services/service-map';
import { ClientLogos, ClientTestimonials, CompanyFacts, FeaturedWork, HomepageAbout, HomepageDiscovery, VerifiedResults, WhyMsdm } from '../components/home/homepage-enhancements';
import '../styles/homepage-enhancements.css';
import { OrganizationSchema } from '../components/seo/structured-data';
import { pageMeta } from '../lib/seo';
import HomeAbout from '../components/home/home-about';
import MarketingOutcomes from '../components/home/about-showcase';
import IndustryInsights from '../components/home/industry-insights';
import WorkingProcess from '../components/home/working-process';
import { HomeServices } from '../components/home/home-sections';
import { ClientBriefs, DiscoveryBanner, FrequentlyAsked, LatestInsights } from '../components/home/closing-sections';

export const metadata = pageMeta({ "path": "/", "title": "Digital Marketing Agency in Chennai", "description": "MS Digital Media helps Chennai businesses attract relevant enquiries through paid advertising, SEO, social content and websites." });

export const dynamic = 'force-dynamic';
export default function Page() {
  const enhanced = process.env.HOMEPAGE_DESIGN !== 'classic';
  return (
    <>
      <div className="hero"><img className="hero-art" src="/studio-photo.webp" alt="" width="1280" height="853" fetchPriority="high" />

        <div className="hero-inner"><p className="eyebrow hero-tag">Digital marketing agency in Chennai</p><h1><span>Reach the people</span><span>looking for <em>you.</em></span></h1>{enhanced ? <p>Chennai-based support for businesses across India. We connect paid campaigns, search and content around the enquiries you want to win.</p> : <p>We help businesses attract customers through paid ads, search and content. AI supports our research and analysis, and our team leads the work.</p>}<div className="actions"><a className="pill primary" href="/contact/">Book a Free Discovery Call <b>↗</b></a>{enhanced ? <a className="pill outline" href="/case-study/">Explore Our Work <b aria-hidden="true">↗</b></a> : <a className="pill outline" href="/services/">Explore Services <b>↓</b></a>}</div></div>
        <div className="hero-foot mono"><a href="/about/">Meet MS Digital Media <span aria-hidden="true">↓</span></a></div></div>
      <OrganizationSchema />
      {enhanced && <><ClientLogos /></>}
      {enhanced ? <HomepageAbout /> : <HomeAbout />}
      <CompanyFacts />
      {enhanced && <PlatformExpertise />}
      {enhanced && <PartnershipReasons showMascot={process.env.HOMEPAGE_MASCOT !== 'hidden'} />}
      {/* <HomeServices enhanced={enhanced} /> */}
      <WorkflowSummary />
      {enhanced && <VerifiedResults />}
      {enhanced && <WhyMsdm />}
      {enhanced && <><ServiceMap /></>}
      <IndustryInsights />
      <MarketingOutcomes />
      {/* <WorkingProcess /> */}
      {enhanced && <FeaturedWork />}
      <ClientBriefs />
      {/* {enhanced && <ClientTestimonials />} */}
      <LatestInsights />
      <FrequentlyAsked />
      {enhanced ? <HomepageDiscovery /> : <DiscoveryBanner />}


    </>
  );
}
