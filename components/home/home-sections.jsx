import Link from 'next/link';
import { services } from '../../content/services';

const serviceQuestions = {
  seo: 'Will customers find you when they search?',
  'social-media-marketing': 'Are your Meta ads reaching the right people?',
  'google-ads': 'Are you paying for searches that fit your offer?',
  'social-media-management': 'Can buyers tell what you offer from your profile?',
  'personal-branding': 'Do referrals know why they should contact you?',
  'web-development': 'Can mobile visitors find the next step?',
};

export function HomeServices({ enhanced = false }) {
  return (
    <section className={enhanced ? "home-services hp-services" : "home-services"} id="home-services" aria-labelledby="home-services-title">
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
              {enhanced && <p className="hp-service-question">{serviceQuestions[slug]}</p>}
              <p>{description}</p>
              <ul>
                {deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}
              </ul>
              <Link href={`/services/${slug}/`} aria-label={`Learn more about ${title}`}>
                Learn more <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

