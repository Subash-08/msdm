import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({
  path: '/services/social-media-management/',
  title: 'Social Media Management in Chennai',
  description: 'Plan and publish organic social content with MS Digital Media. Get a calendar, agreed posts and reels, an approval process and reviews of how people respond.',
  image: '/services/social-media-management.webp',
  alt: 'Social media content and publishing by MS Digital Media',
});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="social-media-management" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">From content calendar to approved posts</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Plan content around the services you want to grow</h3><p>We look at what’s on your profile today, the services you want to promote and the questions prospects ask before they buy. Then we agree on what to publish, which channels to focus on and how often to post.</p></article>
          <article className="mp-card reveal"><h3>Know what to review each week</h3><p>A calendar entry can show the topic, format, channel, publish date and assets needed. For a project walkthrough, you might share photos and confirm the facts while we prepare the post for approval.</p></article>
          <article className="mp-card reveal"><h3>Review what people respond to</h3><p>We look at which topics and formats get a response. When an enquiry can be traced to a post, we look at what prompted the question and use that to plan what to cover next.</p></article>
        </div>
      </section><ServiceSections slug="social-media-management" /><FrequentlyAsked items={serviceFaqs["social-media-management"]} service="social-media-management" /><ConnectedServices slug="social-media-management" />
      <DiscoveryBanner service="social-media-management" />
    </>
  );
}
