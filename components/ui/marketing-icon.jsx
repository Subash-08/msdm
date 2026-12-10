const paths = {
  aeo: 'M4 4h16v12h-8l-5 4v-4H4V4Zm4 5h8m-8 3h5',
  geo: 'M12 3H4v18h16v-8M8 9h4m-4 4h6m-6 4h8M18 2l1.5 4.5L24 8l-4.5 1.5L18 14l-1.5-4.5L12 8l4.5-1.5L18 2Z',
  'chatgpt-ads': 'M3 4h18v13H10l-5 4v-4H3V4Zm4 5h10m-10 4h6',
  seo: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5',
  'google-ads': 'M9 18 15 5a3 3 0 0 1 5.3 2.8l-6 11a3 3 0 0 1-5.3-2.8ZM7 13 4 18a3 3 0 0 0 5 3M12 10l-3-5a3 3 0 0 0-5 3l3 5',
  'social-media-marketing': 'M4 14V9l12-4v14L4 15H2v-5h2m3 6 2 5h4l-2-4m8-8 3-2m-3 6h3m-3 4 3 2',
  'social-media-management': 'M4 5h16v15H4V5Zm0 5h16M8 3v4m8-4v4M8 14h1m6 0h1m-8 3h1m6 0h1',
  'personal-branding': 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-3a6 6 0 0 1 9-5m6 0 1.5 3 3.5.5-2.5 2.4.6 3.5-3.1-1.6-3.1 1.6.6-3.5-2.5-2.4 3.5-.5 1.5-3Z',
  'web-development': 'M3 4h18v14H3V4Zm0 4h18M8 12l-2 2 2 2m8-4 2 2-2 2m-5-4-1 4M9 22h6m-3-4v4',
  Discover: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5',
  Plan: 'M8 5H5v17h14V5h-3M9 2h6v5H9V2ZM8 12l1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3',
  Launch: 'M14 4c3-2 7-2 7-2s0 4-2 7l-8 8-5-5 8-8Zm2 2h.01M7 10H3l-2 5 5-1m8 3-1 6 5-2v-5M3 18l-2 4 4-2',
  Improve: 'M3 20h4v-6H3v6Zm7 0h4V9h-4v11Zm7 0h4V4h-4v16ZM3 9l6-4 4 1 7-5m-4 0h4v4',
};

const platformImages = {
  'google-ads': '/platforms/google-ads.png',
  'social-media-marketing': '/platforms/meta.png',
};

export default function MarketingIcon({ name, className }) {
  if (platformImages[name]) {
    return <img className={[className, 'marketing-platform-logo', name === 'social-media-marketing' ? 'marketing-platform-meta' : ''].filter(Boolean).join(' ')} src={platformImages[name]} alt="" width={name === 'social-media-marketing' ? 2048 : 192} height={name === 'social-media-marketing' ? 883 : 192} loading="lazy" decoding="async" />;
  }
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
