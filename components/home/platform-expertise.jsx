import Link from 'next/link';

const platforms = [
  { name: 'Google Ads', service: 'google-ads', icon: 'google-ads.png', description: 'Reach customers actively searching for your products and services.', action: 'Google Ads Management' },
  { name: 'Meta Ads', service: 'social-media-marketing', icon: 'meta-mark.webp', description: 'Reach new audiences and generate business opportunities through Facebook and Instagram.', action: 'Social Media Marketing' },
  { name: 'ChatGPT Ads', service: 'chatgpt-ads', icon: 'chatgpt-mark.webp', status: 'Emerging Opportunity', description: 'Prepare for new advertising opportunities through AI-powered conversations.', action: 'Explore AI Advertising' },
];

export default function PlatformExpertise() {
  return <section className="hp-platforms hp-band" aria-labelledby="hp-platforms-title">
    <div className="hp-width">
      <header data-stagger><p className="hp-label" data-reveal="text">Performance Marketing</p><h2 id="hp-platforms-title" data-reveal="text">Be Where Your Customers Are.</h2></header>
      <div className="hp-platform-grid" data-stagger>{platforms.map(platform =>
        <Link key={platform.service} href={'/services/' + platform.service + '/'} data-reveal="up">
          <div className="hp-platform-brand">
            <img src={'/platforms/' + platform.icon} width="72" height="72" alt="" loading="lazy" />
            <h3>{platform.name}</h3>
          </div>
          {platform.status && <span className="hp-platform-status">{platform.status}</span>}
          <p>{platform.description}</p>
          <span className="hp-platform-action">{platform.action}<span aria-hidden="true">↗</span></span>
        </Link>
      )}</div>
    </div>
  </section>;
}
