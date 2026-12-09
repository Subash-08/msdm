import { company } from '../content/company';

const configured = process.env.SITE_URL;
export const siteUrl = configured ? new URL(configured).origin : 'http://localhost:3000';
export const indexable = Boolean(configured && siteUrl.startsWith('https://') && process.env.SITE_INDEXABLE === 'true');
export const absolute = path => new URL(path, siteUrl).href;

export function pageMeta({ title, description, path, image = '/social-card.png', alt = company.name, imageWidth, imageHeight, article = false, noindex = false, publishedAt, updatedAt }) {
  const name = title + ' | ' + company.name;
  const canonical = absolute(path);
  return {
    title: { absolute: name }, description,
    alternates: { canonical },
    robots: { index: indexable && !noindex, follow: true },
    openGraph: {
      type: article ? 'article' : 'website', title: name, description,
      siteName: company.name, locale: 'en_IN',
      url: canonical,
      images: [{ url: absolute(image), alt, ...(imageWidth && imageHeight && { width: imageWidth, height: imageHeight }) }],
      ...(article && { publishedTime: iso(publishedAt), modifiedTime: iso(updatedAt) }),
    },
    twitter: { card: 'summary_large_image', title: name, description, images: [{ url: absolute(image), alt }] },
  };
}

export function iso(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function entryLastModified(entry) {
  return iso(entry.contentUpdatedAt) || iso(entry.updatedAt) || iso(entry.publishedAt);
}

export function entryMeta(entry) {
  return pageMeta({
    title: entry.seoTitle || entry.title, description: entry.seoDescription || entry.description,
    path: entry.href, image: entry.image || undefined, alt: entry.alt || entry.title,
    imageWidth: entry.imageWidth, imageHeight: entry.imageHeight,
    article: true, noindex: entry.noindex || entry.sample,
    publishedAt: entry.publishedAt, updatedAt: entryLastModified(entry),
  });
}
