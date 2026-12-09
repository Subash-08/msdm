import { pageMeta } from '../../lib/seo';
import { FrequentlyAsked } from '../../components/home/closing-sections';
import { company } from '../../content/company';
import { services } from '../../content/services';
import { BreadcrumbSchema } from '../../components/seo/structured-data';

export const metadata = pageMeta({ path: '/contact/', title: 'Contact Our Chennai Digital Marketing Team', description: 'Request a free discovery call with MS Digital Media about advertising, search, social media or your website. Reach our Chennai team by phone, email or WhatsApp.' });

export default function Page() {
  return (
    <>
<BreadcrumbSchema items={[[ 'Contact', '/contact/' ]]} />
<section id="contact" className="dark contact"><div className="wrap"><div className="section-label reveal">GET IN TOUCH</div><div className="contact-grid"><div data-reveal="left"><h1>Tell us about<br /><em>your business.</em></h1><p>Tell us what you’d like to achieve. We’ll use the free discovery call to explore the right next step for your business.</p><a className="pill primary" href={company.whatsapp} target="_blank" rel="noopener">Chat on WhatsApp <b>↗</b></a><div className="contact-links"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><address>{company.address[0]}<br />{company.address[1]}</address></div></div>
<form id="enquiry" data-reveal="right"><h3>Request a free discovery call</h3><div className="fields"><label>Name<input name="name" required={true} autoComplete="name" maxLength="100" placeholder="Your name" /></label><label>Email<input name="email" type="email" required={true} autoComplete="email" maxLength="160" placeholder="you@company.com" /></label></div><label>What are you interested in?<select name="interest" id="interest"><option value="">Help me choose</option>{services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}</select></label><label>What would you like to achieve?<textarea name="message" required={true} rows="4" maxLength="1200" placeholder="Tell us a little about your business and goals."></textarea></label><button className="pill primary" type="submit">Open email draft <b>↗</b></button><p className="note" id="form-note" aria-live="polite">Opens your email app with your enquiry ready to send.</p><noscript><p>Email us directly at <a href={`mailto:${company.email}`}>{company.email}</a> to request a call.</p></noscript></form></div></div></section>
<FrequentlyAsked />
    </>
  );
}
