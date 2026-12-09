import { absolute, indexable } from '../lib/seo';

export default function robots() {
  // Let crawlers read noindex on preview, admin and sample pages.
  const publicRules = { allow: '/', disallow: '/api/' };
  return {
    rules: indexable
      ? [{ userAgent: '*', ...publicRules }, { userAgent: 'OAI-SearchBot', ...publicRules }]
      : { userAgent: '*', ...publicRules },
    ...(indexable && { sitemap: absolute('/sitemap.xml') }),
  };
}
