---
name: msdm-brief
description: Turn a task and reference materials into an implementation prompt for the MS Digital Media project. Use when asked to enhance a project prompt or brief; ordinary implementation requests should continue directly.
---

Read `docs/prompt-agent.md` from the MSDM project root. Resolve the task's relevant company facts from `content/company.js` and service scope from `content/services.js`; read `docs/company-context.md` for brand and positioning. Load affected route/component files only as needed to make a concrete brief.

Return one ready-to-run prompt that preserves the user's scope, approved copy and reference precedence, includes specific acceptance criteria, and identifies missing facts without fabricating them. Use `docs/motion.md` for animation decisions and `docs/seo-agent.md` for search content. Do not implement the generated prompt or transmit it to another service unless the user requests execution. For an implementation request, the main agent may use the same process internally and continue executing without making the user approve routine design choices.
