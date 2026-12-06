# Homepage enhancement and rollback

The homepage uses the enhanced design by default. Set `HOMEPAGE_DESIGN=classic` in `.env.local` and restart the development server to restore the previous homepage. On a hosted deployment, set the same variable for the target environment and redeploy. Remove it to restore the enhancement.

The conditional lives in `app/page.jsx`. Shared sections and all linked routes keep their existing implementation. Homepage styles use `hp-` classes in `styles/homepage-enhancements.css`.

## Publishing approved proof

Add approved logos, measurement evidence, testimonials, team profiles and certifications in `content/homepage-proof.js`. Set `published: true` only after approval. Results require a numeric value, project, measurement period and public evidence link. Leave unsupported items out. The logo strip preserves the original proportions. Eight or more logos use a scrolling marquee with a pause control on desktop and mobile. Reduced-motion views show a static grid. The December 6 ZIP supplied the original artwork for the fifteen WebP files in public/clients.

The dark band below the client logos shows the founding year, count of featured brands, active service count and geographic reach. Client results stay in their evidence-backed section.

Featured work uses the existing CMS. Published client work explicitly marked as real is preferred. Where only demonstration work is available, the gallery identifies it as illustrative. Make the client, images, challenge, scope, strategy and evidence clear on the linked case study.

The homepage keeps the existing discovery call, service, FAQ and WhatsApp destinations. No new image is represented as showing the MSDM team.

## Follow-ups for other pages

When verified client assets are available, consider adding the same approved team imagery to About and linking supporting evidence from individual client case studies.

The homepage case study section shows two features after the planning/results section. Each feature uses the existing project image, scope, goal, review and up to three deliverables. Samples show proposed measurement criteria. The view-more action opens the full case study index.

When approved testimonials are empty, the requested sample testimonials from content/homepage-proof.js are displayed with an explicit fictional design-preview notice. Approved published quotes automatically replace the samples. Use real client names and quotes only after they are supplied.
