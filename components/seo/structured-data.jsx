import { absolute, entryLastModified, iso } from '../../lib/seo';
import { company } from '../../content/company';

export function StructuredData({ value }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}

const organization = {
  '@type': 'Organization', '@id': absolute('/#organization'), name: company.name,
  url: absolute('/'), logo: absolute('/msdm-logo.png'), email: company.email, telephone: company.phone,
};

export function OrganizationSchema() {
  return <StructuredData value={{
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite', '@id': absolute('/#website'), url: absolute('/'),
        name: company.name, publisher: { '@id': organization['@id'] }, inLanguage: 'en-IN',
      },
    ],
  }} />;
}

export function BreadcrumbSchema({ items }) {
  return <StructuredData value={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...items].map(([name, path], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: absolute(path),
    })),
  }} />;
}

export function EntrySchema({ entry }) {
  return <>
    <BreadcrumbSchema items={[[entry.kind === 'blog' ? 'Blog' : 'Case studies', '/' + entry.kind + '/'], [entry.title, entry.href]]} />
    <StructuredData value={{
      '@context': 'https://schema.org', '@type': entry.kind === 'blog' ? 'BlogPosting' : 'Article',
      headline: entry.title, description: entry.description, image: entry.image && absolute(entry.image),
      mainEntityOfPage: absolute(entry.href), inLanguage: 'en-IN',
      author: entry.author && entry.author !== company.name ? { '@type': 'Person', name: entry.author } : organization,
      publisher: organization, datePublished: iso(entry.publishedAt), dateModified: entryLastModified(entry),
    }} />
  </>;
}

export function ServiceSchema({ service }) {
  const path = '/services/' + service.slug + '/';
  return <>
    <BreadcrumbSchema items={[[ 'Services', '/services/' ], [service.title, path]]} />
    <StructuredData value={{
      '@context': 'https://schema.org', '@type': 'Service', name: service.title, serviceType: service.title,
      description: service.description, url: absolute(path), provider: organization,
      areaServed: [{ '@type': 'City', name: 'Chennai' }, { '@type': 'Country', name: 'India' }],
    }} />
  </>;
}
