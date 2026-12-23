import Link from 'next/link';
import { ServiceSchema } from '../seo/structured-data';
import { services } from '../../content/services';
import { serviceHeroes } from '../../content/service-heroes';
import { company } from '../../content/company';

export default function ServiceHero({ slug, actionHref = '#service-details', actionLabel, primaryHref, primaryLabel }) {
  const service = services.find(item => item.slug === slug);
  const copy = serviceHeroes[slug];
  const highlights = copy.highlights || service.deliverables;
  const mobileImage = copy.mobileImage;
  const heroClass = [
    'growth-panel service-hero',
    mobileImage && 'service-hero--responsive-art',
    copy.fitDesktopArt && 'service-hero--fit-desktop-art',
    (copy.image?.includes('-hero-2026.webp') || copy.image?.includes('-hero-generated.webp')) && 'service-hero--photo-art',
  ].filter(Boolean).join(' ');
  const photo = <img className="growth-photo" src={copy.image || `/services/${slug}.webp`} alt="" width={copy.imageWidth || 1536} height={copy.imageHeight || 1024} fetchPriority="high" decoding="async" />;
  return (
    <section className={heroClass} data-art-theme={copy.artTheme} aria-labelledby="service-title">
      <div className="growth-visual">
        {mobileImage ? (
          <picture className="service-hero-art">
            <source media="(max-width: 900px)" srcSet={mobileImage.src} width={mobileImage.width} height={mobileImage.height} />
            {photo}
          </picture>
        ) : photo}
        <div className="growth-copy">
          <p className="service-breadcrumb"><Link href="/services/">Services</Link><span aria-hidden="true">/</span>{service.title}</p>
          {copy.eyebrow && <p className="service-hero-eyebrow">{copy.eyebrow}</p>}
          <h1 id="service-title" className="growth-title"><span>{copy.opening}</span>{' '}<span>{copy.heading}</span></h1>
          <div className="growth-actions">
            <Link className="growth-button" href={primaryHref || `/contact/?service=${slug}#enquiry`}>{primaryLabel || company.discoveryCta} <span aria-hidden="true">↗</span></Link>
            <p>{copy.description}</p>
          </div>
        </div>
        {copy.artTheme === 'light' && <div className="service-hero-trim" aria-hidden="true" />}
      </div>
      <div className="growth-strip" data-stagger>
        <div className="growth-card growth-assessment" data-reveal="up">
          <h2>{copy.start}</h2><a href={actionHref}>{actionLabel || copy.action} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="growth-card growth-features" data-reveal="up" role="group" aria-label={`${service.title} highlights`}>
          <div className="growth-slides" aria-live="off">
            {highlights.map((item, index) => (
              <div className="growth-slide" hidden={index !== 0} key={item}>
                <span className="growth-icon" aria-hidden="true">{service.icon}</span><a href="#service-details">{item}</a>
              </div>
            ))}
          </div>
          <div className="growth-controls" hidden={true}>
            <div className="growth-indicators" role="group" aria-label="Choose a service highlight">
              {highlights.map((item, index) => <button type="button" key={item} aria-label={item} aria-pressed={index === 0} />)}
            </div>
            <button type="button" className="growth-rotation" aria-label="Pause service highlights">Ⅱ</button>
          </div>
        </div>
        <div className="growth-card growth-local" data-reveal="up">
          <Link className="growth-logo" href="/about/" aria-label="About MS Digital Media"><img src="/msdm-icon.png" alt="" width="156" height="177" loading="lazy" /></Link>
          <div><h2>Chennai</h2><p>{company.reach}.</p><a href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a></div>
        </div>
      </div>
      <ServiceSchema service={{ ...service, description: copy.description }} />
    </section>
  );
}
