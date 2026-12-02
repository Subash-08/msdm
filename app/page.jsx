import { OrganizationSchema } from '../components/seo/structured-data';
import { pageMeta } from '../lib/seo';
import HomeAbout from '../components/home/home-about';
import MarketingOutcomes from '../components/home/about-showcase';
import IndustryInsights from '../components/home/industry-insights';
import WorkingProcess from '../components/home/working-process';
import { HomeServices } from '../components/home/home-sections';
import { ClientBriefs, DiscoveryBanner, FrequentlyAsked, LatestInsights } from '../components/home/closing-sections';

export const metadata = pageMeta({"path": "/", "title": "Digital Marketing Agency in Chennai", "description": "MS Digital Media helps Chennai businesses attract relevant enquiries through paid advertising, SEO, social content and websites."});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
      <div className="hero"><img className="hero-art" src="/studio-photo.webp" alt="" width="1280" height="853" fetchPriority="high" />

        <div className="hero-inner"><p className="eyebrow hero-tag">Digital marketing agency in Chennai</p><h1><span>Reach the people</span><span>looking for <em>you.</em></span></h1><p>We help businesses attract customers through paid ads, search and content. AI supports our research and analysis, and our team leads the work.</p><div className="actions"><a className="pill primary" href="/contact/">Book a Free Discovery Call <b>↗</b></a><a className="pill outline" href="/services/">Explore Services <b>↓</b></a></div></div>
        <div className="hero-foot mono"><a href="/about/">Meet MS Digital Media <span aria-hidden="true">↓</span></a></div></div>
      <OrganizationSchema />
      <HomeAbout />
      <HomeServices />
      <IndustryInsights />
      <MarketingOutcomes />
      <WorkingProcess />
      <ClientBriefs />
      <LatestInsights />
      <FrequentlyAsked />
      <DiscoveryBanner />


    </>
  );
}
