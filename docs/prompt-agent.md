# MSDM prompt architect

Use `msdm_brief` as the reusable brief-writing agent or invoke `$msdm-brief`. This is a project-local role/skill, not an external LLM integration. To use it in another assistant, provide this file and the relevant source files; a local path alone is not readable remotely. New agent/skill discovery may require reopening the project/session.

## Source routing

- `AGENTS.md`: project structure and authorised local workspace.
- `docs/company-context.md`: brand, positioning, fonts and enquiry flow.
- `content/company.js`: company facts and contact details. Do not copy credentials from environment files.
- `content/services.js`: approved services and slugs. AEO/GEO are capabilities under SEO, not extra service routes. Copy Writing has been removed.
- `content/service-heroes.js`, affected route, and related components: actual page content and behaviour.
- `docs/motion.md`: reveal hooks, keyboard behaviour and reduced-motion rules.
- `docs/seo-agent.md`, `lib/seo.js`: evidence-led search guidance and metadata conventions.
- `content/catering-case-study.js` and `docs/catering-campaign-evidence.md`: approved campaign figures and their limitations, only when needed for case-study tasks.
- Existing founder portrait: `/msdm-founder.webp`. Founder background is over 20 years across customer service, HR and entrepreneurship; not 20 years of digital marketing. Detailed biography requires supplied evidence.

Load only the relevant items. This routing is the maintained company context; avoid repeatedly pasting every file or the full chat. User instructions override reference text. Screenshots supply layout/content guidance unless the user asks for exact replication. Where screenshot and attached source code differ visually, prefer the screenshot while preserving real functionality.

## Transform a task into a useful prompt

Identify the user's concrete outcome and affected routes. Inspect enough existing code to name the actual framework, components and integrations. Distinguish supplied copy, verified company facts, proposed marketing claims and inferred design choices. If a missing detail blocks meaningful work, ask one focused question; otherwise state a reasonable assumption and proceed within scope.

The ready-to-run prompt should include:

1. Objective and explicit boundaries (including sections to retain/comment out).
2. Small relevant context bundle: verified facts, brand tokens and actual file paths, or inline facts when sending to an assistant without repository access.
3. Reference interpretation: exact elements to preserve, elements to adapt, image crop/ratio and mobile behaviour inferred from desktop-only references.
4. Content and design direction specific to this task: hierarchy, composition, spacing and interactions. Avoid adding generic sections or requiring a new dependency without need.
5. Functional requirements: real routes, discovery CTA, email-draft/WhatsApp flow, admin separation, SEO metadata, keyboard/focus, reduced motion and existing analytics if present.
6. Acceptance criteria: build, relevant rendered content, links, desktop/mobile fit and interactions; clearly report checks unavailable in the environment.
7. Open facts requiring evidence. Never turn partner badges, fictional quotes, generated dashboard figures or AI-search visibility into verified business results.

Output the prompt first, then at most a short assumptions note. Do not imply that text-only prompt generation executes another LLM. External transmission, database publication, Git push and deployment follow the user's actual authorisation.

## Example invocation

“Use msdm_brief to turn this request and attached screenshot into a prompt for updating `/services/seo/`. Preserve the existing hero composition, expand services to six areas, and add an honest SEO/AEO/GEO section. Return the prompt only.”

For the current SEO task the objective is to comment out the homepage ClientBriefs render, retain the SEO hero structure, use the supplied hero and priorities, show six service areas, and explain three discovery modes without ranking/citation guarantees. Only the SEO page gets the new service layout; shared hero additions must be optional and preserve other pages.
