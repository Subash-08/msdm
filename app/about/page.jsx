import Link from 'next/link';
import { pageMeta } from '../../lib/seo';
import { company } from '../../content/company';
import { BreadcrumbSchema } from '../../components/seo/structured-data';

export const metadata = pageMeta({ path: '/about/', title: 'About Our Chennai Digital Marketing Agency', description: 'Meet founder Malathy M Suresh and learn how MS Digital Media brings research, creative communication and digital marketing together for businesses across India.', image: '/msdm-founder-home.webp', alt: 'Malathy M Suresh, founder of MS Digital Media', imageWidth: 716, imageHeight: 1600 });

const principles = [
  ['Customer understanding', 'We believe better marketing begins with understanding the people behind every enquiry.'],
  ['Integrity', 'We value honest communication, realistic commitments and transparent business relationships.'],
  ['Accountability', 'We agree on the work, keep you informed and explain the results. If something needs attention, we discuss it with you and take action.'],
  ['Continuous improvement', 'We stay curious, learn from experience and adapt as businesses and markets evolve.'],
  ['Long-term relationships', 'We believe lasting business relationships are built through consistency, trust and shared progress.'],
];

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[['About us', '/about/']]} />
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-image"><img src="/about-hero-office.webp" alt="" width="1600" height="733" fetchPriority="high" /></div>
        <div className="story-container about-hero-inner">
          <p>About MS Digital Media</p>
          <h1 id="about-title">Built on experience.<br />Driven by performance.</h1>
          <div className="about-hero-bottom"><p>MS Digital Media is a digital marketing agency in Chennai, bringing together strategy, creativity and technology to help businesses strengthen their brands, reach the right audiences and achieve meaningful growth.</p><nav className="about-hero-actions" aria-label="Explore our agency"><a href="#our-founder">Meet Our Founder ↓</a><Link href="/case-study/">Explore Our Work ↗</Link></nav></div>
        </div>
      </section>

      <section className="story-container about-origin about-origin-editorial" id="our-story" aria-labelledby="origin-title">
        <div className="about-origin-copy" data-stagger><p className="story-kicker" data-reveal="text">Our story</p><h2 id="origin-title" data-reveal="text">Understanding People.<br />Understanding Business.</h2><p data-reveal="text">MS Digital Media was established in {company.founded} with a belief that effective marketing begins with understanding the business behind the brand.</p><p data-reveal="text">Every business has its own ambitions, challenges and customers. We bring together research, creative communication and digital expertise to develop marketing strategies that reflect those differences.</p><p data-reveal="text">From our base in Chennai, we work with businesses across India, helping them build their digital presence, connect with customers and explore new growth opportunities.</p></div>
        <figure className="about-story-visual" data-reveal="image"><img src="/about-story-collaboration.webp" alt="Two people discussing ideas over a laptop" width="640" height="480" loading="lazy" decoding="async" /><figcaption><span>Founded in Chennai</span><strong>{company.founded}</strong></figcaption></figure>
        <a className="about-story-founder-link" href="#our-founder">Meet the Person Behind MSDM <span aria-hidden="true">↓</span></a>
      </section>

      <section className="story-container about-founder" id="our-founder" aria-labelledby="founder-title">
        <figure className="about-founder-portrait" data-reveal="image"><img src="/msdm-founder-home.webp" alt="Malathy M Suresh, founder of MS Digital Media" width="716" height="1600" loading="lazy" decoding="async" /><figcaption>Malathy M Suresh<span>Founder · MS Digital Media</span></figcaption></figure>
        <div className="about-founder-copy" data-stagger>
          <p className="story-kicker" data-reveal="text">Meet our founder</p>
          <h2 id="founder-title" data-reveal="text">Malathy M Suresh</h2>
          <p className="about-founder-role" data-reveal="text">Founder, MS Digital Media</p>
          <div className="about-founder-experience" data-reveal="up"><strong>20+ Years</strong><span>Professional experience</span></div>
          <p data-reveal="text">With over two decades of professional experience across customer service, human resources and entrepreneurship, Malathy brings a people-first perspective to digital marketing.</p>
          <p data-reveal="text">Her diverse professional background shapes MSDM’s approach to understanding customers, building business relationships and developing meaningful marketing strategies.</p>
          <ul className="about-founder-background" aria-label="Professional background" data-reveal="up"><li>Customer service</li><li>Human resources</li><li>Entrepreneurship</li></ul>
          <div className="about-founder-socials" data-reveal="up">
            <a className="about-founder-social" href={company.founderInstagram}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>
            <a className="about-founder-social" href={company.linkedin} aria-label="MS Digital Media on LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10v7m4 0v-7m0 3a2.5 2.5 0 0 1 5 0v4" strokeLinecap="round" />
                <circle cx="8" cy="7" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      <section className="about-purpose" aria-labelledby="purpose-title"><div className="story-container"><header data-stagger><p className="story-kicker" data-reveal="text">Our vision &amp; mission</p><h2 id="purpose-title" data-reveal="text">A Shared Direction.<br />A Purposeful Ambition.</h2></header><div className="about-purpose-grid" data-stagger><article data-reveal="up"><span aria-hidden="true">↗</span><h3>Our Vision</h3><p>To become a trusted digital marketing partner for businesses across industries, helping them build stronger brands and achieve sustainable growth in an evolving digital world.</p></article><article data-reveal="up"><span aria-hidden="true">◎</span><h3>Our Mission</h3><p>To deliver purposeful digital marketing by combining business insights, creativity, technology and performance data to create measurable value for our clients.</p></article></div></div></section>

      <section className="about-approach" id="our-approach" aria-labelledby="approach-title"><div className="story-container about-approach-layout"><div className="about-approach-heading" data-stagger><p className="story-kicker" data-reveal="text">Our core values</p><h2 id="approach-title" data-reveal="text">The principles behind everything we do.</h2><p data-reveal="text">Our commitments to the people and businesses we work with.</p></div><div className="about-principles" data-stagger>{principles.map(([title, detail], index) => <details key={title} name="about-principles" open={index === 0} data-reveal="up"><summary><h3>{title}</h3><span aria-hidden="true">+</span></summary><p>{detail}</p></details>)}</div></div></section>

      <section className="story-container about-people" aria-labelledby="people-title">
        <figure className="about-people-image" data-reveal="image">
          <img src="/about-people-workspace.webp" alt="A laptop with a marketing dashboard beside a strategy notebook and digital growth plan" width="1536" height="1024" loading="lazy" />

        </figure>
        <div data-stagger>
          <p className="story-kicker" data-reveal="text">Our people</p>
          <h2 id="people-title" data-reveal="text">Different expertise.<br />One shared purpose.</h2>
          <p data-reveal="text">Strategy, creativity, technology and performance come together at MSDM.</p>
          <p data-reveal="text">We bring these capabilities together to develop marketing solutions that reflect the needs of your business and your customers.</p>
          <div className="about-people-disciplines" aria-label="Our capabilities" data-reveal="up"><span>Strategy</span><span>Creativity</span><span>Technology</span><span>Performance</span></div>
        </div>
      </section>

      <section className="story-container about-location" aria-labelledby="location-title">
        <div className="about-location-art" data-reveal="image">
          <iframe title="Map search for MS Digital Media office in Shenoy Nagar, Chennai" src={'https://maps.google.com/maps?q=' + encodeURIComponent(company.address.join(', ')) + '&output=embed'} width="600" height="450" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a href={company.directions} target="_blank" rel="noopener noreferrer">Open office directions ↗</a>
        </div>
        <div className="about-location-copy" data-stagger><p className="story-kicker" data-reveal="text">Let’s connect</p><h2 id="location-title" data-reveal="text">Good business relationships start with a conversation.</h2><p data-reveal="text">Whether you&apos;re building your brand, reaching new customers or exploring your next growth opportunity, let&apos;s talk about what digital marketing can do for your business.</p><Link className="about-discovery-cta" href="/contact/" data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></Link><address data-reveal="text">{company.address.map(line => <span key={line}>{line}</span>)}</address><div className="about-contact-links"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div></div>
      </section>
    </>
  );
}
