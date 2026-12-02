import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({"path": "/services/social-media-marketing/", "title": "Social Media Marketing and Meta Ads in Chennai", "description": "MS Digital Media plans and manages Facebook and Instagram ad campaigns in Chennai. We use sales feedback to see which enquiries are a better fit.", "image": "/services/social-media-marketing.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="social-media-marketing" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">How we run paid social campaigns</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Define an enquiry worth following up</h3><p>Before launch, we agree on what you’re promoting, where you can serve customers and what makes an enquiry a good fit. We use those decisions to plan who to reach, what the ad should say and what details to ask for when someone responds.</p></article>
          <article className="mp-card reveal"><h3>Test your Facebook and Instagram ads</h3><p>Our Instagram marketing services cover ad copy, creative and testing on Meta. We test different messages and formats across Instagram and Facebook. We review what happens after someone clicks, whether they reach a lead form or a page on your website.</p></article>
          <article className="mp-card reveal"><h3>Use sales feedback to improve the campaign</h3><p>We compare campaign data with what your team learns on follow-up. Can they reach the people who enquired? Are those people in your service area? Do they want what the ad offered? Those answers help us decide whether to adjust the message, the audience or the questions on the form.</p></article>
        </div>
      </section><ServiceSections slug="social-media-marketing" /><FrequentlyAsked items={serviceFaqs["social-media-marketing"]} service="social-media-marketing" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/seo/">SEO ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/web-development/">Web Development ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
      <DiscoveryBanner service="social-media-marketing" />
    </>
  );
}
