import Link from 'next/link';
import { company } from '../../content/company';
import { services } from '../../content/services';
import { servicePlans } from '../../content/service-plans';
import '../../styles/partnership.css';

const reviewSignals = {
  "seo": [
    "Search visibility",
    "Website actions",
    "Relevant enquiries"
  ],
  "social-media-marketing": [
    "Campaign spend",
    "Enquiry sources",
    "Sales-team feedback"
  ],
  "social-media-management": [
    "Content performance",
    "Profile activity",
    "Customer questions"
  ],
  "personal-branding": [
    "Profile visibility",
    "Relevant conversations",
    "Content response"
  ],
  "web-development": [
    "Mobile usability",
    "Contact actions",
    "Customer journeys"
  ],
  "google-ads": [
    "Search terms",
    "Campaign costs",
    "Enquiry quality"
  ]
};

export default function ServiceReview({ slug }) {
  const service = services.find(item => item.slug === slug);
  const plan = servicePlans[slug];
  const review = plan?.process.at(-1);
  return <section className="service-review" aria-labelledby="service-review-title">
    <div className="partnership-inner service-review-layout">
      <div className="service-review-copy" data-stagger>
        <p className="service-review-label" data-reveal="text">{service.title}</p>
        <h2 id="service-review-title" data-reveal="text">What we review together</h2>
        <p data-reveal="text">{review ? review[1] : 'Review search terms and recorded actions, then use sales feedback to decide what to adjust.'}</p>
        <Link href={'/contact/?service=' + slug} className="service-review-link" data-reveal="up">{company.discoveryCta}<span aria-hidden="true">↗</span></Link>
      </div>
      <div className="service-review-board" data-stagger>
        <header data-reveal="text"><span>Review priorities</span><span className="service-review-mark" aria-hidden="true">↗</span></header>
        <ol>{reviewSignals[slug].map((signal,index) => <li key={signal} data-reveal="up"><span aria-hidden="true">{String(index + 1).padStart(2,'0')}</span><strong>{signal}</strong><span aria-hidden="true">✓</span></li>)}</ol>
        <p data-reveal="text">{plan ? plan.checkpoint : 'We discuss the management scope and the budget paid to Google separately before work starts.'}</p>
      </div>
    </div>
  </section>;
}
