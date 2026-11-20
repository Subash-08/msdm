export const metadata = {
  "title": "Industries",
  "description": "See example marketing approaches for hospitality, real estate, education and other industries.",
  "openGraph": {
    "title": "Industries",
    "description": "See example marketing approaches for hospitality, real estate, education and other industries."
  }
};

export default function Page() {
  return (
    <>
<section className="mp-intro wrap">
  <p className="mp-kicker">Industries</p><h1>Who we work with.</h1><p className="mp-lead">Explore how the marketing plan changes depending on what your customers need before they get in touch.</p>
</section><section id="industries" className="wrap">
  <div className="sector-grid">
    <article className="sector reveal">
      <h3>Weddings, events & hospitality</h3>
      <p>Help local customers find your venue or service and check availability.</p>
      <details name="industry">
        <summary>Example approach <span className="plus" aria-hidden="true"></span></summary>
        <p>Optimise your Google Business Profile, show your spaces and menus in short videos, and send local ads to an enquiry page.</p>
        <a href="/services/seo/">Explore local SEO ↗</a>
      </details>
    </article>
    <article className="sector reveal">
      <h3>Real estate, interiors & finance</h3>
      <p>Give customers the details they need to compare providers and request a consultation.</p>
      <details name="industry">
        <summary>Example approach <span className="plus" aria-hidden="true"></span></summary>
        <p>Build service pages around common questions. Use search ads to reach people looking for those services, then track calls and enquiries.</p>
        <a href="/services/social-media-marketing/">Explore paid search ↗</a>
      </details>
    </article>
    <article className="sector reveal">
      <h3>Education, retail, travel & B2B</h3>
      <p>Make your offer easy to discover and explain what customers can expect.</p>
      <details name="industry">
        <summary>Example approach <span className="plus" aria-hidden="true"></span></summary>
        <p>Turn frequent sales questions into guides and short videos. Use search and social campaigns to bring customers to the relevant service or product page.</p>
        <a href="/services/copy-writing/">Explore content creation ↗</a>
      </details>
    </article>
  </div>
</section>
    </>
  );
}
