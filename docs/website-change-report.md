# Website changes and review checklist

Prepared 23 December 2026. Changes are in the local project. See [research notes](seo-research-notes.md) for the official sources, competitor review and technical SEO audit.

## What changed

| Area | Changes |
| --- | --- |
| Google Ads | Rewrote the comparison with ChatGPT in plain language. Related links now connect Google Ads to SEO, landing pages and ChatGPT advertising preparation. |
| ChatGPT Ads | Put ChatGPT first in the channel comparison. Clarified eligibility, paid placements and the current MSDM readiness service. Added Business Hub profile claiming, verification, available business information, insights and optional agent guidance with OpenAI sources. |
| SEO | Added Google Business Profile, including the former Google My Business name, useful profile tasks and ownership. Simplified AEO/GEO descriptions and kept Google's guidance. |
| Web Development | Simplified performance, search, tracking and maintenance copy. Explained the listed tools in four groups so readers can understand their purpose. Related links point to SEO and personal websites. |
| Personal Branding | Replaced the previous hero with the supplied red studio photo. Added a mobile crop preserving the chair and camera. Instagram appears first, YouTube second and LinkedIn third. |
| Campaign confidentiality | Replaced client names in campaign headings, alt text and descriptions with industries. Blurred identifying names in row captures, full captures and linked catering case-study media. Renamed property and SEO evidence assets to neutral filenames. Kept the numeric results. |
| About | Used the supplied collaboration photo in Our story, rewrote Accountability as concrete working commitments and added an address-based Google map with a directions link. |
| WhatsApp | Added a floating, labelled link in the root layout. Desktop shows the label and mobile shows an accessible icon. Uses the existing company WhatsApp destination. |
| Blog imagery | Replaced the three guide images with natural photographic illustrations. Replaced the initially generated woman-at-laptop image again with a reception workspace, following your correction. Existing article URLs continue to use the refreshed files. The homepage workflow also uses these shared images. |

## Images and accuracy

The three blog images were made with the built-in image generator and saved as 1200 × 900 WebP files at `public/insight-1.webp`, `public/insight-2.webp` and `public/insight-3.webp`. They are generated photographic illustrations, not documentary photos of MSDM staff or clients.

Prompts asked for a practical local business reception desk, colleagues reviewing campaign notes, and hands reviewing website copy. All used natural light, ordinary objects and restrained colours. The selected local SEO image has no person. The About collaboration photo and Personal Branding hero use your supplied files. Screenshot names were blurred with deterministic image processing, without generating replacement campaign evidence. Lossless screenshot assets retain their original pixels outside the privacy regions. The source JPG was recompressed.

## What you should check

1. Open the SEO page and review the Google Business Profile section. Confirm the listed profile tasks are services you offer.
2. Open ChatGPT Ads and confirm whether MSDM offers preparation only or actual campaign management. Check profile and agent availability in your own Business Hub account before promising setup to customers.
3. Review every full campaign and SEO screenshot, downloadable image and linked case study for confidentiality. Public client logos remain visible under the existing logo permissions. Confirm whether any of those also need removal.
4. Check the Personal Branding hero on your phone and desktop. Review the Instagram, YouTube and LinkedIn order.
5. Review the three blog photos and the About collaboration photo. Confirm they fit the tone you want. They should not be presented as proof of real staff or client work.
6. Check the map marker and directions against the actual office entrance. Address-based map search can place a marker differently from a verified Google Business Profile pin.
7. Tap the floating WhatsApp button on a phone. Confirm it opens the correct business conversation and does not cover a control you use.
8. On deployment confirm the HTTPS `SITE_URL`, `SITE_INDEXABLE=true`, canonical URLs, sitemap and robots metadata. Local previews use noindex intentionally. Run Lighthouse and Google's Rich Results Test on the deployed pages, then use Search Console URL Inspection for indexing checks.

## Checks completed

- `npm run build` passed after the combined edits. `git diff --check` passed.
- Home, About, Contact, all seven service pages and the blog index returned HTTP 200 with one H1, the WhatsApp link and available referenced image assets. Robots and sitemap endpoints returned HTTP 200.
- Browser checks at 390px and 1440px found no horizontal page overflow on Personal Branding, ChatGPT Ads, Web Development, SEO, Social Media Marketing, About and the blog index. Personal Branding selected the correct mobile and desktop hero files.
- Visually inspected the replacement blog assets and Personal Branding mobile hero. About map uses the company address and has a direct directions link. The exact map pin, end-to-end WhatsApp handoff and production indexing still require the owner checks above.

## Internal and external links

Relevant internal links help readers and search crawlers find related pages. Descriptive links are more useful than adding every service to every page. They cannot guarantee indexing or higher rankings. Official external links were retained where they support changing platform claims. Removing them has no inherent SEO benefit.

## Items requiring owner confirmation

No Search Console or campaign-account data was supplied. Actual ranking changes and Core Web Vitals improvements have not been measured. Confirm service scope, image permissions, confidentiality and Business Hub eligibility before publishing. The supplied Ads Manager screenshot was used as context, not published as proof of managed results.

The untracked original video and services ZIP are outside this update. The ZIP may contain unredacted screenshots. Previous deployed copies and Git history can retain older assets, so source-file redaction alone does not recall copies already distributed.
