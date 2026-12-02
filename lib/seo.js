import { company } from '../content/company';

const configured = process.env.SITE_URL;
export const siteUrl = configured ? new URL(configured).origin : 'http://localhost:3000';
export const indexable = Boolean(configured && siteUrl.startsWith('https://') && process.env.SITE_INDEXABLE === 'true');
export const absolute = path => new URL(path, siteUrl).href;

export function pageMeta({ title, description, path, image = '/social-card.png', alt = company.name, article = false, noindex = false, publishedAt, updatedAt }) {
  const name = title + ' | ' + company.name;
  return {
    title: { absolute: name }, description,
    alternates: configured ? { canonical: absolute(path) } : undefined,
    robots: { index: indexable && !noindex, follow: true },
    openGraph: {
      type: article ? 'article' : 'website', title: name, description,
      siteName: company.name, locale: 'en_IN',
      url: configured ? absolute(path) : undefined,
      images: [{ url: absolute(image), alt }],
      ...(article && { publishedTime: iso(publishedAt), modifiedTime: iso(updatedAt) }),
    },
    twitter: { card: 'summary_large_image', title: name, description, images: [{ url: absolute(image), alt }] },
  };
}

export function iso(value) { return value ? new Date(value).toISOString() : undefined; }

export function entryMeta(entry) {
  return pageMeta({
    title: entry.seoTitle || entry.title, description: entry.seoDescription || entry.description,
    path: entry.href, image: entry.image || undefined, alt: entry.alt || entry.title,
    article: true, noindex: entry.noindex || entry.sample,
    publishedAt: entry.publishedAt, updatedAt: entry.updatedAt,
  });
}
