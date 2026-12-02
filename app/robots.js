import { absolute, indexable } from '../lib/seo';

export default function robots() {
  return indexable
    ? { rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }, { userAgent: 'OAI-SearchBot', allow: '/', disallow: '/api/' }], sitemap: absolute('/sitemap.xml') }
    : { rules: { userAgent: '*', allow: '/', disallow: '/api/' } };
}
