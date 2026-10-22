# v campus website plan

## Purpose and delivery approach

Build a B2B SaaS marketing website that explains how v campus connects student career preparation, institutional placement intelligence and employer evaluation. Institutional leaders and placement teams are the primary demo audience, with dedicated journeys for students and employers.

Deliver the website in phases. Start with the homepage and apply feedback; the user has now authorized the remaining product, audience, company and enquiry pages. Keep this document focused on intended features and behavior. Track completion, verification results and outstanding work in [to-do.md](to-do.md); update that file as work progresses. Change this plan when agreed requirements change.

The content source is `C:/Users/yashm/Downloads/vcampus_Corporate_Website_Content.docx`. Use its supplied copy, route suggestions and search metadata, preserving qualifications about configuration, integrations and human oversight.

## Visual design and technology

Use React with Vite and Tailwind CSS, React Router for navigation, Framer Motion for subtle transitions, and React Helmet Async for per-page titles and descriptions. Use reusable shadcn/ui-style components built on Radix where appropriate: Button, Card, Dialog, accessible navigation and FAQ Accordion. These components should share semantic theme tokens and consistent focus, spacing and responsive behavior.

The approved direction takes inspiration from Gupshup's spacious layouts, large centered typography, rounded CTAs and prominent product visuals. Translate that direction into v campus branding rather than copying its content or assets. Use white and pale-blue backgrounds, navy headings and blue primary actions. Keep green, yellow and red accents restrained.

The supplied JPEG logo is retained at `public/vcampus-logo.jpg`. Approximate sampled colors are navy `#07325F`, blue `#086FFA`, green `#2DA556`, yellow `#F9B013` and red `#E22422`. Accessible text and button shades may be darker variants. Use original filled brand marks and module illustrations instead of Lucide icons, following the user's revised preference.

## Phase 1 — Architecture

Provide a reusable global Layout containing Navbar, main content and Footer. Define routes centrally and keep module descriptions, navigation entries and SEO metadata in reusable data structures. Product pages should share a ModulePageLayout while allowing each module's distinctive feature sections and qualifications.

Home occupies `/`. As pages become available, replace homepage preview actions with their real routes. Unknown routes should show the supplied friendly 404 message with Home and Platform links. Configure the eventual host to support direct navigation and refreshes on React Router paths.

## Phase 2 — Navigation and footer

The header presents the original logo, Platform, Solutions, audience navigation, company information and a prominent demo CTA. The Solutions mega-menu exposes all eight modules with short descriptions. Desktop navigation supports keyboard use and dismissal through Escape and outside clicks. Small screens use a clearly labeled hamburger control with expanded state, readable menu items and a scrollable menu when needed.

The footer provides the brand description, platform and audience links, company/contact navigation, copyright, Privacy Notice, Terms of Use and Cookie Notice. Final policies and contact details must come from verified business information. During the homepage-only preview, legal links may explain that final content is pending.

## Phase 3 — Homepage

The homepage should lead visitors from the platform's purpose to a relevant next step:

1. **Hero:** a centered headline about student potential and career possibility, the supplied career-readiness message, and concise supporting copy. On initial page entry, reveal the label, headline, supporting text and CTAs in a slower upward sequence; follow with the framed interactive dashboard mockup. Use eased 1.15-second text entrances and a 1.5-second mockup reveal, completing the sequence in about 2.5 seconds. Reduced-motion users see content immediately. Keep primary CTAs in their original navy-to-blue gradient with cursor-following highlights and hover lift. Apply subtle blue, warm orange, red and green flares to the mostly white hero/banner background instead; the top announcement strip also uses a light surface. The primary CTA offers a 30 minute demo; the secondary CTA explores the platform.
2. **Interactive product preview:** let visitors switch between Overview, Student readiness, Assessments, AI interviews and Recruitment without leaving Home. Each view changes the sample metrics, chart, readiness ring and explanatory insights. Previous/Current round controls compare illustrative snapshots; chart bars expose their values on hover, focus or click. Use keyboard-accessible tabs and keep every view accessible on phones. Clearly label all figures as sample data, not actual customer outcomes.
3. **Scroll-driven career journey experiment:** use the winding-road experiment described at the end of this plan; retain the previous six-scene product-panel implementation unmounted for comparison. Use a full-screen desktop stage with a short scroll budget and a stacked mobile presentation.
4. **Solutions grid:** introduce all eight platform modules through short descriptions and original brand artwork. Each item should eventually lead to its module page. Homepage preview dialogs may summarize modules until those pages exist.
5. **Audience sections:** show how institutions coordinate readiness, students prepare with direction, and employers evaluate role-relevant evidence. Link each audience to its dedicated page when available.
6. **Assessment to action:** connect feedback with coaching, target roles and continued development. Explain evidence-linked insights and human-led decisions.
7. **Moving feature ribbon:** before the final CTA, show two rows of rounded capability links moving in opposite directions. Use brand-tinted borders and soft shadows, seamless repeated tracks, hover pause without a visible pause/resume button. Duplicate tracks are decorative only; keyboard focus and reduced-motion preferences expose a stationary wrapping list. Each feature links to its relevant module page.
8. **Closing conversion section:** invite institutions to explore their priorities in a focused demo, followed by the global footer.

Use gradient primary CTAs with a cursor-following highlight, hover lift and arrow motion. Keep dashboard text flat and crisp; apply subtle pointer-responsive movement to its decorative frame glow and animate chart changes. Bring blue, green, yellow and red into chart accents alongside navy. Use restrained scroll reveals and hover feedback with reduced-motion support. Avoid automatic hero carousels, horizontal overflow and animations that shift content. Preserve readable text and usable controls at desktop, tablet and narrow phone widths.

Demo actions now navigate to `/book-demo`. Enquiry previews must not claim that an enquiry was sent, collected or stored. Dialogs must trap focus, close with Escape, and return focus to the opening control or an appropriate visible navigation control.

## Phase 4 — Platform and product pages

The Platform page at `/platform` explains the continuous career-development cycle, stakeholder views, connected candidate profiles and integration planning.

Each product page uses a hero, feature descriptions, workflow or evidence sections and a relevant demo CTA. The module pages describe the product rather than implementing the SaaS application itself.

| Module and route | What the page explains |
| --- | --- |
| AI Resume Intelligence — `/solutions/ai-resume-intelligence` | Resume creation from candidate information, job-description alignment, quality review, role-specific versions and exports. Clarify that ATS alignment does not guarantee selection. |
| AI Assessments — `/solutions/ai-assessments` | Aptitude, reasoning, problem solving, coding and domain assessment; using evidence to guide preparation and review progress across rounds. |
| AI Interview Intelligence — `/solutions/ai-interviews` | Resume- and role-based practice, contextual follow-ups, voice/video workflows, structured feedback and evidence for human reviewers. Preserve configured-language and consent qualifications. |
| Competency Intelligence — `/solutions/competency-intelligence` | The 12-dimensional framework, evidence trails, rubric-based reporting and role context. Explain that response evidence does not infer personality or emotions from appearance or voice. |
| AI Career Coach — `/solutions/ai-career-coach` | Career pathways, skill gaps, interview preparation, STAR coaching, learning recommendations, development plans and reassessment. |
| Candidate Scorecard — `/solutions/candidate-scorecard` | A connected view of identity, resumes, assessments, competencies and development. Explain permission-controlled sharing and the limits of readiness indicators. |
| Placement Command Center — `/solutions/placement-command-center` | Institutional visibility from registration through placement, cohort filters, participation, skill gaps, recruitment activity and reporting. Keep predictive indicators subject to validation and human review. |
| Recruitment Intelligence — `/solutions/recruitment-intelligence` | Role requirements, candidate discovery, explainable matching, shortlist support, interviewer coordination and recruitment analytics. People retain responsibility for hiring decisions. |

## Phase 5 — Audience, company and enquiry pages

| Page | Intended content and behavior |
| --- | --- |
| `/for-institutions` | Explain value for leadership, placement officers, departments, career teams and assessment administrators; guide institutions toward a scoped demonstration. |
| `/for-students` | Explain resume preparation, interview practice, feedback, coaching and approved scorecard sharing; invite students to ask their institution about v campus. |
| `/for-employers` | Explain candidate evidence, role alignment and coordinated human review; provide an employer-access enquiry CTA. |
| `/about` | Present the supplied company overview, mission, vision and evidence-led approach. |
| `/implementation` | Explain Discovery, Scope, Integration Planning, Configuration, Pilot and Rollout, plus responsible AI and data-handling discussions. |
| `/faq` | Present the supplied questions and answers through accessible shadcn/ui Accordion components. |
| `/contact` | Offer a general enquiry interface for institutional adoption, employer participation, partnerships and product support. |
| `/book-demo` | Explain the 30 minute demonstration and provide the supplied demo-request form. |
| `/resources` | Introduce guidance for readiness and placement teams. Show the supplied empty state until actual articles are ready; proposed titles alone are not published articles. |

The demo form includes full name, work email, institution/organization, designation, phone with country code, institution type, campus count, estimated student/candidate volume, solutions of interest, preferred demonstration date/time and timezone, and requirements. Name, work email, organization and designation follow the document's required-field labels. Provide clear required-field and email validation. Require enquiry-contact consent and keep optional marketing consent unchecked by default. Link to the final Privacy Notice when available.

Forms are UI-only for this delivery. Do not add a backend, send emails or book calendar events. Preview submission behavior must explicitly explain that nothing was sent or stored; real delivery and receipt confirmations require a separately agreed integration.

## Phase 6 — Quality, SEO and delivery

Give every route a relevant title and description, reusing supplied search metadata where available. Keep page structure semantic, images described, focus visible and keyboard navigation usable. Check desktop, tablet and phone layouts, especially 320–390 px widths, with menus and dialogs both open and closed.

Validate anchor navigation, route transitions, direct refreshes, all CTA destinations, form validation and 404 recovery. Inspect animations, reduced-motion behavior, text wrapping, overflow and layout shifts. Run the production build and smoke-test the built output. Record exact tested scenarios and remaining limits in `to-do.md` rather than marking broad checks complete from partial evidence.

Do not invent customer stories, statistics, logos or unsupported product capabilities. Confirm operational claims, module availability, integration scope, language coverage and business contact details before publication. Legal policies must reflect actual operations; cookie choices depend on the tracking technologies actually used.

Current delivery is a local preview. Hosting and publication are a later decision. A running Vite server is required for `http://127.0.0.1:5173/`; production output is generated by `npm run build` and can be served with `npm run preview`.

## Scroll-driven product story

The rejected oversized node-based flowchart remains removed. The approved replacement uses realistic product mockups, not a node map or large editorial headings. On desktop, a dark navy stage fills the available viewport beneath the header, with six overlapping scenes across a 300vh section (approximately two screenfuls of pinned travel). Small bottom captions identify each stage. Transitions use 0.6–1.0 second easing without bounce, plus scroll-linked panel movement. On phones, tablets up to 900px, short viewports and reduced-motion settings, show stacked readable panels without pinning.

1. A student profile rises into view with sample name, role, department and batch, resume readiness, React/SQL/Communication/Problem Solving tags, assessment progress and the recommendation to practise system design and structured communication.
2. Three evidence panels separate into Resume Intelligence, AI Assessment and Interview Intelligence, showing how candidate information gains evidence.
3. Evidence converges into a Candidate Scorecard with 82% resume relevance, strong aptitude/reasoning, improving communication, an illustrative 12-dimensional competency radar and priorities for data structures, role-specific projects and structured answers.
4. A smaller scorecard supports an executive Placement Command Center with cohort trend, six-stage placement pipeline, Batch 2027 communication intervention insight, department comparisons and active drives. A connection line draws between evidence and institutional oversight.
5. A Recruiter Workspace presents the Frontend Engineer role, required skills, sample shortlist, explainable match reasons and interviewer review. Human responsibility for hiring is explicit.
6. An illustrative outcome presents offer received, placement confirmed, readiness timeline, sample institution metric, a restrained green check/progress line, and the CTA “See how v campus connects preparation to placement.” The CTA opens the existing demo dialog until the booking-page phase.

Use graphite product surfaces, ivory typography, subtle glass/borders/shadows, electric blue and restrained teal accents. All student identities, metrics, radar values and outcomes are sample data and visibly illustrative; no automatic hiring or placement guarantee is implied. Hidden desktop scenes are removed from interaction and accessibility navigation until active. Retain the interactive homepage dashboard and feature ribbon as separate sections.

Banner refinement: make the blue, warm orange and green flares visibly stronger than the initial near-white treatment, with broad feathered falloff and a light white base. Keep the red flare restrained and retain the original CTA styling.

Banner and navigation refinement: use a visible continuous pastel gradient blending navy, blue, green, golden yellow and red across the hero and announcement banner. Retain white illumination behind the headline. Navbar height is 80px on desktop and 68px on mobile; sticky story and menu offsets follow the shared height token. CTAs retain the blue gradient and cursor highlight.

Top promotional banner: the slim strip above navigation follows the supplied advertising reference, with a blue-to-white gradient, solid blue “Featured” badge, AI Resume Builder label and small arrow. The entire strip links to `/solutions/ai-resume-intelligence`. It is separate from the hero background and does not claim a new release.

## Active experiment — winding campus-to-corporate road

The attached “Build a Cinematic, Scroll-Driven Campus-to-Corporate Journey” brief and supplied illustration guide this experiment. The old product-panel story remains intact in `src/components/product-story.jsx` but is no longer imported or mounted. Its earlier specification above is retained as a comparison, not the active homepage treatment.

The active `JourneyExperiment` sits below the hero/dashboard. It is a single dark-navy sticky viewport over a 310vh section. A continuous winding SVG road, its progress stroke, six checkpoints, character position, walking stride and camera movement all derive from one Framer Motion scroll value. Stage labels and product previews update only on checkpoint changes. Discover → Prepare → Assess → Improve → Connect → Advance is the exact sequence; scrolling backward reverses progression. Small chapter controls also support keyboard navigation.

Use self-contained layered SVG/CSS artwork rather than an infographic or new rendering dependency: a shaded backpack-wearing student, an isometric campus/clock tower, an evolving corporate skyline, and recruiter representatives. The student's outfit shifts subtly toward professional clothing and the backpack recedes. This is an illustrative 2.5D treatment, not a downloaded or generated photorealistic 3D asset.

Product previews alternate sides: career exploration, a role-relevant resume, interview/assessment practice, coaching/competency guidance, Training & Placement Cell with candidate evidence and recruiter review, then a sample interview opportunity. The road continues beyond the last checkpoint. All metrics and opportunities are illustrative; no guaranteed placement or automatic hiring is implied. On mobile, tablets and short viewports, show a lightweight checkpoint path with readable previews. Reduced-motion preferences use the same static alternative.

Separate the advertising strip from the main body with a saturated navy-to-blue background and white text/badge. Keep the navbar solid white with a clear bottom rule; use 72px height on desktop and 60px on mobile with corresponding shared menu/sticky offsets. Retain the existing hero, CTA hover treatment, dashboard and moving feature ribbon.

## Navigation mega-menu refinement

The Navbar is now a standalone shared component using the supplied Gupshup screenshots as layout inspiration. Keep the solid compact header, logo, blue Request a demo button with a circular arrow, and distinct promotional strip. The menu is wide with fine borders, soft shadow and rounded bottom corners.

Platform opens a category rail with Platform overview, Capabilities and For every role. Overview shows a blue-tinted introduction, a link to the actual Platform page, a journey teaser linking to the homepage animation, and four featured modules. Capabilities lists all eight modules; audience content links to the existing homepage audience section until dedicated pages are built.

Solutions uses All modules, Preparation, Evidence & coaching, and Placement & recruitment categories. Display module names, descriptions and original brand marks in a spacious three-column desktop grid, filtered by category. Use a single-column mobile list with a visible category selector and bounded scrolling. Do not create customer stories, partners or other destinations just to copy the reference navigation.

Use accessible disclosure buttons, selected/expanded state, keyboard category selection, Escape dismissal with focus return, outside-click dismissal and automatic closing on navigation. Dropdown content uses a short reduced-motion-aware reveal. Homepage hash links scroll to their target even when reached through React Router navigation.


## Audience, company and enquiry delivery details

Audience pages use a split desktop hero with a clearly illustrative product workflow, compact stacked mobile presentation, role-specific benefit cards and relevant module links. Institutional CTAs go to `/book-demo`; student and employer CTAs go to `/contact` with their enquiry type selected. Company navigation groups About, Implementation and Contact separately from FAQ, Resources and Demo booking. The shared footer exposes every supporting route.

The FAQ contains all 14 supplied answers in a Radix-backed shadcn-style Accordion, with All questions, Platform, Evidence & AI, Implementation and Getting started filters. Several answers can remain open. Keyboard activation and visible focus are supported.

Form errors appear inline and in a focusable summary with links to each field. Demo date and time must be supplied together when either is entered; timezone defaults to the visitor's timezone and can be changed. Preferred timing is explicitly a discussion preference, not a reserved slot. Completion says that validation passed and nothing was sent or stored, with an option to continue editing. No browser persistence or network submission is used. Policy links open the pending-policy preview; actual policies and verified business contact details are required before launch.

Top banner update: show “Book a demo now” with the existing blue gradient and arrow, linking to `/book-demo`. Remove the former Featured / AI Resume Builder promotion from this strip.
