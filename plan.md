# v campus website plan

Updated: 23 October 2026

## Purpose and scope

Build a B2B SaaS marketing website for institutions and employers. Lead with “360° AI Interview, Competency Analysis and Behavioural Insights”. Institutional leaders, placement teams and employer hiring teams are the primary demonstration audiences. Student participation is institution-managed; individual student registrations are not a marketing focus. See AGENTS.md for persistent founder-approved positioning.

The website is deployed on Vercel with 19 content routes and a 404 view. Forms remain UI-only; live enquiry delivery is a separate integration. Feature specifications belong here; completion and outstanding work belong in [to-do.md](to-do.md). Verification evidence is in [docs/verification.md](docs/verification.md).

Use `C:/Users/yashm/Downloads/vcampus_Corporate_Website_Content.docx` as the content authority. Preserve qualifications about configuration, integrations, language availability, readiness indicators and human oversight. Do not invent customers, testimonials, business contact information or placement outcomes.

## Brand and interface

The supplied logo is at `public/vcampus-logo.jpg`. Approximate sampled colors are navy `#07325F`, blue `#086FFA`, green `#2DA556`, gold `#F9B013` and red `#E22422`. Semantic tokens live in `src/theme.css`; shared component surfaces and focus treatments use `src/ui-theme.css`. Use darker variants where necessary for readable text. Original filled brand marks replace Lucide icons.

The approved direction uses spacious Gupshup-inspired layouts, clear typography, rounded blue CTAs, real HTML product mockups and restrained motion. White and light brand tints support the content; the career journey uses dark navy.

The separate navy-to-blue announcement says **Book a demo now** and links to `/book-demo`. Keep the white navbar at 72px on desktop and 60px on phones. The hero uses a light blend of blue, green, gold and restrained red. Primary CTAs retain their navy/blue gradient, cursor-following highlight and hover lift.

## Architecture

Use React 18, Vite, Tailwind CSS, React Router, Framer Motion and React Helmet Async. React Router uses the reviewed patched 7.18.4 release; Node 20 or later is required. Reusable shadcn-pattern Button, Card and Radix-backed Dialog/Accordion components share the theme.

`App.jsx` defines routes. The shared `Layout` owns the announcement, Navbar, Footer, policy dialog, route focus and hash scrolling. `HomePage` owns the homepage sections. `ModulePageLayout` renders product copy from `src/data/pages.json`; module navigation and audience/FAQ copy use reusable data files.

Route changes scroll to the top and focus main content. Valid hash links scroll to their section; malformed hashes must not crash the page. Every route has a relevant title and description. Unknown routes display a noindex 404 with Home and Platform links. Local Vite previews use SPA fallback; the eventual host must preserve direct route navigation and refreshes.

## Global navigation and footer

The compact header exposes Platform, Solutions, Who we help, Company and Request a demo. Wide desktop menus use a category rail, fine borders, generous spacing and original brand marks.

- Platform includes overview, capabilities and audience views, plus links to Platform and the homepage journey.
- Solutions exposes all eight modules, grouped into Preparation, Evidence & coaching, and Placement & recruitment.
- Who we help links to Institutions and Employers. The legacy student information page remains available by direct URL without an access-enquiry CTA.
- Company groups About, Implementation and Contact; Help & resources contains FAQ, Resources and Demo booking.

Menus support keyboard category selection, selected/expanded state, Escape with focus return, outside dismissal and closing on navigation. Mobile uses a labeled hamburger, visible category controls and bounded scrolling.

The footer exposes all supporting pages, copyright and legal notice controls. Until approved policies arrive, legal controls open clearly labeled pending-policy dialogs with focus trapping and Escape dismissal. Do not fabricate policy text or business contact details.

Below the legal row, add an oversized decorative **v campus** wordmark inspired by the supplied footer reference. Use a restrained navy/blue text gradient and fluid sizing that keeps the full name visible from narrow phones to desktop. Mouse hover emits circular ripples outward from the cursor, briefly highlighting the lettering with broad, feathered blue light bands. Clip the waves to the lettering, with no visible circular border or outline in the background. Keep glyphs steady; moving the cursor changes where new rings originate, while existing rings finish and fade. Leaving stops new emissions. Disable the effect for reduced motion and touch input. Hide this repeated decorative name from assistive technology; the normal logo and company information remain accessible above it. Keep the final CTA and footer closely spaced, with 40px adjoining padding on desktop and 32px on mobile.

## Homepage features

| Section | Intended behavior |
| --- | --- |
| Hero | 360° AI Interview, Competency Analysis and Behavioural Insights headline, institution/employer value proposition, three-capability feature banner, 30 minute demo CTA and Platform link. A subtle SVG striped pattern blends all five brand colors behind the copy with a radial fade; it is decorative and cannot intercept clicks. Text reveals slowly in sequence, followed by the dashboard; reduced-motion users bypass entrances. |
| Interactive dashboard | Overview, Student readiness, Assessments, AI interviews and Recruitment views change illustrative metrics, charts, readiness rings and insights in place. Previous/Current controls compare sample rounds; bars support pointer, keyboard and click inspection. |
| Dashboard clarity | Keep text flat without scaling or 3D tilt. Put pointer motion on the decorative frame glow. Use readable label sizes, stronger secondary-text contrast and narrow-phone wrapping. |
| Career journey | Default to the 60-second film with a clear play button; offer the original winding-road animation in a second tab for comparison. Mount only the selected view. Keep the older retired product-panel experiment unmounted. |
| Solutions | Eight module cards with short descriptions and direct product-page links. |
| Audiences | Institutional and employer perspectives linked to their dedicated pages. |
| Assessment to action | Keep the evidence-led message and add a compact animated connection diagram: Resume, Assessments, Interviews and Competencies feed the v campus hub; coaching, scorecards, placement and recruitment connect on the other side. Module nodes link to product pages and the hub links to Platform. Brand-colored beams move only while visible, pause for keyboard inspection, and become static with reduced motion. |
| Feature ribbon | Two opposite-moving rows of capability links. Hover pauses movement; keyboard focus creates a stationary wrapping list. Hide decorative copies from accessibility navigation and respect reduced motion. There is no visible pause/resume button. |
| Closing CTA | Invite institutions and employers to a focused demonstration and route to `/book-demo`. |

All names, metrics, graphs and outcomes in previews are visibly illustrative. The marketing site does not implement student records, assessment delivery or recruitment operations.

## Active career journey

Below the hero/dashboard, `JourneyComparison` presents a shared navy section with “Watch the film” and “Explore the scroll journey” tabs. The film is the default: a poster and play button load the updated warm-narration MP4 only on user interaction (`preload="none"`, no autoplay). Native playback/fullscreen controls, English captions, transcript and a separate chaptered player remain available. Switching views or leaving the page pauses/unmounts the film.

The comparison controls remain sticky below the navbar, including during the original animation. Arrow keys, Home and End change tabs with visible focus. Returning from a late animation stage scrolls to a stable section anchor, rather than leaving the controls offscreen. `?journey=animation#career-journey` opens the original view directly; the current view always owns the unique `career-journey` anchor.

When the animation tab is selected, show the retained dark-navy sticky desktop stage across a 310vh section, allowing about two screenfuls of pinned travel. Its source artwork and motion remain unchanged; the sticky top/height account for the comparison controls. One scroll value coordinates the winding SVG road, illumination, checkpoints, student movement, stride and camera position. Backward scrolling reverses progression; chapter buttons support keyboard navigation.

| Stage | Story and product evidence |
| --- | --- |
| Discover | Explore interests, strengths and target roles through career guidance. |
| Prepare | Build a role-relevant resume from experience and projects. |
| Assess | Gather evidence through interviews, aptitude, coding and domain assessments. |
| Improve | Connect competency findings with coaching, development priorities and reassessment. |
| Connect | Bring student evidence, the Training & Placement Cell and employer requirements together for human review. |
| Advance | Present an illustrative next opportunity and invite a demonstration, without promising placement. |

Use self-contained layered SVG/CSS artwork: a student, campus/clock tower, corporate skyline and recruiters. This is an illustrative 2.5D treatment. Product previews alternate sides; only the active desktop panel is interactive and exposed to assistive technology.

At widths up to 900px, viewports up to 730px high, or with reduced motion, use stacked checkpoint panels without pinning. The earlier UI-panel story remains in `src/components/product-story.jsx` for comparison and is not imported or mounted.

The 60-second, 1080p motion-graphics film covers all eight modules, illustrated student preparation, institutional placement teams and recruiter review. It is now mounted in the homepage comparison section, while `/video-preview.html` retains the independent chaptered player. Its updated Jennifer/Orca narration was remuxed without changing any video frames or scene timings. Reproducible sources are in `scripts/video/`, outputs in `public/media/`, and production history in `docs/video-experiment.md`.

## Platform and product pages

Each page uses a hero, supplied feature/evidence sections, relevant demo CTAs and related-page links. The reusable template handles different content lengths responsively.

| Route | Feature description |
| --- | --- |
| `/platform` | Continuous development cycle, stakeholder views, connected candidate profiles, integration planning and links to all eight modules. |
| `/solutions/ai-resume-intelligence` | Resume creation, job-description alignment, quality review, role-specific versions and exports. ATS alignment does not guarantee selection. |
| `/solutions/ai-assessments` | Aptitude, reasoning, problem solving, coding and domain assessment; evidence guides preparation and repeated review. |
| `/solutions/ai-interviews` | Resume/role-based practice, contextual follow-ups, voice/video workflows and evidence-linked feedback. Language coverage and consent depend on configuration. |
| `/solutions/competency-intelligence` | The 12-dimensional framework, rubrics, role context and evidence trails. Do not infer personality or emotions from appearance or voice. |
| `/solutions/ai-career-coach` | Career pathways, skill gaps, STAR coaching, learning recommendations, development plans and reassessment. |
| `/solutions/candidate-scorecard` | Connected identity, resume, assessment, competency and development evidence, with permission-controlled sharing and qualified readiness indicators. |
| `/solutions/placement-command-center` | Registration-to-placement visibility, cohort filters, participation, skill gaps, recruitment activity and reporting. Predictive indicators require validation and human review. |
| `/solutions/recruitment-intelligence` | Role requirements, explainable matching, discovery, shortlist support, interviewer coordination and recruitment analytics. People make hiring decisions. |

## Audience, company and enquiry pages

| Route | Feature description |
| --- | --- |
| `/for-institutions` | Leadership, placement officer, department/career team and assessment administrator perspectives, an illustrative workflow and scoped demo CTA. |
| `/for-students` | Resume preparation, interview practice, feedback, coaching and approved scorecard sharing. Contact opens with Student access selected and directs students toward their institution. |
| `/for-employers` | Role requirements, structured evidence and coordinated human evaluation. Contact opens with Employer participation selected. |
| `/about` | Supplied company overview, mission, vision and evidence-led approach. |
| `/implementation` | Discovery, Scope, Integration Planning, Configuration, Pilot and Rollout, plus responsible AI and data-handling discussions. |
| `/faq` | All 14 supplied answers in an accessible Accordion. Filter by Platform, Evidence & AI, Implementation or Getting started; several answers may remain open. |
| `/resources` | Guidance introduction and an honest empty library until articles exist. Link to useful existing pages; proposed titles are not published articles. |
| `/contact` | Enquiry type, name, email, organization, designation, phone, requirements and consent for institutional adoption, employers, students, partnerships or support. |
| `/book-demo` | Explain the 30 minute demonstration, what to expect and the supplied request fields. |

The demo form requires name, work email, organization and designation. Optional fields cover phone with country code, institution type, campus count, estimated volume, solutions, preferred date/time/timezone and requirements. Date and time must be supplied together when either is entered; preferred timing does not reserve a calendar slot.

Both forms provide inline errors and a focusable summary with field links. Enquiry contact consent is required; marketing consent starts unchecked. Policy links open the pending-policy preview. Valid completion explicitly says that validation passed and nothing was sent or stored, and offers continued editing. There is no backend, browser persistence, email delivery or calendar booking in this scope.

## Verification and delivery

Run the production build, dependency audit, direct-route/refresh checks, responsive route matrix, link checks, form validation and keyboard/menu/dialog checks. Inspect representative full sections, normal-motion journey, short-screen fallback and feature-ribbon keyboard behavior. Record exact outcomes and limits in [docs/verification.md](docs/verification.md), without implying universal device/browser support.

Reduced-motion guards exist in CSS and Framer Motion. A real OS/browser preference-enabled session and broader assistive-technology/cross-browser review remain manual acceptance checks; the available preview controls cannot emulate those settings.

For local layout-shift observation, append `?qa=1` to a localhost URL and inspect `data-qa-cls` on the document element. This diagnostic records no user data, sends no telemetry and is inactive on non-local hosts.

Before publication, obtain approved legal notices, verified contact details, operational confirmation of capabilities/languages/integrations, final design acceptance and a domain/hosting choice. Live enquiry delivery is a separate integration. The user authorized Vercel deployment on 23 October 2026. Production: https://v-campus-saas-marketing-portal.vercel.app. Final legal/content acceptance and any custom domain remain outstanding.

Earlier iterative plans and checklists are preserved in [docs/history](docs/history/). This file supersedes conflicting historical banner, navigation and animation experiments.


## Homepage module bento

Present the eight platform modules in a varied six-column bento grid: larger resume, scorecard and placement cards, balanced interview/competency cards, and compact assessment, coaching and recruitment cards. Use abstract glass-document artwork for Resume Intelligence and realistic AI-generated human imagery for interview practice and placement-team collaboration, paired with real HTML/SVG product illustrations for the other modules. Keep module descriptions and links accessible, mark sample data, use navy/blue with restrained green, amber and warm accents, and retain the shared shadcn-style Card primitive. Optimized WebP illustrations load lazily with reserved image dimensions. Collapse to two columns on tablet and one on phones; disable hover motion for reduced motion preferences.
