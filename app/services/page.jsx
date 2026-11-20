export const metadata = {
  "title": "Services",
  "description": "Explore six digital marketing services from MS Digital Media, from social advertising and SEO to web development and copy writing.",
  "openGraph": {
    "title": "Services",
    "description": "Explore six digital marketing services from MS Digital Media, from social advertising and SEO to web development and copy writing."
  }
};

export default function Page() {
  return (
    <>
<section className="mp-intro wrap">
  <p className="mp-kicker">Services</p><h1>Digital marketing services.</h1><p className="mp-lead">Choose the service that fits where you are today. We can also bring paid campaigns, search and content together under one plan.</p>
</section><section className="wrap mp-body" aria-label="All services"><div className="mp-grid"><a className="mp-card mp-card-link reveal" href="/services/social-media-marketing/"><div><span className="mp-kicker">Paid social & campaign strategy</span><h2>Social Media Marketing</h2><p>Reach people who are likely to become customers with campaigns built around a clear offer.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a><a className="mp-card mp-card-link reveal" href="/services/seo/"><div><span className="mp-kicker">Local & organic search</span><h2>SEO</h2><p>Make it easier for customers to find and evaluate your business when they search.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a><a className="mp-card mp-card-link reveal" href="/services/social-media-management/"><div><span className="mp-kicker">Content planning & publishing</span><h2>Social Media Management</h2><p>Keep your social channels active with a publishing plan your team can sustain.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a><a className="mp-card mp-card-link reveal" href="/services/personal-branding/"><div><span className="mp-kicker">Positioning & messaging</span><h2>Personal Branding</h2><p>Help founders and professionals explain what they do, who they help and why it matters.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a><a className="mp-card mp-card-link reveal" href="/services/web-development/"><div><span className="mp-kicker">Responsive websites</span><h2>Web Development</h2><p>Build a website that explains your offer and gives visitors a clear next step on any device.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a><a className="mp-card mp-card-link reveal" href="/services/copy-writing/"><div><span className="mp-kicker">Website, ad & social copy</span><h2>Copy Writing</h2><p>Write clear, persuasive copy that answers customer questions and gives people a reason to act.</p></div><span className="mp-arrow" aria-hidden="true">↗</span></a></div></section>
    </>
  );
}
