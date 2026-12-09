import MarketingIcon from '../ui/marketing-icon';
import { company } from '../../content/company';
import { services } from '../../content/services';
import '../../styles/service-map.css';

// AEO and GEO are SEO capabilities, not separate service routes.
const homepageServices = [
  ...services,
  { slug: 'aeo', title: 'AEO', navDescription: 'Answer engine optimisation', href: '/services/seo/#aeo' },
  { slug: 'geo', title: 'GEO', navDescription: 'Generative engine optimisation', href: '/services/seo/#geo' },
];

export function ServiceMap() {
  return <section className="service-map" aria-labelledby="service-map-title">
    <div className="service-map-inner">
      <header data-stagger>
        <p className="service-map-label" data-reveal="text">Explore our services</p>
        <h2 id="service-map-title" data-reveal="text">Paid campaigns, search and content together under one plan.</h2>
        <a className="service-map-cta" href="/contact/" data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></a>
      </header>
      <div className="service-map-links" data-stagger>{homepageServices.map((service, index) =>
        <a className={[1, 3, 4, 6].includes(index) ? 'service-map-light' : undefined} key={service.slug} href={service.href || '/services/' + service.slug + '/'} data-reveal="up">
          <MarketingIcon className="service-map-icon" name={service.slug} />
          <strong>{service.title}</strong>
          <span className="service-map-caption">{service.navDescription}</span>
        </a>
      )}</div>
    </div>
  </section>;
}

export function ServiceScope({ slug }) {
  const service = services.find(item => item.slug === slug);
  if (!service) return null;
  return <section className="service-scope" aria-labelledby="service-scope-title">
    <div className="service-map-inner">
      <figure className="service-scope-visual" data-reveal="image">
        <img src={slug === 'google-ads' ? '/growth-workspace.webp' : '/services/' + slug + '.webp'} alt="" width={slug === 'google-ads' ? 1681 : 1536} height={slug === 'google-ads' ? 935 : 1024} loading="lazy" decoding="async" />
      </figure>
      <div className="service-scope-copy" data-stagger>
        <p className="service-map-label" data-reveal="text">Project scope</p>
        <h2 id="service-scope-title" data-reveal="text">{service.description}</h2>
        <ol>{service.deliverables.map((item, index) => <li key={item} data-reveal="up"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{item}</h3></li>)}</ol>
        <a className="service-scope-cta" href={'/contact/?service=' + slug} data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}

export function ConnectedServices({ slug }) {
  return <section className="connected-services" aria-labelledby="connected-services-title">
    <div className="connected-services-inner">
      <h2 id="connected-services-title" data-reveal="text">Explore more services</h2>
      <div data-stagger>{services.filter(service => service.slug !== slug).map(service =>
        <a href={'/services/' + service.slug + '/'} key={service.slug} data-reveal="up">
          <span>{service.title}</span><span aria-hidden="true">↗</span>
        </a>
      )}</div>
    </div>
  </section>;
}
