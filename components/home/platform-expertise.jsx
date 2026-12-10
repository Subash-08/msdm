import Link from 'next/link';
import MarketingIcon from '../ui/marketing-icon';

const platforms = [
  { name: 'Google Ads', service: 'google-ads', description: 'Reach people searching for the services you offer in the areas you serve.', action: 'Google Ads management' },
  { name: 'Meta ads', service: 'social-media-marketing', description: 'Reach the right audience with paid social campaigns built around a clear offer.', action: 'Facebook & Instagram campaigns' },
];

export default function PlatformExpertise() {
  return <section className="hp-platforms hp-band" aria-labelledby="hp-platforms-title">
    <div className="hp-width">
      <header data-stagger><p className="hp-label" data-reveal="text">Advertising platforms</p><h2 id="hp-platforms-title" data-reveal="text">Platforms we work with</h2></header>
      <div className="hp-platform-grid" data-stagger>{platforms.map(platform =>
        <Link key={platform.service} href={'/services/' + platform.service + '/'} data-reveal="up">
          <div className="hp-platform-brand"><MarketingIcon name={platform.service} /><h3>{platform.name}</h3></div>
          <p>{platform.description}</p>
          <span className="hp-platform-action">{platform.action}<span aria-hidden="true">↗</span></span>
        </Link>
      )}</div>
    </div>
  </section>;
}
