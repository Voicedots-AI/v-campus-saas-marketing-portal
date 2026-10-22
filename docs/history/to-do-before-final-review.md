# v campus implementation to-do

Last updated: 22 October 2026

## Goal and working agreement

Build the v campus B2B SaaS marketing website from the supplied corporate content document. Work in phases: finish and review the homepage before building the remaining pages. The user has authorized the remaining pages. Product, audience, company and enquiry pages are implemented; final site-wide review and user acceptance remain pending.

Content source: `C:/Users/yashm/Downloads/vcampus_Corporate_Website_Content.docx`.
Logo asset: `public/vcampus-logo.jpg`.

This file is the progress tracker. Feature descriptions and intended behavior belong in [plan.md](plan.md). Tick items only when the work and its stated verification are complete. Update this file as implementation and review progress.

## Approved design and technology

- [x] Read the supplied website content and identify its page structure.
- [x] Extract approximate colors from the supplied JPEG logo: navy `#07325F`, blue `#086FFA`, green `#2DA556`, yellow `#F9B013`, red `#E22422`.
- [x] Confirm a light, spacious Gupshup-inspired design with v campus branding.
- [x] Confirm centered hero, product illustration beneath it, rounded CTAs, restrained accents and subtle animations.
- [x] Confirm React + Vite + Tailwind CSS, React Router, shadcn/ui, Framer Motion and React Helmet Async. Lucide was initially selected, then replaced with original filled brand marks at the user's request.
- [x] Confirm phased delivery beginning with the homepage.

## Phase 1 — Project initialization and architecture

- [x] Scaffold React with Vite and configure Tailwind CSS.
- [x] Install routing, animation, icon and SEO dependencies.
- [x] Configure shadcn/ui aliases and component settings; add reusable Button.
- [x] Add the supplied logo and apply the brand palette.
- [x] Add BrowserRouter and HelmetProvider at the application root.
- [ ] Consolidate palette values into semantic theme tokens for all shadcn components.
- [ ] Extract shared Navbar, Footer and Layout components from the current homepage implementation.
- [x] Add the master route table and a dedicated 404 route when expanding beyond Home.
- [x] Organize module copy, route metadata and navigation items into reusable data definitions.

Current implementation: App provides the shared shell and central route table. Navbar and Footer are standalone components. A separate Layout component and consolidation of all legacy theme values remain pending.

## Phase 2 — Global navigation and footer

- [x] Add logo, homepage section navigation and demo CTA.
- [x] Add responsive hamburger navigation.
- [x] Add a Solutions mega-menu listing all eight modules.
- [x] Add menu dismissal logic for Escape and outside clicks.
- [x] Add global footer with brand description and copyright.
- [x] Add preview dialogs for legal links while actual policy content is unavailable.
- [x] Verify desktop dropdown, mobile menu, keyboard focus and dialog behavior in the browser.
- [x] Replace homepage module/audience actions and demo preview dialogs with actual completed page routes.
- [ ] Add verified contact details and approved legal pages before launch.

The Navbar now uses accessible button-controlled category mega-menus; the former native disclosure is replaced. Module cards and menu entries now navigate to solution pages. Demo actions now navigate to `/book-demo`; legal links retain clearly labeled policy previews.

## Phase 3 — Homepage implementation and review

- [x] Build the centered hero with headline, supporting copy and primary/secondary CTAs.
- [x] Build a dashboard-style product illustration, explicitly labeled illustrative.
- [x] Build the Discover → Prepare → Assess → Improve → Connect → Advance journey.
- [x] Build the eight-module solutions grid.
- [x] Build the Institutions, Students and Employers sections.
- [x] Build the assessment-to-action section and closing demo CTA.
- [x] Add Framer Motion scroll reveals and reduced-motion support.
- [x] Add homepage title and description using React Helmet Async.
- [x] Implement mobile layout rules, readable small-screen text and larger touch targets.
- [x] Run a successful production build after the latest source changes.
- [x] Restart the unresponsive preview server and verify HTTP 200 for the page and React source.
- [x] Confirm browser access and visually observe the career journey section.
- [ ] Inspect every homepage section at desktop, tablet and mobile widths, including 320–390 px phones.
- [ ] Check for horizontal overflow, clipped text, awkward wrapping and layout shifts.
- [ ] Test menu links, all eight module dialogs, demo CTAs, legal dialogs and anchor scrolling.
- [x] Verify Escape dismissal, focus return, focus trapping and visible keyboard focus.
- [ ] Verify scroll reveals, hover effects and reduced-motion behavior in the browser.
- [ ] Review the implemented design with the user and apply feedback.
- [x] Receive authorization to advance to additional pages (user requested the remaining pages; final design acceptance remains pending).

Preview: http://127.0.0.1:5173/ (requires the local Vite server to remain running).
Commands: `npm run dev`, `npm run build`, `npm run preview`.

## Phase 4 — Platform and product pages

- [x] Create a reusable ModulePageLayout with hero, feature content, supporting sections and CTA.
- [x] Build Platform at `/platform` using document Section 2.
- [x] Build AI Resume Intelligence at `/solutions/ai-resume-intelligence` using Section 3.
- [x] Build AI Assessments at `/solutions/ai-assessments` using Section 4.
- [x] Build AI Interview Intelligence at `/solutions/ai-interviews` using Section 5.
- [x] Build Competency Intelligence at `/solutions/competency-intelligence` using Section 6.
- [x] Build AI Career Coach at `/solutions/ai-career-coach` using Section 7.
- [x] Build Candidate Scorecard at `/solutions/candidate-scorecard` using Section 8.
- [x] Build Placement Command Center at `/solutions/placement-command-center` using Section 9.
- [x] Build Recruitment Intelligence at `/solutions/recruitment-intelligence` using Section 10.
- [x] Apply supplied SEO metadata, responsive layouts and working CTAs to each page.
- [ ] Review completed product pages before advancing.

Preserve the document's qualifications about integrations, language support, configuration, readiness scores and human review. Do not add unsupported metrics, customer logos or testimonials.

## Phase 5 — Audience, company and enquiry pages

- [x] Build `/for-institutions` from Section 11.
- [x] Build separate `/for-students` and `/for-employers` pages from Section 12.
- [x] Build `/about` and `/implementation` from Section 13.
- [x] Build `/faq` with shadcn/ui Accordion and the supplied questions and answers.
- [x] Build `/contact` and `/book-demo` from Section 15 with UI-only forms.
- [x] Include the supplied demo fields, required-field validation, email validation and timezone input.
- [x] Keep optional marketing consent unchecked by default.
- [x] Clearly indicate that preview submissions are not sent or stored; do not show a false receipt confirmation.
- [x] Build `/resources` from Section 16 with the supplied empty-state copy until actual articles exist.
- [x] Keep proposed article titles unpublished until article content is supplied or separately authorized.
- [x] Add route metadata for pages without supplied SEO copy, grounded in their content.
- [ ] Review these pages with the user and apply feedback.

## Phase 6 — Final polish and delivery

- [x] Complete route-specific titles and meta descriptions across all implemented pages.
- [x] Add a helpful 404 page with Home and Platform links.
- [ ] Audit all routes and direct page refreshes; configure SPA fallback for the chosen hosting environment.
- [ ] Complete desktop, tablet and mobile visual QA across the site.
- [ ] Verify keyboard navigation, semantic headings, image alt text and readable contrast.
- [ ] Tune animations and verify no horizontal scrolling or layout shifts.
- [ ] Review dependency audit findings and resolve applicable issues without unreviewed breaking upgrades.
- [ ] Run the final production build and smoke-test the built site.
- [ ] Confirm actual modules, integration scope, language support and contact details before publication.
- [ ] Obtain final Privacy Notice, Terms of Use and Cookie Notice content reflecting actual operations.
- [ ] Confirm hosting and publication scope with the user; current delivery is a local preview.

## Immediate next step

Complete the remaining homepage checks below, record fixes in this file, and receive the user's homepage review before implementing other pages.

## Homepage review results — 22 October 2026

- [x] Replace homepage Lucide imports with original filled SVG brand marks and CSS module illustrations.
- [x] Add reusable shadcn-pattern Card and Radix-backed Dialog components alongside Button; style them with the brand theme. Navigation remains a native disclosure, not a shadcn NavigationMenu.
- [x] Inspect desktop hero, dashboard, solution cards, closing CTA and footer at 1440 × 1000.
- [x] Inspect tablet hero, dashboard and journey at 768 × 1024.
- [x] Inspect phone hero, journey, cards, audiences, approach, closing CTA and footer at 390 × 844; inspect narrow hero, dialog and footer at 320 × 740.
- [x] Confirm no document horizontal overflow at the tested desktop, tablet and phone sizes.
- [x] Verify all eight module card dialogs and the three legal dialogs.
- [x] Verify demo and audience CTA dialogs, desktop menu Escape/outside dismissal, and mobile menu selection.
- [x] Fix dialog focus returning to body; verify focus returns to the opening button or visible menu control.
- [x] Verify Tab wraps inside the demo dialog and Escape closes it.
- [x] Fix the wrapped header demo label on 320px screens and visually recheck.
- [x] Observe normal scroll reveal transitions; browser log inspection showed no application errors (React Router future-version warnings remain).
- [ ] Exercise the OS/browser reduced-motion setting; current support is source-reviewed only.
- [ ] Measure layout shifts and finish an exhaustive link/CTA sweep; representative interactions above are verified.
- [ ] Receive user acceptance of the homepage before starting other pages.

Screenshots saved in the project root: `homepage-desktop.png` and `homepage-mobile.png`.
The broad Phase 3 QA items remain open where their full acceptance criteria have not yet been exercised. No additional pages have been started.

## Phase 4 delivery and verification — 22 October 2026

The user authorized progression to the next phase. Platform and all eight product pages are implemented from the source document, preserving module-specific qualifications and supplied search metadata.

- [x] Connect homepage module cards and Solutions menu to actual product routes.
- [x] Connect Platform links to the Platform overview; retain homepage audience/approach anchors while their pages are pending.
- [x] Verify all eight solution routes, page headings and SEO titles in the desktop browser at 1440 × 1000.
- [x] Verify mobile menu navigation to all eight routes at 390 × 844; no horizontal overflow detected at either tested width.
- [x] Inspect Platform desktop hero and journey, and Recruitment mobile hero and feature cards.
- [x] Verify direct refresh on a solution URL and that its demo CTA opens the UI-only dialog.
- [x] Run a successful production build for the new routes.
- [ ] Complete visual inspection of every product-page section at tablet and 320px phone sizes.
- [ ] Review Platform and product pages with the user before beginning audience/company pages.

Next: user review of Platform and product pages, followed by remaining responsive QA. Phase 5 pages are not started.

## Homepage interactive polish — 22 October 2026

- [x] Replace the static illustration with an interactive, sample-data dashboard.
- [x] Add five views that change metrics, charts, readiness rings and insights in place.
- [x] Add Previous/Current round comparison and chart-bar inspection through pointer, keyboard and touch interaction.
- [x] Add gradient primary CTAs, cursor-following highlights, hover lift and arrow motion; add subtle Framer Motion dashboard tilt and animated bars.
- [x] Incorporate navy, blue, green, yellow and red accents; keep sample data visibly labeled.
- [x] Reuse the project's shadcn-pattern Cards and Buttons within the dashboard.
- [x] Test all five view changes, round switching, chart selection and tab Home-key navigation in the browser.
- [x] Inspect desktop at 1440px and mobile at 390px/320px; verify no document horizontal overflow.
- [x] Make all mobile dashboard sections visible as a wrapping grid rather than a horizontally scrolling strip.
- [ ] Visually confirm reduced-motion behavior with the OS/browser preference enabled; guards are implemented in CSS and Framer Motion.
- [ ] User review of the refreshed homepage.

## Moving feature ribbon — 22 October 2026

- [x] Add two opposite-moving rows of rounded feature links before the homepage's final CTA, inspired by the supplied reference.
- [x] Apply brand-tinted borders, accents and soft shadows; link capabilities to existing module pages.
- [x] Add explicit pause/resume, hover pause, decorative duplicate tracks, and stationary keyboard/reduced-motion layouts.
- [x] Verify desktop/mobile rendering, opposite animation directions, pause/resume controls, stationary keyboard layout and a feature link navigating to its module page in the browser.
- [x] Fix keyboard wrapping so links remain fully visible rather than clipped; confirm no mobile document overflow.
- [x] Run the production build after final ribbon changes.

## Journey animation revision — 22 October 2026

- [x] Remove the rejected oversized pinned flowchart, its component and its styles at the user's request.
- [x] Confirm replacement product-story scale, scroll length and mobile behavior with the user before building.
- [x] Specify the student profile → three evidence cards → Candidate Scorecard → institution Command Center → recruiter review → sample placement outcome sequence.
- [x] Build the replacement after the design discussion is resolved.

The former oversized flowchart is removed; its replacement is the approved product-panel story. Existing dashboard and feature ribbon are retained. The new outcome sequence must be visibly illustrative and preserve human hiring decisions.

## Full-screen product story — 22 October 2026

- [x] Implement a viewport-filling desktop stage over 300vh, with about two screens of pinned scroll travel.
- [x] Add the six specified sample UI scenes and small stage captions, including scorecard radar, institution oversight, human recruiter review and outcome CTA.
- [x] Add scroll-linked panel movement, evidence-card separation/convergence, overlapping 0.75 second fades, meters and connection/progress lines.
- [x] Provide compact stacked mobile panels and source-level reduced-motion handling; keep inactive desktop scenes inert and aria-hidden.
- [x] Inspect all six desktop scenes at 1440 × 1000 and fix residual visibility of previous panels.
- [x] Inspect mobile scorecard/Command Center at 390px and recruiter/outcome at 320px; confirm no horizontal document overflow and no mobile pinning.
- [x] Test outcome CTA opening and closing the existing demo dialog on desktop and mobile.
- [x] Verify backward scroll restores the recruiter and institution scenes with only the active panel visible after transitions.
- [x] Run a successful production build after final story changes.
- [ ] Complete tablet/short-desktop and reduced-motion browser verification.
- [ ] User review of the new story's scale and pacing.

## Homepage entrance and CTA spectrum — 22 October 2026

- [x] Add staggered, slower hero text/CTA entrances on initial page mount.
- [x] Animate the interactive dashboard mockup rising into view after the text.
- [x] Initially apply the five-color CTA experiment; superseded by the banner correction below.
- [x] Bypass entrance delay and movement when reduced motion is preferred.
- [x] Verify desktop/mobile entrance and settled layout at 1440px/390px; both headline and mockup reach full opacity without horizontal overflow.
- [x] Verify the demo CTA dialog after the initial gradient experiment; the five-color CTA styling is subsequently reverted.
- [x] Run the production build after final entrance/gradient changes.

## Banner palette correction — 22 October 2026

- [x] Restore original navy/blue gradient CTAs with their cursor-following highlight and hover movement.
- [x] Move the palette accents to a mostly white hero/banner background using very light blue, warm orange, red and green flares.
- [x] Give the top announcement banner a light surface and navy text.
- [x] Verify the light banner and subtle hero flares at 1440px, original blue gradient via computed styles, demo dialog interaction and no document overflow.
- [x] Run the production build after the banner correction.

## Banner tint strength — 22 October 2026

- [x] Increase blue, orange and green hero tint opacity and spread while retaining a white base and unchanged CTA styles.
- [x] Visually verify the stronger tint treatment in the desktop browser.

## Banner gradient and compact navigation — 22 October 2026

- [x] Replace isolated background flares with a continuous light gradient of all five brand colors in the hero and announcement banner.
- [x] Reduce navbar height from 96px to 80px on desktop and from 78px to 68px on mobile; align menu, sticky-story and anchor offsets with a shared token.
- [x] Keep original CTA styling and hover effect.
- [x] Verify desktop/mobile banner and menu placement, 80px/68px header heights, matching sticky offset and no mobile horizontal overflow. Production build passes.

## Top promotional strip — 22 October 2026

- [x] Replace the generic announcement with a slim blue-to-white advertising strip based on the supplied reference.
- [x] Add a blue Featured badge, AI Resume Builder label and arrow; link the full strip to Resume Intelligence.
- [x] Verify desktop/mobile strip rendering, no phone overflow, navigation to Resume Intelligence and successful production build.

## Winding-road experiment and banner separation — 22 October 2026

- [x] Read the attached implementation brief and inspect the existing integration point/assets.
- [x] Preserve the previous ProductStory component and remove only its homepage mount/import.
- [x] Add the new scroll-driven winding-road experiment beneath the hero/dashboard without new dependencies.
- [x] Synchronize SVG road illumination, student/camera movement, stride, checkpoints and active scenes from one scroll value.
- [x] Include six ordered stages, alternating product previews, campus/corporate scenery, T&P Cell and recruiter review.
- [x] Add chapter navigation, sample-data labels and an opportunity CTA; preserve human-led recruitment positioning.
- [x] Add lightweight mobile checkpoint flow and source-level reduced-motion fallback.
- [x] Give the promotional strip its own saturated blue background and solid white navigation; reduce navbar to 72px/60px.
- [x] Verify desktop scrolling and Discover/Prepare/Assess/Improve/Connect/Advance scene activation, with one active feature panel and no horizontal overflow.
- [x] Verify the previous product story is absent from the rendered page but remains in the repository.
- [x] Inspect 390px mobile fallback: six sections, no pinning, 60px navbar and no overflow.
- [x] Complete 320px narrow-phone overflow/60px navigation checks, test the opportunity CTA dialog, and pass the final production build after illustration refinements.
- [ ] Verify the OS/browser reduced-motion preference and broaden tablet/short-desktop visual checks for this experiment.
- [ ] User review of this experimental visual direction before further refinement.

## Reference-inspired navigation — 22 October 2026

- [x] Extract a shared Navbar with Platform and Solutions mega-menus, category rails, brand marks and module descriptions.
- [x] Add a blue platform introduction, journey teaser, capabilities list and audience grouping.
- [x] Filter eight Solutions modules by Preparation, Evidence & coaching, and Placement & recruitment.
- [x] Style the demo CTA with a circular arrow; retain the compact white header and separate advertising strip.
- [x] Implement keyboard category navigation, Escape/focus return, outside dismissal and route dismissal.
- [x] Verify desktop categories (8 capabilities and 3 audiences), keyboard selection, Escape and Platform route navigation.
- [x] Inspect 390px mobile menu; fix scroll height and make category controls sticky. Verify Placement filtering and module navigation.
- [x] Add explicit React Router hash-target scrolling for homepage audience/approach/journey links.
- [x] Finish 320px mobile checks (no overflow, menu inside viewport), verify journey teaser scrolling and demo dialog/focus return, and pass the final production build.
- [ ] User review of navigation layout.


## Remaining pages delivery — 22 October 2026

- [x] Add Institutions, Students and Employers pages with distinct audience copy, illustrative workflow panels, relevant module links and targeted next steps.
- [x] Add About, the six-stage Implementation page, and responsible AI/data-handling discussion content.
- [x] Add 14 source FAQ answers with a Radix/shadcn-style Accordion, keyboard support and category filters.
- [x] Add Resources with an honest unpublished-library empty state and useful existing-page links.
- [x] Add Contact and Demo UI-only forms, all supplied demo fields, required/email validation, date/time pairing, timezone, enquiry consent and unchecked optional marketing consent.
- [x] Add explicit preview-only completion and preserve entries only in the mounted form; no backend, browser persistence, emails or calendar booking.
- [x] Add Who we help and Company mega-menu sections, extract Footer, link all new pages and replace demo dialog actions with `/book-demo`.
- [x] Verify all nine new routes and SEO metadata at 1440px; verify one H1, loaded images and no horizontal overflow.
- [x] Check all nine new routes for horizontal overflow at 320px, 390px and 768px.
- [x] Exercise desktop Company navigation, FAQ filtering and keyboard expansion, mobile audience navigation, and student/employer contact presets.
- [x] Exercise demo required fields, invalid email, consent, date/time pairing and valid preview completion using synthetic data; exercise contact required fields and valid completion.
- [x] Verify Privacy Notice preview, Escape dismissal and focus return from the mobile contact form.
- [ ] Final user review of new page designs.

Legal notices and verified business contact details are still pending. Forms intentionally do not deliver enquiries. The resource library has no fabricated articles. Responsive checks above are route/overflow checks plus representative visual inspections, not a complete browser/device accessibility or motion audit.

Verification: final production build passed (518 modules). Browser smoke checks also passed for Home, Platform and all eight existing modules, with one H1, distinct page titles and no desktop horizontal overflow. The mobile error summary and field-focus behavior were rechecked after refinement. Console output showed only the existing React Router v7 migration warnings; no application errors were observed. The existing dependency audit still reports two moderate findings, tracked under Phase 6.


## Feature ribbon refinement

- [x] Remove the visible Pause/Resume animation button at the user’s request, including its unused state and styles. Keep the ribbon animation, hover pause, stationary keyboard layout and reduced-motion behavior.

- [x] Change the top banner to “Book a demo now” and point it to `/book-demo`; retain its existing blue gradient.

## Dashboard text refinement

- [x] Remove scale/3D tilt from the dashboard text surface and move pointer motion to a decorative frame glow. Slightly enlarge small labels and increase contrast/weight while retaining chart and tab animations.
- [x] Verify desktop and 390px mobile readability, no horizontal overflow, working interview-tab switching and a flat text transform. Production build passed.
