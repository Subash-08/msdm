import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({"path": "/services/social-media-management/", "title": "Social Media Management in Chennai", "description": "MS Digital Media plans, creates and publishes social media content for Chennai businesses, with posts and reels built around the services you want to promote.", "image": "/services/social-media-management.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="social-media-management" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">What we manage</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Plan content around the services you want to grow</h3><p>We look at what’s on your profile today, the services you want to promote and the questions prospects ask before they buy. Then we agree on what to publish, which channels to focus on and how often to post.</p></article>
          <article className="mp-card reveal"><h3>Create, review and publish</h3><p>We write captions and prepare posts, reels and other agreed creative for your review. We agree on what you’ll need to share, such as project photos or offer details, and who will approve the content before it goes live.</p></article>
          <article className="mp-card reveal"><h3>Review what people respond to</h3><p>We look at which topics and formats get a response. When an enquiry can be traced to a post, we look at what prompted the question and use that to plan what to cover next.</p></article>
        </div>
      </section><ServiceSections slug="social-media-management" /><FrequentlyAsked items={serviceFaqs["social-media-management"]} service="social-media-management" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/seo/">SEO ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/web-development/">Web Development ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
      <DiscoveryBanner service="social-media-management" />
    </>
  );
}
