# v campus implementation checklist

Updated: 24 October 2026

The local website implementation is complete. Verified local checks are recorded below; launch approvals and checks that require other devices/settings remain open. Feature descriptions are in [plan.md](plan.md), and evidence and testing limits are in [docs/verification.md](docs/verification.md).

## Phase 1 — Architecture and theme

- [x] Scaffold React + Vite and configure Tailwind CSS.
- [x] Install routing, Framer Motion, React Helmet Async and reusable Radix/shadcn-pattern UI components.
- [x] Add the supplied logo and original filled brand marks; remove the unused Lucide dependency.
- [x] Centralize brand and semantic component colors in `src/theme.css` and shared UI treatments in `src/ui-theme.css`.
- [x] Extract shared Navbar, Footer and Layout; separate HomePage from the master route table.
- [x] Organize product copy, module navigation, audience content and FAQs in reusable data definitions.
- [x] Add per-route metadata, route/hash scrolling, main-content focus and 404 recovery.

## Phase 2 — Navigation and footer

- [x] Build compact white navigation with logo, demo CTA and responsive hamburger.
- [x] Add Platform/Solutions mega-menus, eight modules and category filtering.
- [x] Connect audience and Company/Help & resources navigation to completed routes.
- [x] Implement keyboard categories, expanded/selected states, Escape/focus return, outside dismissal and closing on navigation.
- [x] Expose supporting routes, copyright and legal notice controls in the shared footer.
- [x] Keep legal notices as honest pending-policy dialogs until approved copy is supplied.
- [x] Change the separate blue promotional banner to “Book a demo now” linking to `/book-demo`.
- [x] Add the oversized decorative “v campus” footer wordmark in a subtle navy/blue gradient; verify no clipping or horizontal overflow at 320, 390, 768 and 1440px.

## Phase 3 — Homepage

- [x] Build the hero, slow text/mockup entrances, supporting copy and working primary/secondary CTAs.
- [x] Preserve light brand-color backgrounds and gradient CTAs with cursor highlights.
- [x] Add the requested Magic UI-style striped SVG behind the hero copy using all five brand colors and a soft radial mask; verify desktop/tablet/phone layouts and both hero CTA destinations.
- [x] Add five interactive dashboard views, round comparison, chart inspection and illustrative data labels.
- [x] Improve dashboard text size/contrast and move pointer motion to a frame glow, keeping text flat.
- [x] Fix narrow-phone metric-label clipping and check all five views at 320px.
- [x] Build the active six-stage winding-road journey with chapter navigation and inactive-panel isolation.
- [x] Provide stacked mobile/tablet/short-screen journey layouts and source-level reduced-motion support.
- [x] Preserve the earlier product-panel story unmounted for comparison.
- [x] Build the eight-module grid, audience sections, assessment-to-action section and closing demo CTA.
- [x] Add the compact v campus connection-beam animation to the assessment-to-action section, with eight linked modules, hover/focus descriptions, offscreen/reduced-motion handling and responsive alignment checks.
- [x] Add opposite-moving feature ribbons, hover pause and stationary keyboard wrapping; remove the visible pause button.
- [x] Exercise dashboard, chapter/demo, ribbon keyboard and representative CTA behavior in the browser.

## Phase 4 — Platform and module pages

- [x] Build the reusable ModulePageLayout with hero, content sections, feature cards, CTA and related links.
- [x] Build `/platform`.
- [x] Build AI Resume Intelligence, AI Assessments and AI Interview Intelligence.
- [x] Build Competency Intelligence, AI Career Coach and Candidate Scorecard.
- [x] Build Placement Command Center and Recruitment Intelligence.
- [x] Use supplied copy/SEO and preserve configuration, evidence and human-review qualifications.
- [x] Connect product CTAs to booking and validate every product route at four viewport sizes.

## Phase 5 — Audience, company and enquiry pages

- [x] Build Institutions, Students and Employers pages with relevant module links and targeted CTAs.
- [x] Build About and the six-stage Implementation page.
- [x] Build all 14 FAQ answers with an accessible Accordion and category filters.
- [x] Build Resources with the supplied empty state and useful existing-page links; do not publish proposed articles.
- [x] Build Contact and Demo forms with all supplied fields and FormSubmit email delivery.
- [x] Validate required fields, email, numeric inputs, date/time pairing and timezone selection.
- [x] Require enquiry consent and keep optional marketing consent unchecked.
- [x] Provide inline errors, a focusable summary, field focus, provider-confirmed submission status and retry/direct-email recovery.
- [x] Preserve employer enquiry presets and link the policy dialogs; keep student participation institution-managed.
- [x] Verify required/email/consent/date-time validation, provider response handling, dialog focus trapping, Escape and focus return.

## Phase 6 — Local quality and delivery

- [x] Add outward circular ripples originating at the cursor over the footer wordmark, with steady lettering and soft, feathered blue highlights clipped to the glyphs, without ring borders; stop emissions on leave, guard reduced motion/touch, and tighten the final CTA/footer spacing. Review desktop origins/cleanup and the 320px layout.
- [x] Build the production output successfully and split React, motion and UI chunks without bundle-size warnings.
- [x] Review the router advisories and release requirements; update React Router to 7.18.4.
- [x] Run the dependency audit after the update: zero reported vulnerabilities.
- [x] Audit 20 routes, including 404, at 1440×1000, 768×1024, 390×844 and 320×740: 80 route/viewport cases.
- [x] Verify one H1/main per route, titles/descriptions, loaded images, unique IDs and names for visible buttons.
- [x] Check horizontal overflow and text clipping; fix and recheck the one 320px dashboard-label issue.
- [x] Smoke-test built output, direct route loads and local SPA fallback on port 4173.
- [x] Audit internal route destinations; no unresolved route targets were found.
- [x] Review shared layouts and representative desktop/mobile sections, navigation, forms, footer and short-screen journey fallback.
- [x] Improve secondary navigation contrast and verify semantic focus/alt-text/control-label basics.
- [x] Observe local CLS samples of 0, including homepage dashboard/journey/ribbon interactions; retain the optional localhost-only diagnostic.
- [x] Consolidate the current plan and checklist; archive superseded history and add verification/setup documentation.

## Student video experiment

- [x] Preserve the existing student journey animation and submit a 15-second, 1080p cinematic concept through HeyGen Video 1; show the processing video in its connected player.
- [x] Rewrite the rejected footage concept into a full 60-second business explainer with all eight modules; record the user's choice of English narration and on-screen text.
- [x] Following the user's authorization, produce the replacement locally: a 60-second, 1080p MP4 with original stakeholder illustrations, all eight modules, English narration and on-screen text.
- [x] Supply a separate responsive preview with poster, native controls, chapter seeking, VTT/SRT captions, transcript and download; preserve the current homepage animation.
- [x] Check scene compositions, narrative timing, encoding, audio levels, full-file decoding and browser playback. Keep reproducible sources and QA metadata.
- [x] Replace the robotic Zira narration with a warmer conversational voice, align natural pauses to the existing scenes, and verify that the H.264 stream, script and website journey remain unchanged. Retain the original film as a backup.
- [x] Add the film to the homepage student journey section with a play button, poster, native controls, captions and transcript; retain the original animation in a comparison tab.
- [x] Keep comparison controls available during the pinned journey; verify keyboard navigation, direct animation links, no autoplay, mobile playback and return from a late animation stage.
- [x] Review the comparison at 320px, 390px, 768px and 1440px; check short-screen fallback, unique anchors and the unchanged original animation source.
- [ ] Complete final user creative review of the film and the two homepage journey views.

## Manual acceptance and launch dependencies

These are intentionally unticked; they cannot be supplied or approved on the user's behalf.

- [ ] Verify actual OS/browser reduced-motion preference enabled, assistive technology and additional browsers/physical devices. Current reduced-motion support has source review; the available preview controls do not emulate the preference.
- [ ] Complete final user design/content review, including each product page and the experimental journey's scale/pacing.
- [ ] Supply and approve final Privacy Notice, Terms of Use, Cookie Notice and verified business contact details.
- [ ] Confirm real module availability, supported languages, integration scope and other operational claims before publication.
- [x] Deploy to Vercel with user authorization, connect GitHub and verify SPA deep links and static video delivery. Production: https://vcampus.si.
- [x] Configure the custom domain https://vcampus.si.

Contact and demo delivery use FormSubmit. Calendar booking, new article content and analytics remain outside the current implementation. Actual mailbox receipt, physical-device/accessibility checks and final legal/business approvals remain human acceptance tasks.

## Evidence and history

- [Verification report](docs/verification.md)
- [80-case route matrix](qa/route-matrix.json)
- [Internal link audit](qa/link-audit.json)
- [Earlier checklist](docs/history/to-do-before-final-review.md)
- [Earlier plan](docs/history/plan-before-final-review.md)

Historical phase-boundary approvals and superseded banner/animation experiments remain in the archive. They are not duplicated as active work here.

- [x] Use the supplied v campus multicolor brand mark for the browser favicon and Apple touch icon on the website and video preview.

- [x] Keep navbar dropdown chevrons beside labels and rotate in place; check all four desktop menus and mobile navigation.

- [x] Replace the homepage generic module cards with a responsive bento grid, custom AI-generated photography and module-specific product illustrations. Verify all eight routes and desktop/tablet/mobile layouts.

- [x] Replace human photography in the homepage bento cards with abstract AI artwork using glass, data signals and connected platforms in the brand palette.

- [x] Restore realistic human imagery for AI Interview Intelligence and Placement Command Center, retaining abstract Resume Intelligence artwork.

## 24 October QA fixes

- [x] Replace misleading no-transmission/preview wording with an accurate FormSubmit disclosure; final policies remain pending.
- [x] Validate optional phone format, non-negative safe integer counts and future date/time in the chosen timezone.
- [x] Use organization/team wording in shared product and FAQ conversion copy.
- [x] Reconcile active scope and production links with the deployed custom domain.
- [ ] Owner review and approval of final Privacy Notice, Terms of Use, Cookie Notice and verified business contact details (explicitly deferred by owner).


## Changes plan execution — 7 November 2026

- [x] Six homepage pillars, existing eight-module catalogue, improved organizational positioning.
- [x] Interview/coach/competency/scorecard/placement/recruitment examples and copy.
- [x] Audience-oriented illustrative dashboard views and qualified integration/governance content.
- [x] Production build and 26 automated checks across existing forms, footer, SEO and new content.
- [ ] Approved screenshots, policies, company contact details, articles and evidence-backed case studies.
- [ ] Confirm optional innovation names, live product coverage and analytics configuration.
- [ ] Browser visual/interaction QA, production deployment when requested, Search Console and host routing verification.
