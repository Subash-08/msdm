import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({"path": "/services/personal-branding/", "title": "Personal Branding Services in Chennai", "description": "MS Digital Media helps founders and professionals shape their personal brand strategy, clarify their profile message and plan content for LinkedIn or Instagram.", "image": "/services/personal-branding.webp"});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="personal-branding" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">What we work on</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Build your personal brand strategy</h3><p>We start with the people you want to reach and the work you want to be known for. We look at the questions those people ask, the problems you help solve and the experience you can draw on to show how you work.</p></article>
          <article className="mp-card reveal"><h3>Give your profile a clear message</h3><p>We shape a short introduction, a tone of voice and talking points you can use across your profile, posts and website. For LinkedIn, that could mean deciding what belongs in your headline and About section so someone who looks you up knows why to start a conversation.</p></article>
          <article className="mp-card reveal"><h3>Plan what to share</h3><p>We turn client questions, decisions from real projects and lessons from your work into topics you can return to. For Instagram personal branding, those topics can become short videos or carousels that show people how you think and what you do.</p></article>
        </div>
      </section><ServiceSections slug="personal-branding" /><FrequentlyAsked items={serviceFaqs["personal-branding"]} service="personal-branding" /><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/seo/">SEO ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/web-development/">Web Development ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
      <DiscoveryBanner service="personal-branding" />
    </>
  );
}
