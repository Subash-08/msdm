import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import CampaignReview from '../../../components/services/campaign-review';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({
  path: '/services/social-media-marketing/',
  title: 'Meta Ads Management in Chennai',
  description: 'Plan and manage Facebook and Instagram ads with MS Digital Media. Agree on audiences, creative tests and how to review forms, messages and lead quality.',
  image: '/services/social-media-marketing.webp',
  alt: 'Meta Ads management by MS Digital Media',
});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="social-media-marketing" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">What goes into a Meta Ads campaign?</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Define an enquiry worth following up</h3><p>Before launch, we agree on what you’re promoting, where you can serve customers and what makes an enquiry a good fit. We use those decisions to plan who to reach, what the ad should say and what details to ask for when someone responds.</p></article>
          <article className="mp-card reveal"><h3>Choose what happens after the click</h3><p>Match the ad to a message, a lead form or a page on your website. For a message campaign, agree who replies and what they need to learn. For a form, decide which questions help your team follow up.</p></article>
          <article className="mp-card reveal"><h3>Use sales feedback to improve the campaign</h3><p>We compare campaign data with what your team learns on follow-up. Can they reach the people who enquired? Are those people in your service area? Do they want what the ad offered? Those answers help us decide whether to adjust the message, the audience or the questions on the form.</p></article>
        </div>
      </section><ServiceSections slug="social-media-marketing" /><CampaignReview /><FrequentlyAsked items={serviceFaqs["social-media-marketing"]} service="social-media-marketing" /><ConnectedServices slug="social-media-marketing" />
      <DiscoveryBanner service="social-media-marketing" />
    </>
  );
}
