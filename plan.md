# v campus website changes plan

Updated: 7 November 2026

This replaces the previous implementation plan. The Ponytail review and benchmark work are set aside. Scope: changes to the existing marketing website, not building the underlying SaaS product. Core implementation was authorized on 7 November 2026 and completed locally. Production deployment remains a separate requested action.

## Basis and constraints

Compared the current project source with VCampus_Consolidated_Premium_Website_Developer_Brief.docx, dated 7 November 2026. Live site/publication parity could not be checked because the live site could not be retrieved. Local changes must be reconciled with the published version before deployment.

AGENTS.md takes precedence where the brief differs: retain the exact founder-approved hero message, institutions and employers as primary audiences, the existing v campus branding, and human oversight. Students remain institution-managed participants. Do not introduce student acquisition links. Confirm product availability before adding new branded, autonomous, verified or predictive claims.

## Implement first

| Order | Area and current state | Required website edit | Main files | Done when |
| --- | --- | --- | --- | --- |
| 1 | Homepage already has the hero, video, three capabilities, dashboard, coaching journey and eight modules | Retain the approved headline. Tighten supporting copy around interview evidence, improvement and institutional/employer outcomes. Keep video immediately below hero, with the existing website background and click-to-play control. | src/components/hero-intro.jsx; home-page.jsx; journey-comparison.jsx | Both audiences and the demo purpose are clear above the fold; video remains above capability cards/dashboard. |
| 2 | Eight existing module pages cover much of the six-pillar brief | Present six concise value pillars on the homepage: resume; interviews; assessment; coaching; placement/recruitment; institutional reporting. Link each to an existing module. Keep eight detailed modules as the product catalogue; avoid repeating both full descriptions on the homepage. | home-page.jsx; src/data/modules.js; src/data/pages.json; module-bento.jsx | Each pillar has one short outcome and a working destination; no duplicate module listings. |
| 3 | Interview page already describes interview intelligence | Add or refine the actual mock/live modes, adaptive follow-ups, role-specific preparation, supported languages and an answer-to-rubric-to-insight example. Only show supported modes/languages as available. | src/data/pages.json; module-showcase.jsx | Visitors can understand what is assessed and inspect a labeled evidence example. |
| 4 | A nine-step coaching journey has already been added locally | Reuse that journey. Refine the coach page and its visual to show interview feedback, coaching invitation, personal plan, practice, reattempt and progress comparison. Keep student choice and institution-defined rules visible. | student-improvement-journey.jsx; its CSS; src/data/pages.json; module-showcase.jsx | Homepage and coach page tell one consistent journey without adding another copy. |
| 5 | Scorecard and competency pages already exist | Explain the connected candidate profile, role-specific readiness, evidence behind scores and sharing permissions. Show a sample with rubric, source evidence and missing information. Map CareerTwin/ReadyScore/InterviewIQ/CareerPass names to these existing capabilities only if the names and capabilities are confirmed. | src/data/pages.json; module-showcase.jsx | Claims distinguish assessed evidence, readiness indicators, verification and sharing; no unsupported verified status. |
| 6 | Placement and recruitment pages already exist | Expand multi-round workflows, drive preparation, scheduling, mentor intervention, shortlist review and outcome reporting where supported. Make the employer workspace equally clear. | src/data/pages.json; module-showcase.jsx | Placement teams and employers each see a relevant workflow and demo CTA. |
| 7 | Homepage dashboard currently offers illustrative views | Improve or replace visuals with approved anonymized screenshots. Feature student progress, placement officer operations, management reporting and recruiter review. Use clear illustrative labels wherever visuals remain mockups. | interactive-dashboard.jsx; module-showcase.jsx; public assets | Screens are readable on mobile and demonstrate the feature described beside them. |
| 8 | Platform, implementation and audience pages exist | Add a clear input-to-evidence-to-coaching-to-placement flow. Explain supported ERP/API/import options and the relevant institutional/leadership/placement/employer benefits. Expand existing audience pages rather than add redundant navigation entries. | src/data/pages.json; site-content.js; site-pages.jsx | Integration scope is qualified and each buyer can find their use case. |

## Finish before release

| Order | Area | Required edit or action |
| --- | --- | --- |
| 9 | Navigation and footer | Retain simplified Platform, grouped Solutions, Who we help, Blogs, Company and Request a demo structure. Ensure every module appears once in the Solutions menu. Update labels/internal links only where content changes require it. |
| 10 | Trust and policies | Replace pending-policy dialogs with supplied approved privacy, terms and cookie content. Add accurate security/data-handling information and confirmed company contacts. Do not invent certifications, testimonials, customers or results. |
| 11 | Blogs and resources | The local pages are placeholders. Publish useful reviewed articles/case studies when supplied. Remove collection noindex and include collections in the sitemap when substantive content is published. |
| 12 | SEO | Existing local changes add prerendered pages, metadata, canonicals, schema, robots and sitemap. Validate these after content updates; check apex/www routing, deep-link HTTP status and missing-page 404 behavior on the host. After deployment, verify Search Console ownership, submit the sitemap and inspect priority URLs. |
| 13 | Demo conversion | Preserve existing FormSubmit delivery and validation. Keep the 30-minute organizational demo CTA consistent. Add analytics events only through an agreed analytics/consent setup; do not describe the current flow as CRM-connected or a booked calendar appointment. |
| 14 | QA and publication | Run npm run build and existing relevant tests. Check desktop/mobile layouts, menu keyboard use, video open/close, reduced motion, deep links, form validation, metadata and approved copy. Verify production parity before reporting completion. |

## Conditional content, not immediate new pages

- Consolidate the twelve innovation concepts into existing pages first. These are proposed marketing names, not twelve confirmed missing products.
- CareerTwin / ReadyScore / InterviewIQ / CareerPass: profile, competency and scorecard pages.
- CoachAI / multilingual coaching / role simulations: interview and coach pages, with actual language and configuration limits.
- PlacementIQ / mentor interventions / outcome intelligence: placement and institutional audience pages.
- Job-description-to-interview mapping: interview and recruitment pages.
- Skill forecasting, autonomous placement agent and outcome prediction: include only after live status, evidence, permissions and human approval controls are confirmed. No automatic exclusion or hiring claims.
- Add an agent activity-center visual only if the real product has it; otherwise omit it from launch scope.

## Fast implementation batches

1. Homepage and six-pillar presentation, using existing routes/components.
2. Interview, coach, competency/scorecard and placement/recruitment copy plus visuals.
3. Platform, audience pages, trust, footer and real resources.
4. SEO validation, responsive/accessibility/form checks, then production release when requested.

Required inputs that can run alongside the first batches: approved product screenshots; confirmed innovation naming and feature status; supported languages/integrations; final company/policy content; verifiable customer evidence. These do not block drafting or implementing the already-confirmed core capability presentation.


## Execution status — 7 November 2026

Completed locally: six homepage capability cards using existing routes, tightened hero supporting copy, eight-module Platform catalogue retained, six labeled synthetic workflow/evidence examples, expanded interview/competency/scorecard/placement/recruitment content, four audience-oriented dashboard views, qualified integration and governance content, institutional/employer audience copy, coaching journey syntax corrections and responsive styles. Existing simplified navigation, film placement, enquiry delivery and SEO remain connected.

Validation: production build passed and prerendered 19 routes plus a 404. Twenty existing form/validation/footer tests passed; three SEO checks and three new rendered-content checks passed. Browser interaction and visual QA were unavailable.

Awaiting supplied inputs: approved screenshots, approved legal policies/contact details, real articles/case studies, confirmed branded innovation names/languages/live feature coverage and analytics configuration. No fabricated substitutes were published. Search Console and hosting behavior require post-deployment verification. Nothing was deployed during this implementation.
