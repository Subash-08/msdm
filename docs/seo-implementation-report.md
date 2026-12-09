# MSDM search implementation report

Reviewed 9 December 2026. The supplied brief proposes a more focused SEO page for Chennai buyers and businesses across India, with six service areas, a four-step process, SEO/AEO/GEO definitions, approved client evidence, FAQs and a discovery call. The design notes, keyword table and 7C framework are editorial inputs.

## Competitor comparison

| Public competitor page | Observed approach | MSDM decision |
| --- | --- | --- |
| [Pixel Studios](https://www.pixel-studios.com/digital-marketing/seo-service-company) | Positions around Chennai SEO and explains audits, technical work, content and measurement. | Lead with Chennai SEO intent. Explain scope through concrete deliverables and measures. |
| [RankRaze](https://rankraze.com/case-studies/irqs-case-study) | Names a client and describes work, time windows and self-reported channel outcomes. | Publish outcomes with approved sources, scope and dates when available. |
| [echoVME](https://echovme.in/seo-case-study-for-wink-salon/) | Uses a named local case with practical site, local search and content changes. | Connect the service to customer actions and explain what changed in each verified case. |

This comparison uses public page content. Keyword volume, competitor rankings, traffic and conversions require independent data.

## Changes

- The SEO page keeps its hero and interactive priorities. Six service areas, four business contexts, the SEO/AEO/GEO section, the existing process accordion, FAQs, measurement criteria and related services answer buyer questions in one place. The repeated scope, consultation preparation and sample café story are removed from this route.
- The title targets **SEO Company in Chennai**. Supporting intent covers audit, technical, local and on-page SEO, content strategy, off-page review, AEO and GEO. Homepage links go directly to the AEO and GEO sections. The discovery call opens the SEO enquiry form.
- The site emits a canonical and Open Graph URL for public pages, using the configured origin or the local fallback. The SEO share image has descriptive alt text. Decorative hero imagery and branding with an existing accessible name use empty alt text. Hreflang is reserved for actual language or regional alternatives.
- The homepage describes the WebSite and Organization. Service, BreadcrumbList, BlogPosting and Article markup remain tied to their pages. Six FAQs are visible on the SEO page. Google retired its FAQ rich result in May 2026. [Google Search feature updates](https://developers.google.com/search/updates)
- The custom 404 links to Home and Services. Existing permanent redirects cover documented legacy paths. Published blog and case-study URLs appear in the sitemap when indexing is enabled. Samples, noindex entries, drafts and archived records stay out. CMS errors propagate on individual entries and the sitemap rather than being interpreted as missing content.
- The robots policy keeps public HTML crawlable, including pages whose noindex directives need to be read. Preview indexing is opt-in through deployment configuration. OpenAI Search crawler access is allowed in the production robots policy. Confirm the hosting firewall also permits legitimate requests. [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- The project SEO agent now includes competitor review, keyword mapping, service copy and evidence requirements. SEO Audit, AI SEO and Copywriting were installed from the [Marketing Skills repository](https://github.com/coreyhaines31/marketingskills).

## Local verification

The rendered SEO HTML contains one H1, a self-canonical, a robots meta tag, Open Graph metadata, Twitter card metadata, breadcrumbs and Service JSON-LD. Local checks covered the homepage, SEO page, legacy SEO redirect, a published blog article, a noindex sample case, a missing case, robots and sitemap. The SEO page showed three discovery cards across at desktop width and one column at the mobile breakpoint with no page overflow. A FAQ opened via Enter. Production crawl and indexing need verification on the public domain.

## Owner inputs and post-deploy checks

1. Confirm the preferred public HTTPS domain. Set `SITE_URL` to that origin and `SITE_INDEXABLE=true` only on the production environment, then rebuild. Check the deployed canonical, HTTPS redirects, noindex rules, image responses and sitemap.
2. Verify the domain in Google Search Console, submit the production sitemap and inspect the SEO page, a published blog post and a real case study. Use URL Inspection for selected priority pages. Sitemap submission supports discovery and Google controls indexing. [Google recrawl instructions](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
3. Share original proofs 08–11, the client and listing attribution, capture dates, the work completed and permission to publish. The existing Meta Ads catering evidence documents paid messaging results. The proposed organic search screenshots and claims are withheld pending review.
4. Confirm delivery scope for AEO, GEO and off-page SEO before offering specific outreach or implementation commitments. Share a Search Console performance export and any keyword research data if you want to prioritise terms by observed demand. Check Bing Webmaster Tools and referral analytics alongside Search Console when available.

[Google’s generative AI search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) explains how established SEO practices apply to AI search.

## Sitemap preview and rendering by route

Open [the local XML sitemap](http://localhost:3000/sitemap.xml) with the Next.js development server running. The browser's message about missing styles is normal for raw XML. The local development view lists the same eligible routes that would be selected for production while the pages still emit `noindex`. Public deployment previews still require the production indexing configuration before advertising a sitemap.

| Routes | Rendering | Reason |
| --- | --- | --- |
| About, Contact, Privacy, Services, SEO and Google Ads | Static prerendering | Copy and route metadata are managed in the repository. |
| Homepage, CMS-backed service pages, blog and case-study listings and details, XML sitemap | Request-time server rendering | Published content and removals can appear on the next request. These routes read the CMS when needed without generating every slug during a build. |
| Navigation, filters, carousel, and enquiry behaviour | Browser-side interaction | These enhance the server-rendered pages. Core copy, headings, metadata and links are present in the initial HTML. |
| Admin | Request-time server rendering | Authentication and saved editorial data depend on the current request. |

Keep request-time rendering for CMS content while publish and unpublish use direct database updates. If an observed performance problem justifies incremental static regeneration, first validate invalidation after CMS changes for the homepage, affected service, list, old and new detail URLs, and sitemap. Verify removal and republishing from cold and warm caches before using it in production. [Next.js incremental static regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration)

## Public migration check

The public `www.msdm.in` site served the legacy JavaScript shell during the 9 December check. Its robots file points to the www sitemap, whose entries use the apex host. Both hosts responded to the homepage. Select and enforce one canonical host when deploying the replacement, and use the same host for the sitemap and metadata.

The old sitemap listed `/contactUs` and six service URLs. The project now maps the contact URL to `/contact/` and already has permanent redirects for the six old service routes. Compare this map with additional indexed URLs in Search Console before the switch.

## Service page review

| Page | Competitor evidence | MSDM change |
| --- | --- | --- |
| Google Ads | [OnlyConversion](https://www.onlyconversion.com/services/performance-marketing/google-ads/) describes tracking, search terms and landing pages. [Techrethought](https://techrethought.com/services/google-meta-ads) offers several Google campaign types. | Focus on Search, confirm tracked actions and show how irrelevant terms are reviewed. |
| Meta Ads | [Udaya Marketing](https://udayamarketing.com/services/meta-ads) positions around Facebook and Instagram advertising. | Explain the choice between messages, forms and landing pages. Attach published evidence to its actual service. |
| Social Media Management | [Growadz](https://growadz.in/social-media-management/) and [Enovate](https://www.enovate.co.in/plans/social-media-calendar-management/) describe calendars and publishing. | Show what goes in a calendar entry and who supplies assets or approves the post. |
| Personal Branding | [One Dot Direction](https://onedotdirection.com/personal-branding/) and [Garitech](https://garitech.co.in/services/personal-branding-and-linkedin) discuss positioning, profiles and LinkedIn. | Explain the profile outline and the client's approval of wording and evidence. |
| Web Development | [Pixel Weavers](https://pixelweavers.in/) and [Wurks Studio](https://www.wurks.studio/) present design, development and website work. | Cover new builds or redesigns, mobile enquiry testing and agreed handover. |

The review compares public copy and service positioning. Search volume, competitor traffic, rankings and conversion figures were unavailable. Related project cards now match the CMS service field and omit samples and noindex entries. The catering proof belongs to Meta Ads.

The Google Ads catering example uses Adil Khan Marwat’s [buffet photograph](https://www.pexels.com/photo/rice-in-tray-in-kitchen-17878224/) under the [Pexels license](https://www.pexels.com/license/). It is editorial illustration for a hypothetical Search Ads example.

Shared public metadata and route-specific titles, descriptions and headings support distinct buyer intents. Service, article, case and organisation JSON-LD remains in the server HTML. Breadcrumbs now also cover the service, blog and case-study indexes and Contact. Individual CMS entry copy remains editorially managed. The service scope and approach photos use two responsive rectangular frames with existing images.

Use [Google’s title guidance](https://developers.google.com/search/docs/appearance/title-link), [crawlable link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) and [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for the launch check. Live rankings and AI citations still require a deployed site and measurement. Confirm the preferred production hostname and use Search Console and verified business data to prioritise future content.
