import { pageMeta } from '../../lib/seo';
import { company } from '../../content/company';

export const metadata = pageMeta({path: '/about/', title: 'About MS Digital Media & Founder Malathy M Suresh', description: 'Meet Malathy M Suresh and MS Digital Media, founded in Chennai in 2024. Discover the experience and principles behind our digital marketing work.', image: '/msdm-founder.webp'});

const principles = [
  ['Understand before recommending.', 'Your business, customers and sales conversations come first. We review what you already have before recommending channels or creative.'],
  ['Make every message useful.', 'Help people understand the offer and the next step. We bring ads, search, content and websites together around that purpose.'],
  ['Be clear about the evidence.', 'We review campaign data alongside your feedback on enquiry quality, and explain what the figures can tell us.'],
  ['Use technology with judgement.', 'AI supports research, ideas and analysis. People set the direction, check the facts and review the work before it goes live.'],
];

export default function Page() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-image"><img src="/studio-photo.webp" alt="" width="1280" height="853" fetchPriority="high" /></div>
        <div className="story-container about-hero-inner">
          <p>About MS Digital Media</p>
          <h1 id="about-title">People first.<br />A clearer direction<br />for your business.</h1>
          <div className="about-hero-bottom"><p>Founded in Chennai in {company.founded}.<br />Helping businesses connect with new customers.</p><nav aria-label="Explore our agency"><a href="#our-story">Our story ↓</a><a href="#our-founder">Meet our founder ↓</a></nav></div>
        </div>
      </section>

      <section className="story-container about-origin" id="our-story" aria-labelledby="origin-title">
        <div className="about-origin-heading" data-stagger><p className="story-kicker" data-reveal="text">Our story</p><h2 id="origin-title" data-reveal="text">Experience with people.<br />A business of her own.</h2></div>
        <div className="about-origin-copy" data-stagger><p data-reveal="text">Before MS Digital Media, Malathy M Suresh built over 20 years of professional experience across customer service, human resources and entrepreneurship.</p><p data-reveal="text">She founded {company.name} in {company.founded}. Based in Chennai, the agency helps businesses reach customers through Google Ads, Meta Ads and SEO, with social content and websites supporting the wider plan.</p><p data-reveal="text">That background gives our work a people-focused starting point: understand the business, listen to its customers and make the offer easier to act on.</p></div>
        <dl className="about-story-milestones" data-stagger><div data-reveal="up"><dt>Professional background</dt><dd>20+ years</dd><p>Customer service, human resources and entrepreneurship.</p></div><div data-reveal="up"><dt>MS Digital Media founded</dt><dd>{company.founded}</dd><p>A Chennai agency connecting paid campaigns, search and content.</p></div><div data-reveal="up"><dt>Where we work</dt><dd>Across India</dd><p>Support for startups, local businesses and established brands.</p></div></dl>
      </section>

      <section className="about-approach" id="our-approach" aria-labelledby="approach-title">
        <div className="story-container about-approach-layout">
          <div className="about-approach-heading" data-stagger><p className="story-kicker" data-reveal="text">Our philosophy</p><h2 id="approach-title" data-reveal="text">Good marketing starts<br />with understanding.</h2><p data-reveal="text">Clear thinking, useful communication and honest reviews guide the decisions we make with your business.</p><a href="/case-study/" className="service-method-link">See the work <span aria-hidden="true">↗</span></a></div>
          <div className="about-principles" data-stagger>{principles.map(([title, detail], index) => <details key={title} name="about-principles" open={index === 0} data-reveal="up"><summary><h3>{title}</h3><span aria-hidden="true">+</span></summary><p>{detail}</p></details>)}</div>
        </div>
      </section>

      <section className="story-container about-founder" id="our-founder" aria-labelledby="founder-title">
        <figure className="about-founder-portrait" data-reveal="image"><img src="/msdm-founder.webp" alt="Malathy M Suresh, founder of MS Digital Media" width="1280" height="1042" loading="lazy" decoding="async" /><figcaption>Malathy M Suresh<span>Founder · MS Digital Media</span></figcaption></figure>
        <div className="about-founder-copy" data-stagger><p className="story-kicker" data-reveal="text">Meet our founder</p><h2 id="founder-title" data-reveal="text">Malathy M Suresh</h2><p className="about-founder-intro" data-reveal="text">A background in people.<br />A focus on your business.</p><p data-reveal="text">Malathy brings experience from customer service, human resources and running a business to MS Digital Media. Her professional journey spans more than two decades across these fields.</p><p data-reveal="text">At MSDM, we carry that perspective into the work: listen carefully, communicate clearly and review whether the enquiries match what a business needs.</p><ul className="about-founder-background" aria-label="Professional background" data-reveal="up"><li>Customer service</li><li>Human resources</li><li>Entrepreneurship</li></ul><a className="service-method-link" href="/contact/" data-reveal="up">Start a conversation <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="story-container about-location" aria-labelledby="location-title">
        <div className="about-location-art" aria-hidden="true" data-reveal="image"><div className="about-location-rings" /><span className="about-location-dot" /><p>Chennai<span>Working across India</span></p></div>
        <div className="about-location-copy" data-stagger><p className="story-kicker" data-reveal="text">Let’s talk</p><h2 id="location-title" data-reveal="text">Your next chapter<br />starts with a conversation.</h2><p data-reveal="text">Tell us what you sell, who you want to reach and what you have tried. We’ll discuss where marketing could help and the next step worth exploring.</p><a className="about-discovery-cta" href="/contact/" data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></a><address data-reveal="text">{company.address.map(line => <span key={line}>{line}</span>)}</address><div className="about-contact-links"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div></div>
      </section>
    </>
  );
}
