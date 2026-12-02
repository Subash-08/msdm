import { pageMeta } from '../../lib/seo';
import { company } from '../../content/company';
import WorkingProcess from '../../components/home/working-process';
import { DiscoveryBanner } from '../../components/home/closing-sections';

export const metadata = pageMeta({"path": "/about/", "title": "About Our Chennai Digital Marketing Agency", "description": "Meet MS Digital Media, a Chennai-based agency founded in 2024. See how we plan, launch and improve paid campaigns and connect them with search and content."});

const principles = [
  ['Start by listening.', 'Your offer, audience and sales conversations shape the brief. We review what you already have before recommending where to focus.'],
  ['Make the next step clear.', 'Campaigns, content and websites work together around a useful action, whether that is a call, an enquiry or a more informed conversation.'],
  ['Keep learning from the work.', 'We bring performance data and your feedback together, then use what we learn to decide what to improve.'],
];

export default function Page() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-image"><img src="/studio-photo.webp" alt="" width="1280" height="853" fetchPriority="high" /></div>
        <div className="story-container about-hero-inner">
          <p>About MS Digital Media</p>
          <h1 id="about-title">We start with<br />the business<br />you want to win.</h1>
          <div className="about-hero-bottom"><p>A digital partner in Chennai.<br />A plan built around your business.</p><nav aria-label="Explore our agency"><a href="#our-story">Our story ↓</a><a href="#our-approach">Our approach ↓</a></nav></div>
        </div>
      </section>

      <section className="story-container about-origin" id="our-story" aria-labelledby="origin-title">
        <div className="about-origin-heading" data-stagger><p className="story-kicker" data-reveal="text">Our story</p><h2 id="origin-title" data-reveal="text">Connected thinking.<br />A personal starting point.</h2></div>
        <div className="about-origin-copy" data-stagger><p data-reveal="text">Founded in {company.founded}, {company.name} works with startups, local businesses and established brands across India. Performance marketing is our core work. When a campaign needs support from search, social content or the website, we bring those pieces into the same plan.</p><p data-reveal="text">We begin with what your business needs to communicate and who it needs to reach. That gives the creative, the channels and the website a shared direction.</p><a className="service-method-link" href="/services/" data-reveal="up">Explore our services <span aria-hidden="true">↗</span></a></div>
        <div className="about-origin-signature" data-reveal="up"><img src="/msdm-icon.png" alt="" width="156" height="177" loading="lazy" /><p>{company.name}<span>{company.location}</span></p><div>Founded<strong>{company.founded}</strong></div></div>
      </section>

      <section className="about-approach" id="our-approach" aria-labelledby="approach-title">
        <div className="story-container about-approach-layout">
          <div className="about-approach-heading" data-stagger><p className="story-kicker" data-reveal="text">Our approach</p><h2 id="approach-title" data-reveal="text">Close to the business.<br />Clear about the work.</h2><p data-reveal="text">A few principles guide how we turn a business question into practical work.</p><a href="#process" className="service-method-link">See the working process <span aria-hidden="true">↓</span></a></div>
          <div className="about-principles" data-stagger>{principles.map(([title, detail], index) => <details key={title} name="about-principles" open={index === 0} data-reveal="up"><summary><h3>{title}</h3><span aria-hidden="true">+</span></summary><p>{detail}</p></details>)}</div>
        </div>
      </section>

      <section className="story-container about-ai" aria-labelledby="ai-title">
        <div className="about-ai-heading" data-stagger><p className="story-kicker" data-reveal="text">People &amp; technology</p><h2 id="ai-title" data-reveal="text">AI supports the work.<br />People give it direction.</h2></div>
        <div className="about-ai-copy" data-stagger><p data-reveal="text">We use AI to support audience research, explore ideas and spot patterns. Our team sets the strategy, checks the facts and makes the editorial decisions.</p><p data-reveal="text">Your business knowledge helps us assess what is accurate, relevant and right for your brand before approved work goes live.</p></div>
        <ol className="about-ai-flow" aria-label="How people and AI contribute" data-stagger>
          <li data-reveal="up"><span>Explore</span><h3>Research &amp; ideas</h3><p>AI supports research and creative exploration.</p></li>
          <li data-reveal="up"><span>Decide</span><h3>Strategy &amp; review</h3><p>Our team connects the findings to your business.</p></li>
          <li data-reveal="up"><span>Approve</span><h3>Your perspective</h3><p>You review the work through the agreed approval process.</p></li>
        </ol>
      </section>

      <WorkingProcess />

      <section className="story-container about-location" aria-labelledby="location-title">
        <div className="about-location-art" aria-hidden="true" data-reveal="image"><div className="about-location-rings" /><span className="about-location-dot" /><p>Chennai<span>Working across India</span></p></div>
        <div className="about-location-copy" data-stagger><p className="story-kicker" data-reveal="text">Let’s talk</p><h2 id="location-title" data-reveal="text">Based in Chennai.<br />Within reach.</h2><p data-reveal="text">We collaborate with businesses across India. Start with a conversation about your audience, offer and next priorities.</p><address data-reveal="text">{company.address.map(line => <span key={line}>{line}</span>)}</address><div className="about-contact-links"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div></div>
      </section>
      <DiscoveryBanner />
    </>
  );
}
