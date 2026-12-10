import Link from 'next/link';
import { company } from '../../content/company';

export default function HomeAbout() {
  return (
    <section className="home-about" aria-labelledby="home-about-title">
      <div className="home-story-width home-about-layout">
        <div className="home-about-copy" data-stagger>
          <p className="home-about-label" data-reveal="text">Who we are</p>
          <h2 id="home-about-title" data-reveal="text">
            A digital partner<br />based in <em>Chennai.</em>
          </h2>
          <p data-reveal="text">
            {company.name} helps startups, local businesses and established brands across India get found and turn that attention into enquiries.
          </p>
          <p data-reveal="text">
            We bring paid ads, search, content and websites into one plan. AI supports research and analysis, and our team sets the strategy and reviews what goes live.
          </p>
          <Link className="home-about-link" href="/about/" data-reveal="up">
            Meet MS Digital Media <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure className="home-about-figure" data-stagger>
          <div className="home-about-photo" data-reveal="image">
            <img src="/insight-2.webp" alt="Two people reviewing campaign plans together" width="640" height="480" loading="lazy" />
          </div>
          <figcaption data-reveal="up">
            <img src="/msdm-icon.png" alt="" width="156" height="177" loading="lazy" />
            <span><strong>{company.location}</strong>Founded in {company.founded}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
