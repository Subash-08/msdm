import { ConnectedServices } from '../../../components/services/service-map';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { serviceFaqs } from '../../../content/faqs';
export const metadata = pageMeta({
  path: '/services/personal-branding/',
  title: 'Personal Branding for Founders in Chennai',
  description: 'Build a personal brand with MS Digital Media. Define your positioning, refine your profile message and plan LinkedIn or Instagram content around your experience.',
  image: '/services/personal-branding.webp',
  alt: 'Personal branding for founders and professionals by MS Digital Media',
});

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
<ServiceHero slug="personal-branding" /><section className="wrap mp-body" id="service-details" aria-labelledby="service-scope">
        <h2 id="service-scope" className="mp-section-title">What goes into a personal brand brief?</h2>
        <div className="mp-grid">
          <article className="mp-card reveal"><h3>Build your personal brand strategy</h3><p>We start with the people you want to reach and the work you want to be known for. We look at the questions those people ask, the problems you help solve and the experience you can draw on to show how you work.</p></article>
          <article className="mp-card reveal"><h3>Outline your headline and profile</h3><p>For LinkedIn, the outline can cover who you help, what you do, work you can show and how people can contact you. You review the wording and decide which examples you’re comfortable sharing.</p></article>
          <article className="mp-card reveal"><h3>Plan what to share</h3><p>We turn client questions, decisions from real projects and lessons from your work into topics you can return to. For Instagram personal branding, those topics can become short videos or carousels that show people how you think and what you do.</p></article>
        </div>
      </section><ServiceSections slug="personal-branding" /><FrequentlyAsked items={serviceFaqs["personal-branding"]} service="personal-branding" /><ConnectedServices slug="personal-branding" />
      <DiscoveryBanner service="personal-branding" />
    </>
  );
}
