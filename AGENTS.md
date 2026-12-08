# MS Digital Media project guide

For a new section or animation change, read [the motion handbook](docs/motion.md) first. It contains the reusable patterns, examples and a copy-ready prompt.

Read [company context](docs/company-context.md) only when the request involves marketing copy, brand or assets. Use `content/company.js` for contact and company facts and `content/services.js` for the service list. For small edits, open just the affected files and the relevant handbook section.

| Directory | Owns |
| --- | --- |
| `app/` | Next.js routes, page metadata and the root layout |
| `components/layout/` | Shared navigation and footer |
| `components/home/` | Reusable homepage sections |
| `components/behavior/` | Client-side behavior that starts after hydration |
| `content/` | Shared company and service data |
| `styles/` | Global styles, section styles and motion presets |
| `public/` | Website images and brand assets |

Add route-specific copy to its route. Add reusable facts to `content/` only once. Use the existing brand tokens and fonts. Edit this local project in `D:\AI\msdm`. Verify with `npm run build` and check desktop, mobile, keyboard and reduced motion when a browser is available.

For SEO, AI search or content migrations, use [the MSDM SEO specialist role](docs/seo-agent.md) and record claims that still need confirmation.

For prompt-enhancement requests, use [the MSDM prompt architect](docs/prompt-agent.md) (`msdm_brief` agent or `$msdm-brief` skill). Resolve current facts from the listed sources instead of repeating the full project context. Normal implementation requests should continue directly within their authorised scope.
