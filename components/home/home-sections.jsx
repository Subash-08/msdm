import { services } from '../../content/services';

export function HomeServices() {
  return (
    <section className="home-services" id="home-services" aria-labelledby="home-services-title">
      <div className="home-editorial-container">
        <header className="home-services-heading" data-stagger>
          <p className="home-section-label" data-reveal="text">Services</p>
          <h2 id="home-services-title" data-reveal="text">Digital marketing<br />for growing businesses</h2>
        </header>
        <div className="home-service-grid" data-stagger>
          {services.map(({ slug, title, icon, featured, description, deliverables }) => (
            <article data-reveal="up" key={slug} className={featured ? 'home-service-card featured' : 'home-service-card'}>
              {featured && <span className="home-service-badge">Featured service</span>}
              <span className="home-service-icon" aria-hidden="true">{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}
              </ul>
              <a href={`/services/${slug}/`} aria-label={`Learn more about ${title}`}>
                Learn more <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

