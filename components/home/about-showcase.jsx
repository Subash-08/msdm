const reviewAreas = [
  ['◎', 'Set a goal', 'Agree on what counts as a useful enquiry and which channels fit your budget.'],
  ['⌕', 'Track the response', 'See which ads, searches and pages bring in calls, forms and other enquiries.'],
  ['≡', 'Review lead quality', 'Pair campaign data with your feedback on who got in touch and what they needed.'],
  ['↗', 'Decide what to test', 'Use the findings to choose where to refine the message, audience or landing page.'],
];

export default function MarketingOutcomes() {
  return (
    <section className="about-showcase" aria-labelledby="marketing-outcomes-title">
      <div className="showcase-inner">
        <header className="showcase-heading" data-stagger>
          <p className="showcase-badge" data-reveal="text">Planning &amp; results</p>
          <h2 id="marketing-outcomes-title" data-reveal="text">Plan what to measure.<br /><em>Know what to improve.</em></h2>
          <p className="showcase-lead" data-reveal="text">We review where enquiries come from and use your feedback on lead quality to decide what to change in the next campaign.</p>
        </header>

        <div className="showcase-stage" data-stagger>
          <div className="showcase-window" data-reveal="image">
            <div className="showcase-window-bar" aria-hidden="true"><i /><i /><i /></div>
            <img src="/campaign-review.webp" alt="Illustrative campaign review dashboard showing enquiry sources, lead quality and next actions" width="1600" height="981" loading="lazy" decoding="async" />
          </div>
          <div className="showcase-float showcase-float-photo" data-reveal="left" aria-hidden="true">
            <img src="/campaign-planning.webp" alt="" width="640" height="674" loading="lazy" decoding="async" />
          </div>
          <div className="showcase-float showcase-float-note" data-reveal="right">
            <strong>Campaign review</strong>
            <div className="showcase-bars" aria-hidden="true"><i /><i /><i /><i /></div>
            <span>Measure · Learn · Refine</span>
            <small>Illustrative review</small>
          </div>
        </div>

        <div className="showcase-capabilities" data-stagger>
          {reviewAreas.map(([symbol, title, description]) => (
            <article data-reveal="up" key={title}>
              <span className="showcase-icon" aria-hidden="true">{symbol}</span>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
        <div className="showcase-more" data-reveal="up"><a href="/services/">Explore our services <span aria-hidden="true">↗</span></a></div>
        <ul className="showcase-topics" aria-label="Signals we review" data-stagger>
          {['Calls', 'Form enquiries', 'Search visibility', 'Cost per enquiry', 'Lead quality'].map(topic => (
            <li key={topic} data-reveal="up">{topic}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
