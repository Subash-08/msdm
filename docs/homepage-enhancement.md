# Homepage enhancement and rollback

The homepage uses the enhanced design by default. Set `HOMEPAGE_DESIGN=classic` in `.env.local` and restart the development server to restore the previous homepage. On a hosted deployment, set the same variable for the target environment and redeploy. Remove it to restore the enhancement.

The conditional lives in `app/page.jsx`. Shared sections and all linked routes keep their existing implementation. Homepage styles use `hp-` classes in `styles/homepage-enhancements.css`.

## Publishing approved proof

Add approved logos, measurement evidence, testimonials, team profiles and certifications in `content/homepage-proof.js`. Set `published: true` only after approval. Results require a numeric value, project, measurement period and public evidence link. Leave unsupported items out. The logo strip preserves the original proportions. Eight or more logos use a scrolling marquee on desktop and mobile. Hovering with a mouse pauses the logos. Reduced-motion views show a static grid. The December 6 ZIP supplied the original artwork for the fifteen WebP files in public/clients.

The dark band below the client logos shows the founding year, count of featured brands, active service count and geographic reach. Client results stay in their evidence-backed section.

Featured work uses the existing CMS. Published client work explicitly marked as real is preferred. Where only demonstration work is available, the gallery identifies it as illustrative. Make the client, images, challenge, scope, strategy and evidence clear on the linked case study.

The homepage keeps the existing discovery call, service, FAQ and WhatsApp destinations. No new image is represented as showing the MSDM team.

## Follow-ups for other pages

When verified client assets are available, consider adding the same approved team imagery to About and linking supporting evidence from individual client case studies.

The homepage case study section shows two features after the planning/results section. Each feature uses the existing project image, scope, goal, review and up to three deliverables. Samples show proposed measurement criteria. The view-more action opens the full case study index.

When approved testimonials are empty, the requested sample testimonials from content/homepage-proof.js are displayed with an explicit fictional design-preview notice. Approved published quotes automatically replace the samples. Use real client names and quotes only after they are supplied.

The December 7 additions use components/services/service-map.jsx and styles/service-map.css. The enhanced homepage includes a red service map. Each service detail page includes a project-scope image and checklist, and related-service links use the same rounded-link treatment. All service titles, summaries and deliverables come from content/services.js. The Google Ads scope reuses the existing SEO/search image. These sections use the motion handbook reveal hooks and disable their hover movement under reduced motion.

The partnership section is implemented in components/home/partnership-reasons.jsx with styles/partnership.css. Desktop shows the heading and a two-by-two card grid beside a tall crop of the existing growth-workspace illustration. Smaller screens stack the visual below the cards. The four messages follow the supplied MSDM reference, with account ownership tied to the project agreement.

ServiceReview in components/services/service-review.jsx adds a service-specific review panel across all six service pages. It reuses the existing process and checkpoint copy, and lists review priorities rather than client results. Google Ads retains its existing campaign review and budget wording. The existing Google Ads example image now scales to its mobile container.

The December 7 service-map update uses a faceted brand-red background and six dark service circles with line icons. The previous desktop three-column circle grid, alternating colours and service descriptions are retained with the faceted red background. Mobile uses two columns below the introduction. WorkflowSummary sits directly beneath the map and reuses content/workflow.js, which also supplies the original tabbed process component. Google Ads and Meta cards describe the existing advertising services; partner credentials need verification before being displayed.

Official platform artwork is stored in public/platforms. Google Ads uses https://www.gstatic.com/images/branding/product/2x/ads_96dp.png. Meta uses the official newsroom asset at https://about.fb.com/wp-content/uploads/2023/09/Meta-logo-PNG-1.png. Original colours and proportions are retained. These platform logos identify the advertised services. Company partner status still needs verification.

## 3D mascot preview

The supplied mascot.glb is used in the right-hand panel of Why choose us, next to the four partnership cards. The local public/models/msdm-mascot.glb changes the original orange and red accent materials to the site brand red #BD261A. Geometry and the ivory/dark materials are preserved. The source in Downloads is unchanged.

MascotViewer loads @google/model-viewer when its stage approaches the viewport. The asset has no embedded animation tracks. Motion uses bounded cursor-following across the partnership section and a gentle CSS float. The model stays front-facing, returns to its resting view when the pointer leaves, and supports limited drag or arrow-key movement. Pause mascot / Animate mascot and Reset mascot controls are available after loading. The section uses a shared charcoal background with ivory and coral cards so the model has no separate enclosing box. Automatic motion pauses off-screen and when the document is hidden, and respects reduced-motion preferences. The original MSDM mark is the loading and error fallback.

Set HOMEPAGE_MASCOT=hidden and restart or redeploy to restore the static workspace image in the partnership panel. HOMEPAGE_DESIGN=classic hides the enhanced partnership section. Code lives in components/home/partnership-reasons.jsx, components/home/mascot-viewer.jsx and styles/mascot-section.css.

Homepage case-study preview now shows one entry, retaining the link to all case studies. Homepage section labels use a responsive 17–20px size.

The compact partnership section now uses service and discovery-call links beneath the 3D visual. Technical motion controls and continuous floating were removed; bounded cursor tracking and native keyboard/drag remain. Section padding, visual height and card copy were reduced.
