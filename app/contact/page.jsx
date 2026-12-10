import { Suspense } from 'react';
import { FrequentlyAsked } from '../../components/home/closing-sections';
import { BreadcrumbSchema } from '../../components/seo/structured-data';
import { company } from '../../content/company';
import { pageMeta } from '../../lib/seo';
import EnquiryForm from './enquiry-form';
import '../../styles/contact.css';

export const metadata = pageMeta({
  path: '/contact/',
  title: 'Contact Our Digital Marketing Agency in Chennai',
  description: 'Contact MS Digital Media in Chennai for digital marketing, SEO, advertising, personal branding and web development. Request a free discovery call.',
});

const questions = [
  ['Is the discovery call free?', 'Yes. We’ll discuss your business, your goals and where digital marketing or development could help. There is no obligation to proceed.'],
  ['I’m not sure which service my business needs. Can you help?', 'Yes. Tell us what you’d like to improve and what you’ve already tried. We’ll discuss a practical starting point.'],
  ['Can I start with one service and add others later?', 'Yes. We can agree on one service first and review whether additional work would support your goals.'],
  ['Do you work with businesses outside Chennai?', 'Yes. We work with businesses across India and can meet online for discovery, reviews and collaboration.'],
  ['Will I retain ownership of my website and advertising accounts?', 'We plan work around accounts and a domain registered to your business. We confirm access, ownership, third-party licences and handover in the project agreement.'],
];

function OfficeAddress() {
  return <address>{company.address.map(line => <span key={line}>{line}</span>)}</address>;
}

function Directions() {
  return <a href={company.directions} target="_blank" rel="noopener noreferrer">
    Get Directions <span aria-hidden="true">↗</span>
  </a>;
}

export default function Page() {
  return <>
    <BreadcrumbSchema items={[[ 'Contact', '/contact/' ]]} />
    <section className="contact contact-page" aria-labelledby="contact-title">
      <div className="wrap contact-page-grid">
        <header className="contact-page-intro" data-reveal="left">
          <p className="service-section-label">Get in touch</p>
          <h1 id="contact-title">Let’s Talk About <em>Your Business.</em></h1>
          <p>Tell us where you are and what you want to achieve. Together, let’s explore the right digital strategy for your business.</p>
        </header>
        <div className="contact-page-form" id="enquiry" data-reveal="right">
          <Suspense fallback={<p>Loading enquiry form…</p>}>
            <EnquiryForm />
          </Suspense>
          <noscript><p>Call <a href={company.phoneHref}>{company.phone}</a> or email <a href={'mailto:' + company.email}>{company.email}</a> to request a call.</p></noscript>
        </div>
      </div>
    </section>

    <section className="contact-office" aria-labelledby="office-title">
      <div className="story-container contact-office-grid">
        <header>
          <h2 id="office-title">Let’s Connect.</h2>
          <p>Based in Chennai. Working with businesses across India.</p>
        </header>
        <div className="contact-office-card contact-page-methods">
          <dl>
            <div><dt>Call Us</dt><dd><a data-contact-method="phone" href={company.phoneHref}>{company.phone}</a></dd></div>
            <div><dt>Email Us</dt><dd><a data-contact-method="email" href={'mailto:' + company.email}>{company.email}</a></dd></div>
            <div><dt>Visit Us</dt><dd><OfficeAddress /><Directions /></dd></div>
          </dl>
          <a className="pill primary" data-contact-method="whatsapp" href="https://wa.me/919363288733" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <FrequentlyAsked items={questions} heading="Your Questions, Answered." label="Before we get started" showSupport={false} />
  </>;
}
