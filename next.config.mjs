const legacyServices = {
  '/socialmediamarketing': '/services/social-media-marketing/',
  '/seo': '/services/seo/',
  '/SocialMediaManagement': '/services/social-media-management/',
  '/PersonalBranding': '/services/personal-branding/',
  '/WebDevelopement': '/services/web-development/',
  '/CopyWriting': '/services/',
  '/services/copy-writing': '/services/',
};

export default {
  trailingSlash: true,
  agentRules: false,
  experimental: { cpus: 1, serverActions: { bodySizeLimit: '4mb' } },
  async redirects() {
    return [
      ...Object.entries(legacyServices).map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: '/contactUs', destination: '/contact/', permanent: true },
      { source: '/industries', destination: '/#industry-insights', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ] },
      { source: '/admin/:path*', headers: [
        { key: 'Cache-Control', value: 'private, no-store' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
      ] },
    ];
  },
};
