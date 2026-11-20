export const metadata = {
  "title": "Web Development",
  "description": "Build a website that explains your offer and gives visitors a clear next step on any device.",
  "openGraph": {
    "title": "Web Development",
    "description": "Build a website that explains your offer and gives visitors a clear next step on any device."
  }
};

export default function Page() {
  return (
    <>
<section className="mp-intro wrap">
  <p className="mp-kicker"><a href="/services/">Services</a> / Responsive websites</p><h1>Web Development</h1><p className="mp-lead">Build a website that explains your offer and gives visitors a clear next step on any device.</p><a className="pill mp-cta" href="/contact/?service=web-development">Book a Free Discovery Call <span aria-hidden="true">↗</span></a>
</section><section className="wrap mp-body"><h2 className="mp-section-title">What we can work on</h2><div className="mp-grid"><article className="mp-card reveal"><h2>Plan pages and journeys</h2><p>Organise services around what customers need to know and decide where they should enquire.</p></article><article className="mp-card reveal"><h2>Design and build</h2><p>Create responsive layouts, accessible navigation and clear calls to action.</p></article><article className="mp-card reveal"><h2>Prepare to launch</h2><p>Review the mobile experience, page metadata, contact paths and tracking requirements.</p></article></div></section><section className="wrap mp-related"><h2>Explore more services</h2><div><a href="/services/social-media-marketing/">Social Media Marketing ↗</a><a href="/services/seo/">SEO ↗</a><a href="/services/social-media-management/">Social Media Management ↗</a><a href="/services/personal-branding/">Personal Branding ↗</a><a href="/services/copy-writing/">Copy Writing ↗</a></div></section>
    </>
  );
}
