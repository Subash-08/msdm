import HomeAbout from '../components/home/home-about';
import MarketingOutcomes from '../components/home/about-showcase';
import IndustryInsights from '../components/home/industry-insights';
import WorkingProcess from '../components/home/working-process';
import { HomeServices } from '../components/home/home-sections';
import { ClientBriefs, DiscoveryBanner, FrequentlyAsked, LatestInsights } from '../components/home/closing-sections';
import { company } from '../content/company';

export const metadata = {
  "title": "MS Digital Media | AI-Integrated Digital Marketing in Chennai",
  "description": "Digital marketing in Chennai. Explore paid social, SEO, social media management, personal branding, website development and copywriting.",
  "openGraph": {
    "title": "MS Digital Media | AI-Integrated Digital Marketing in Chennai",
    "description": "Digital marketing in Chennai. Explore paid social, SEO, social media management, personal branding, website development and copywriting."
  }
};

export default function Page() {
  return (
    <>
      <div className="hero"><img className="hero-art" src="/studio-photo.webp" alt="" width="1280" height="853" fetchPriority="high" />

        <div className="hero-inner"><p className="eyebrow hero-tag">Digital marketing agency in Chennai</p><h1><span>Reach the people</span><span>looking for <em>you.</em></span></h1><p>We help businesses attract customers through paid ads, search and content. AI supports our research and analysis, and our team leads the work.</p><div className="actions"><a className="pill primary" href="/contact/">Book a Free Discovery Call <b>↗</b></a><a className="pill outline" href="/services/">Explore Services <b>↓</b></a></div></div>
        <div className="hero-foot mono"><a href="/about/">Meet MS Digital Media <span aria-hidden="true">↓</span></a></div></div>
      <section className="growth-panel" aria-labelledby="growth-title">
        <div className="growth-visual">
          <img className="growth-photo" src="/growth-workspace.webp" alt="" width="1681" height="935" loading="lazy" decoding="async" />
          <div className="growth-copy" data-stagger>
            <h2 id="growth-title" className="growth-title" data-reveal="text">
              <span>Get found.</span>{' '}
              <span><em>Give people</em> a reason to act.</span>
            </h2>
            <div className="growth-actions" data-reveal="text">
              <a className="growth-button" href="/contact/">{company.discoveryCta} <span aria-hidden="true">↗</span></a>
              <p>Bring paid ads, search and content together so more of the right people find your business and get in touch.</p>
            </div>
          </div>
        </div>

        <div className="growth-strip" data-stagger>
          <div className="growth-card growth-assessment" data-reveal="up">
            <h3>Find the right place<br />to start.</h3>
            <a href="/services/">Explore our services <span aria-hidden="true">↗</span></a>
          </div>

          <div className="growth-card growth-features" data-reveal="up" role="group" aria-label="Featured services">
            <div className="growth-slides">
              <div className="growth-slide"><span className="growth-icon" aria-hidden="true">↗</span><a href="/services/social-media-marketing/">Reach more of the right people with paid ads.</a></div>
              <div className="growth-slide" hidden={true}><span className="growth-icon" aria-hidden="true">⌕</span><a href="/services/seo/">Show up when customers search for your services.</a></div>
              <div className="growth-slide" hidden={true}><span className="growth-icon" aria-hidden="true">▶</span><a href="/services/copy-writing/">Answer customer questions with useful content.</a></div>
              <div className="growth-slide" hidden={true}><span className="growth-icon" aria-hidden="true">▤</span><a href="/services/web-development/">Turn more website visits into enquiries.</a></div>
            </div>
            <div className="growth-controls" hidden={true}>
              <div className="growth-indicators" role="group" aria-label="Choose a featured service">
                <button type="button" aria-label="Paid advertising" aria-pressed="true"></button>
                <button type="button" aria-label="Search visibility" aria-pressed="false"></button>
                <button type="button" aria-label="Content creation" aria-pressed="false"></button>
                <button type="button" aria-label="Website design" aria-pressed="false"></button>
              </div>
              <button type="button" className="growth-rotation" aria-label="Pause featured services">Ⅱ</button>
            </div>
          </div>

          <div className="growth-card growth-local" data-reveal="up">
            <a className="growth-logo" href="/about/" aria-label="About MS Digital Media"><img src="/msdm-icon.png" alt="" width="156" height="177" loading="lazy" /></a>
            <div>
              <h3>Chennai</h3>
              <p>Working with businesses across India.</p>
              <a href={company.whatsapp} target="_blank" rel="noopener">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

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
