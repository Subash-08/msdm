# SEO and content research notes

Reviewed 23 December 2026. No Search Console, analytics, keyword-volume or live campaign-account data was supplied.

## Audit of existing implementation

- Service routes are server components. Shared pageMeta already supplies unique titles/descriptions, self canonicals, Open Graph and Twitter cards. Root metadataBase and local font packages already exist. No unnecessary client-page migration was needed.
- Local rendered /services/seo/, /services/google-ads/ and /services/chatgpt-ads/ returned HTTP 200, one H1 each, four JSON-LD scripts each and self canonicals on localhost. Local robots metadata is noindex, follow. This is expected for preview.
- /robots.txt and /sitemap.xml returned HTTP 200. Local development sitemap includes service routes. Published CMS entries are filtered for sample/noindex status. Production indexing requires the owner to verify a real HTTPS SITE_URL and SITE_INDEXABLE=true in deployment. No production settings were changed.
- Service and breadcrumb schema are already shared. FAQ output follows visible questions. No Product or HowTo markup added to service pages. Adding irrelevant schema would not help.
- Existing raster images have declared dimensions and service hero uses fetchPriority=high and responsive picture sources. Converting all images to Next Image is not automatically necessary or sufficient for Core Web Vitals. Field LCP/INP/CLS have not been measured.
- Keep admin noindex accessible to crawlers rather than blocking it before the noindex can be read. Existing robots disallows /api/.
- Existing layout, auth, CMS and database logic were preserved.

## Changes and buyer intent

| Primary route | Buyer need | Content and links |
| --- | --- | --- |
| /services/google-ads/ | Help planning and running Google Search campaigns | Plain comparison with ChatGPT, clear Google Search focus, related SEO, landing-page development and ChatGPT readiness links |
| /services/chatgpt-ads/ | Understand ChatGPT advertising and preparation | ChatGPT appears first in comparison, readable FAQ, verified India guidance, Business Hub profile/agent section, official source links, SEO and landing-page support |
| /services/seo/ | Organic and local discovery | Google Business Profile section, practical profile tasks and eligibility caveat, clearer GEO/AEO descriptions, source links |

Keep Google Search management, ChatGPT readiness and organic SEO as distinct offers. MSDM's existing ChatGPT service remains readiness support until the owner confirms actual campaign management is offered. The visible Business Hub information describes the platform rather than claiming MSDM has already managed customer agents.

## Three competitor pages

The following are public-page observations, not verified outcomes or rankings.

- Digiman, “Best & Top ChatGPT Ads Agency”. Extensive location/service/pricing/FAQ hubs and account-ownership messaging. It advertises full campaign management and self-reported credentials. MSDM should explain its actual scope and give specific next steps instead of copying broad superlatives or adding many location pages. https://www.digimanmarketing.com/chatgpt-ads-agency/
- Saijith, “ChatGPT Ads Services in Chennai”. Explains placement, privacy, setup and comparison with other channels. Uses illustrative imagery, an extensive service breakdown and self-reported experience. MSDM's useful distinction is making readiness, paid placements, business profiles and organic mentions easy to tell apart. https://saijith.in/chatgpt-ads-services-in-chennai/
- Hubble Media, “Google Ads & Meta Ads Agency in Chennai and Coimbatore”. Pairs services with industry uses, tracking, reporting and FAQs. Its response-time and partner claims are self-reported. MSDM should describe enquiry quality and landing-page needs without inventing response guarantees or accreditations. https://hubblemedia.in/services/paid-advertising

Search was used for commercial intent and competing page structure. Search volumes, stable rankings and traffic cannot be inferred from this review.

## Verified official sources

- OpenAI country list explicitly includes India. Self-service qualification applies to the advertising/billed legal entity. https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country
- OpenAI advertiser FAQ describes Ads Manager Beta and changing capabilities. https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers
- OpenAI separates sponsored placements from answers and does not give advertisers control over responses. https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt
- Business Hub setup source for profile and agent content. Availability and verification must be checked within the business's own account. https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt
- Google local ranking guidance for the Business Profile section. https://support.google.com/business/answer/7091
- Google AI search guidance for SEO/AEO/GEO. https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google's link guidance supports crawlable descriptive links. Contextual internal links help discovery and understanding, but cannot guarantee indexing or ranking. Keep a small number of external citations when they substantiate changing claims. Removing external sources has no inherent SEO benefit. https://developers.google.com/search/docs/crawling-indexing/links-crawlable

## Owner checks before publication

1. Confirm which services MSDM actually delivers, particularly Business Hub setup and ChatGPT campaign management.
2. Check eligibility and available profile/agent features in the actual OpenAI account. Account screenshots do not establish availability for every business.
3. Confirm all client permissions and confidentiality decisions across pages, case studies, screenshots and media downloads.
4. On production inspect the final origin, canonical, robots and sitemap. Preview noindex must not be mistaken for production eligibility.
5. Check updated pages on mobile and desktop, keyboard navigation, visible FAQ/schema agreement and related links.
6. Run npm run build, then Lighthouse and Google Rich Results Test against the deployed pages. Use Search Console URL Inspection for indexing diagnosis, rather than assuming content changes cause indexing.
