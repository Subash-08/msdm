'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { services } from '../../content/services';
import { submitEnquiry } from './actions';

const serviceOrder = ['seo', 'social-media-marketing', 'google-ads', 'social-media-management', 'personal-branding', 'web-development', 'chatgpt-ads'];
const options = serviceOrder.map(key => {
  const { slug, title, enquiry } = services.find(service => service.slug === key);
  return enquiry || { value: slug, label: slug === 'seo' ? 'SEO, AEO & GEO' : title };
});

export default function EnquiryForm() {
  const params = useSearchParams();
  const selection = options.find(option => option.value === params.get('service'))?.value || '';
  const requestId = useRef(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus({ pending: true });
    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      requestId.current ??= crypto.randomUUID();
      let landing = {};
      try { landing = JSON.parse(sessionStorage.getItem('msdm-enquiry-source') || '{}') || {}; } catch {}
      const result = await submitEnquiry({
        ...data,
        consent: data.consent || '',
        id: requestId.current,
        landingPage: landing.path || '/contact/',
        utmSource: (params.get('utm_source') || landing.source || '').slice(0, 100),
        utmMedium: (params.get('utm_medium') || landing.medium || '').slice(0, 100),
        utmCampaign: (params.get('utm_campaign') || landing.campaign || '').slice(0, 100),
      });
      setStatus(result);
      if (result.ok) window.dispatchEvent(new CustomEvent('msdm:enquiry-submitted'));
    } catch {
      setStatus({ error: 'We couldn’t send your enquiry. Try again or contact us directly.' });
    } finally {
      submitting.current = false;
    }
  }

  if (status.ok) return <div className="contact-confirmation" role="status">
    <h2>Thank You for Reaching Out.</h2>
    <p>We’ve received your enquiry. Our team will review it and get in touch to discuss the next steps.</p>
    <Link className="pill primary" href="/">Back to Homepage</Link>
  </div>;

  return <form method="post" onSubmit={handleSubmit} aria-busy={status.pending || undefined}>
    <h2>Book a Free Discovery Call</h2>
    <div className="fields">
      <label>Full Name <span aria-hidden="true">*</span><input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label>Business Name<input name="business" maxLength={120} autoComplete="organization" /></label>
      <label>Phone Number <span aria-hidden="true">*</span><input name="phone" type="tel" required maxLength={30} inputMode="tel" autoComplete="tel" /></label>
      <label>Email Address<input name="email" type="email" maxLength={160} autoComplete="email" /></label>
    </div>
    <label>Select Service
      <select id="interest" name="service" key={selection} defaultValue={selection}>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        <option value="">Help Me Choose</option>
      </select>
    </label>
    <label>What would you like to achieve?<textarea name="message" rows={3} maxLength={1200} /></label>
    <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="contact-consent">
      <input id="contact-consent" name="consent" type="checkbox" value="yes" required aria-describedby="contact-policy" />
      <div><label htmlFor="contact-consent">I agree to be contacted about this enquiry.</label><Link id="contact-policy" href="/privacy-policy/">Read our privacy policy</Link></div>
    </div>
    {status.error && <p className="contact-error" role="alert">{status.error}</p>}
    <button className="pill primary" disabled={status.pending} type="submit">{status.pending ? 'Sending your enquiry…' : <>Request a Free Discovery Call <span aria-hidden="true">↗</span></>}</button>
    <p className="note">No obligation. Just a conversation about your business.</p>
  </form>;
}
