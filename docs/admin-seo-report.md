# MSDM admin and SEO change report

## Editorial admin

The admin workspace uses Auth.js credentials and a MongoDB Atlas database. Use it to create, edit, publish, unpublish and archive blog articles or case studies. The original public URLs are preserved. The bootstrap command imports the three existing articles and three clearly labelled sample cases without overwriting later edits.

The editor supports a stable slug, heading, summary, category, status, cover image and alt text, SEO title and description, plus a noindex option. Articles support section headings, body copy and a byline. Case studies support the project name, scope, objective, related service, challenge, approach, steps, deliverables and results or measurement plan. The cover also supplies social previews.

Admin accounts use scrypt password hashes, session expiry, database-backed login throttling and a fresh admin account check on protected reads and writes. Auth.js and Next.js handle their respective sign-in and form origin protections. Uploads are size-limited, decoded and re-encoded on the server before Cloudinary upload. Cloudinary delivery URLs are public by design. Use public-safe artwork for drafts and published entries. Archiving retains the entry so it can be restored.

## SEO and brief decisions

- Added distinct canonical metadata, Open Graph cards, X/Twitter cards, a transparent favicon, robots.txt and a sitemap driven by published content. Added organization, article, service and breadcrumb structured data where relevant.
- Preserved blog and case URLs and added redirects for earlier service paths. Drafts and archived entries are excluded from public routes. Fictional samples remain labelled and excluded from the sitemap and indexing.
- Added Google Search Ads management as a separate service. Used the supplied About, Web Development, Personal Branding and social media briefs to clarify page copy and metadata. Retained the site's branding and call-to-action wording. The example scenarios remain illustrative. Confirm Google Ads management, tracking and reporting scope before production, along with any unverified promises about filming, inbox handling, profile implementation or post-launch support.
- Public content renders as HTML. Production robots rules allow OAI-SearchBot. Google AI Overviews use the same eligibility foundations as Google Search. Site changes do not guarantee indexing, ranking or inclusion in AI answers.
- See [the SEO specialist role](seo-agent.md) for repeatable audits and how to assess new copy.

## Set up and launch

1. Use a Node.js host that supports Next.js server routes, server actions and dynamic rendering. The earlier static Sites deployment cannot run this admin or the dynamic publishing flow.
2. Copy `.env.example` to `.env.local` for development. Set the Atlas URI and database name, the three server-side Cloudinary credentials or CLOUDINARY_URL, a cryptographically random AUTH_SECRET, and an AUTH_URL matching the host. Store production values in the hosting provider's secret settings.
3. Create an application-specific Atlas user with read/write access to the MSDM database and configure the network allowlist for the host. Enable backups and enable the host's additional rate controls for the login endpoint if available.
4. Run `npm run admin:create -- admin@example.com` from a private terminal using the real admin email. Save the one-time generated password securely. The `--reset-password` flag rotates the password and invalidates earlier admin sessions. To choose a password directly in a script, edit the Git-ignored `scripts/admin.local.mjs` and run `node scripts/admin.local.mjs`. After successful setup, clear the password value from that file. Visit `/admin/`, test login and test a draft upload, publication, archival and restoration in a nonproduction database.
5. Confirm the official HTTPS origin and set it as SITE_URL. Set SITE_INDEXABLE=true on the production deployment only. Verify public HTML, headers, canonical URLs, redirects, social previews and that admin paths are absent from the sitemap.
6. Verify the domain in Google Search Console using DNS. Submit the canonical sitemap, inspect the home page, important services and one newly published article, and request indexing for priority URLs as needed. Use the Page Indexing and Performance reports to confirm what Google discovers and indexes. Validate structured data with Google's Rich Results Test and Schema.org Validator. Confirm the Google Business Profile and published business information match.
7. Recheck production after launch. The sitemap updates with publishing changes. Search Console and Google determine crawling and indexing. The Google Indexing API is scoped to job and livestream pages.

[Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [Auth.js credentials](https://authjs.dev/getting-started/authentication/credentials) · [Atlas connection setup](https://www.mongodb.com/docs/atlas/driver-connection/) · [Cloudinary uploads](https://cloudinary.com/documentation/node_image_and_video_upload)

## Local verification

The production build and dependency audit passed. An HTTP test using an isolated canonical origin checked core public routes, original article paths, Google Ads, unknown-slug 404s, legacy redirects, admin sign-in gating, noindex headers, the favicon, article and service schema, social metadata and sitemap exclusions. The Google Ads hero reuses the existing search-themed artwork.

Atlas, authenticated editor saves and Cloudinary uploads still need a live account test. Production deployment, DNS, Search Console verification and indexing still need the production owner and hosting credentials. Keep indexing disabled until the production hostname and service scope are confirmed.

## December 7 service content additions

All six services now have a service-specific introduction and three use cases, a discovery preparation checklist, scope expectations and two descriptive related-service comparisons. Content is stored once in content/service-guides.js and rendered server-side by components/services/service-guides.jsx. The SEO specialist reviewed intent, factual claims and service distinctions. New sections use the existing motion handbook and responsive layouts.

Hero text spans have explicit whitespace. SEO overview cards use H3 headings beneath their section H2. Service structured data now includes Chennai and India, consistent with the published company reach. Existing unique metadata, FAQs, sample labels and enquiry destinations are retained.

Local checks found SITE_URL unset and indexing disabled. Before production indexing, confirm the live HTTPS origin, set SITE_URL and SITE_INDEXABLE=true in hosting, verify self-canonicals and the sitemap, and inspect service URLs in Search Console. No Search Console query data or keyword-volume research was provided, so search demand and ranking outcomes remain unverified.

The reference SEO and social marketing pages informed the section structure. MSDM's descriptions and scope informed the copy. Real outcome figures, prices, response-time promises, awards and partner credentials require supporting evidence before publication.

Google Ads and Meta platform cards describe services currently offered. The owner supplied partner-style images but has not supplied a company verification profile or official badge snippet. Company partner status and badge eligibility remain unconfirmed. Google website badges require the official snippet and earned company status. Individual certifications need accurate attribution and verification links. Meta credential naming and usage should follow the company's current programme approval.

[Google helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), [Google badge usage](https://support.google.com/google-ads/answer/9028798?hl=en), [Meta partner policies](https://business.facebook.com/business/marketing-partners/become-a-partner/fmp-product-policies).

Verification for these additions passed the production build, six-route content completeness and related-service checks, and rendered desktop/mobile inspection. Each service route had one H1, unique title and description, Service and BreadcrumbList JSON-LD, three new use cases, three preparation inputs and two related-service comparisons. All six service pages had no mobile horizontal overflow. The discovery link correctly preselected web-development in the enquiry form. The homepage had six service circles, four workflow cards directly below the map and two platform cards. A 390px viewport check confirmed no horizontal scrolling after constraining the partnership visual.
