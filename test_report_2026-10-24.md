# v campus website test report — 24 October 2026

**Website tested:** [https://vcampus.si](https://vcampus.si)  
**Date/timezone:** 24 October 2026, Asia/Calcutta (IST)  
**Method:** Live UI testing in the requested Browser, responsive DOM/layout checks, copy comparison against local content authorities, and supplemental local build/unit checks.  
**Verdict:** The reviewed UI and main approved positioning pass, with findings. Final launch acceptance remains open because the public policy copy contradicts the forms, approved legal content is missing, and real email receipt/device/accessibility checks remain outstanding.

The application source was not changed or deployed during this review. Only this report and QA evidence were added. Existing uncommitted enquiry-related changes were preserved.

## 1. Results at a glance

| Area | Result | Evidence / qualification |
| --- | --- | --- |
| Live production address | Pass at `vcampus.si` | The older Vercel alias recorded in the TODO returns `404 DEPLOYMENT_NOT_FOUND`. |
| Route/responsive structure | 80 sampled cases passed structural checks | 19 content routes + one unknown route at four sizes; this is not 80 exhaustive visual reviews. |
| Horizontal page overflow | None in the 80 samples | Also checked the five dashboard views at 320px and the 1440×700 journey fallback. |
| Page semantics | Pass in sampled routes | One H1 and main per route; titles/descriptions present; no duplicate IDs, missing image `alt` attributes, or unnamed custom buttons found in the matrix. Empty decorative alt text is allowed. |
| Product/platform copy | 153/153 content items present | Headlines, intros, CTAs, section headings, paragraphs and feature items matched current `pages.json`. |
| Audience copy | 41/41 content items present | All three audience pages, including the secondary student information page. |
| FAQ content | 14/14 questions and answers present | All expanded; filters returned Platform 3, Evidence & AI 5, Implementation 4, Getting started 2. |
| Internal route destinations | Pass for collected links | 26 unique hrefs in route snapshots; zero unresolved application route paths. Media links were classified separately, not counted as application routes. |
| Navigation and dashboard | Pass in exercised flows | Desktop/mobile menus, filters, keyboard controls, dismissals, dashboard tabs, rounds and chart inspection. |
| Form validation | Main invalid-input paths pass | Required fields, whitespace, invalid email, consent, negative/fractional counts, past dates and date/time pairing rejected. See hardening gaps below. |
| Film/journey | Pass in exercised flows | Explicit playback, metadata, chapter seek, transcript, view switching, final desktop stage and stacked fallback. Human audio/creative approval remains open. |
| Legal/content readiness | Needs action | All three legal controls still show pending-policy content; the no-data-transmission statement conflicts with form delivery messaging. |
| Actual email receipt | Not tested this run | No successful production form submission or email was sent during this review. |
| Supplemental local checks | Pass | `npm run build`; all 7 existing `demo-request` tests passed. Local checks do not prove deployed provider/error behavior. |

## 2. What “matches the planned content” means

The review used this order of authority:

1. The founder-approved instructions in `AGENTS.md`, dated 23 October 2026, and the instructions supplied in this chat.
2. Current source copy in `src/data/pages.json`, `src/data/site-content.js` and the homepage components.
3. The supplied `vcampus_Corporate_Website_Content.docx`, read from Downloads and extracted into the evidence folder.
4. `plan.md`, `to-do.md`, README delivery notes and prior verification records, with conflicts identified below.

The original DOCX and current checklist are not fully synchronized with later positioning and email-delivery work. Restoring their older student-acquisition or preview-only wording would contradict the newer instructions. A literal, whole-document text match is therefore not the acceptance criterion.

The automated copy comparison normalizes whitespace. Feature cards split a source item such as “Label — Description” into a heading and paragraph, so those two text pieces are checked separately. This verifies coverage and wording, not identical punctuation, line breaks, pixel layout, or the absence of every possible extra statement.

### Approved positioning checks

| Requirement | Observed result |
| --- | --- |
| Exact lead wording: “360° AI Interview, Competency Analysis and Behavioural Insights” | Present on homepage and Platform page, with the degree symbol. |
| All three capabilities prominent near the top | Present as three linked capability cards below the hero copy. |
| Institutions and employers are both primary audiences | Explicit hero copy, two audience cards, main audience menu and footer links. |
| Organizational demonstration/enquiry CTAs | Hero demo and Platform controls work; employer CTA selects Employer participation on Contact. |
| No individual student signup funnel | No student link in homepage audience cards, main audience navigation or footer audience links. Contact has no Student access option. |
| `/for-students` remains secondary information | Loads directly, explains institution-managed participation and links toward institutional readiness rather than registration. |
| v campus branding retained | Logo, name, footer and page titles remain v campus. The public form recipient uses `voicedotsio@gmail.com`; that delivery address is disclosed in the form and is not a site rebrand. |
| Behavioural evidence, human review and qualified readiness claims | The relevant product copy and FAQ retain these qualifications. No affirmative emotion/personality inference, placement guarantee or autonomous hiring promise was found in the reviewed copy. |
| Approved module imagery | Abstract resume artwork and human interview/placement imagery load. |
| Resources remain an honest empty library | Empty-state copy and useful existing-page links; proposed articles are not presented as published articles. |

Across the nine platform/product pages, the only current data-copy differences from the original DOCX were the Platform headline, introduction and CTA. These align with the later institution/employer positioning. All product section content in that comparison remains present. Homepage, audience, About and enquiry wording also contains deliberate later positioning changes and was reviewed against the newer instructions.

## 3. Findings and reproduction steps

Priority: **P1** = address before accepting public lead collection; **P2** = material correctness/maintenance issue; **P3** = smaller copy or robustness improvement. No P0 outage was found on the current domain.

### F01 — P1: Public policy dialogs contradict the forms and remain unfinished

**Where:** Privacy Notice, Terms of Use and Cookie Notice in the footer; Privacy Notice beside both forms.

**Reproduce:** Open `/book-demo`, read the submission note, then open Privacy Notice. Repeat with footer Terms of Use/Cookie Notice.

**Observed:** The form says the request will be emailed to `voicedotsio@gmail.com` using FormSubmit. Each policy dialog says: “This local preview does not send or store enquiry data or use marketing cookies.” It also says final policy content will be added before launch, although the site is public. Contact/demo pages still call their pending policy a preview.

**Expected:** Public data-handling statements accurately describe the actual enquiry flow. Approved notices identify the organization and appropriate collection/processor/contact details. The original copy pack and TODO already identify policy approval as outstanding.

**Impact:** A visitor receives conflicting information before providing personal/business contact data. This is a content/trust finding, not a legal-compliance certification.

**Recommended correction:** Replace the false preview/no-transmission sentence and publish approved policies reflecting the real operations, including FormSubmit where applicable. Confirm verified business contact details. Do not invent policy wording or treat this QA review as approval.

**Evidence:** `qa/2026-10-24/policy-mobile.jpg`, `policy-contradiction.jpg`; source location `src/components/layout.jsx`.

### F02 — P2: The active plan/TODO describe an obsolete scope and a dead deployment alias

**Reproduce:** Compare `plan.md` and `to-do.md` with the live Contact/Demo UI and the latest README delivery notes. Visit the Vercel alias in the TODO.

**Observed conflicts:**

- `plan.md` still says forms are UI-only, with nothing sent/stored and no email delivery. Live forms advertise FormSubmit delivery, and the latest README records its publication and activation work.
- The student page row still says Contact opens with Student access selected. That option is absent, correctly following the newer founder instructions.
- `to-do.md` still describes preview completion and student enquiry presets, and leaves custom-domain configuration open.
- Both files list `https://v-campus-saas-marketing-portal.vercel.app` as production. Browser returned `404 DEPLOYMENT_NOT_FOUND`; the current site works at `https://vcampus.si`.

**Expected:** One current acceptance checklist records the deployed domain, actual form behavior and latest positioning. Historical scope belongs in the history records.

**Recommended correction:** Reconcile plan/TODO/verification with the latest delivery work, marking actual outstanding items honestly. Update distributed links or restore/redirect the older alias if it is still intended to work. No Vercel settings were changed in this review.

### F03 — P3: An earlier time today is accepted as a demonstration preference

**Where:** `/book-demo`.

**Reproduce:** Fill the four required text fields with synthetic data. Choose 24 October 2026 and `00:01` after that time has passed. Leave contact consent unchecked and submit, so no email is sent.

**Observed:** Only the missing-consent error appears; the past time is not rejected. Past calendar dates are correctly rejected.

**Recommended improvement:** If the intended rule is a future scheduling preference, validate the combined date/time in the selected timezone. The preference is explicitly not a reserved calendar slot, so this is a robustness gap rather than a demonstrated booking failure. Test timezone boundaries and daylight-saving changes with a human.

### F04 — P3: The optional phone field accepts non-phone text

**Reproduce:** On Demo, enter `not a phone` into Phone with country code, fill the required text fields, leave consent unchecked and submit.

**Observed:** Only missing consent is flagged. The phone field has no format error.

**Recommended improvement:** If a phone is supplied, use a permissive international-phone rule and a clear error while accepting common separators and country codes. Keep the field optional. This is a data-quality improvement; the plan does not currently define an exact phone-format rule.

### F05 — P3: Campus/volume inputs have no practical upper bound

**Reproduce:** Enter `999999999999999999999` as estimated candidate volume, fill the required text fields, keep consent unchecked and submit.

**Observed:** Only missing consent is flagged. Zero is accepted, while negative and fractional counts are rejected as planned.

**Recommended improvement:** Define a business-appropriate upper bound or require a finite safe integer and explain the limit. Apply equivalent validation in any future trusted backend. Do not silently round unreasonable values.

### F06 — P3: Shared product closing copy still addresses institutions only

**Where:** The closing block shared by Platform and product pages, including Recruitment Intelligence.

**Observed:** “LET’S MAKE IT RELEVANT TO YOUR INSTITUTION” appears even on employer-relevant product pages. FAQ follow-up copy also asks about the visitor’s institution. The main homepage and employer page correctly support both audiences.

**Recommended correction:** Use organization/team wording in shared closing and help copy, or tailor it by audience. Preserve institution-specific wording on institution-specific pages. This is a remaining secondary-copy inconsistency with the equal institution/employer positioning.

## 4. Functional and edge-case tests performed

| Test | Observed outcome |
| --- | --- |
| Open all four desktop navigation menus | Expected content available. |
| Solutions category filter | Preparation shows 3 modules; Evidence & coaching shows its 3 modules; placement/recruitment category navigates correctly. |
| Keyboard menu categories | Arrow keys and End select/focus categories; Escape returns focus to the trigger. |
| Outside dismissal | A click below the open audience menu closes it without leaving Home. |
| 320px mobile navigation | Open/close controls work; Solutions panel is bounded and internally scrollable; selecting Recruitment closes navigation and focuses main content. |
| Hero demo CTA | Reaches `/book-demo`. |
| Hero secondary CTA | Reaches `/platform`, confirmed after navigation settles. |
| Employer CTA | Reaches Contact with Employer participation selected; refresh retains this query-based preset. |
| Dashboard tabs | Overview, Student readiness, Assessments, AI interviews and Recruitment update their sample content and selected states. End moves to Recruitment. |
| Previous/current rounds | Overview values change; Previous CSE exposes 74%, and Current restores the current sample. |
| Chart inspection | Clicking the CSE bar updates the readout; these remain illustrative data. |
| 320px dashboard labels | All five views rechecked; no measured metric-label/value clipping or horizontal page overflow. |
| Journey selection | Animation query/deep link selects animation. Home key returns to the film tab; selected content is mounted. |
| Desktop final stage | Go to Advance settles on stage 06 with the correct next-opportunity copy and CTA. Smooth scrolling passes intermediate stages while moving. |
| Mobile and short-screen journey | Six visible stacked stages at 320px and 1440×700; no page overflow in the short-screen sample. |
| Homepage film | No autoplay; explicit Play starts playback. Metadata reports 60 seconds, native controls and an English caption track. |
| Chaptered player | Opens its separate tab; Candidate Scorecard seeks to 31 seconds. Play/Pause state updates, playback was subsequently observed at 60 seconds, and the narration disclosure expands. |
| Module connection diagram | Keyboard focus moves between module nodes and updates the description; underlying module routes are present. |
| Feature ribbon | Keyboard focus produces a stationary, non-animated presentation; Enter on Role-aligned Assessments reaches AI Assessments. |
| FAQ | All 14 answers expand together; all four filters show expected counts; keyboard Enter expands a question. |
| Legal dialogs | All three open; Privacy fits at 390px; Tab wraps from Continue exploring to Close; Escape dismisses and restores opener focus. Content issue remains F01. |
| Empty Demo submission | Five required-field/consent errors, focused summary, field error links. Clicking Full name in the summary focuses that input. |
| Empty Contact submission | Name, email, organization, message and contact consent are required; optional designation is not incorrectly required. |
| Whitespace-only required values | Rejected for name and Contact message. |
| Invalid work email | `qa+invalid@localhost` rejected; ordinary plus-addressed email produced no email error. No strict corporate-domain restriction is promised or enforced. |
| Counts | Negative/fractional inputs rejected; zero accepted; extreme upper values remain F05. |
| Date/time | Past date and both one-sided date/time combinations rejected; earlier-today time remains F03. |
| Consent defaults | Required contact consent and optional marketing checkbox both start unchecked. Missing contact consent blocks the exercised submissions. |
| Repeated invalid submission | Repeated clicks keep a validation state; no success state is shown. This does not prove duplicate prevention for valid network requests. |
| Unexpected query/hash | A script-shaped enquiry value falls back to Institutional adoption; malformed percent-encoded hash does not crash the page or open a script dialog. |
| Unicode and markup-like input | Unicode text stays editable; markup-like text entered in the name field did not execute a script. Email rendering/storage downstream was not tested. |
| Input length attributes | Source/live DOM contain the intended maximum-length attributes. The Browser fill helper could insert beyond them, and sequential typing was unavailable; actual paste/typing behavior remains a human check. No claim of robust length enforcement is made. |
| Deep links and refresh | Product direct loads work, including an interview route with a trailing slash; employer Contact preset survives refresh. |
| Unknown route | Branded recovery page, Home/Platform links and `noindex` metadata. Home recovery was exercised. This does not assert an HTTP 404 status for the SPA rewrite. |
| Image rechecks | Initially incomplete images were load-timing/lazy-load observations. All three bento images later reported loaded with natural width 1100; the coaching image and logos also loaded on recheck. No persistent image failure was confirmed. |
| Console snapshot | Browser returned no captured error/warning entries in the final sampled console query. This is not continuous production monitoring. |

### Supplemental local verification

- `npm run build` passed with Vite 6.4.5; no bundle-size warning in the recorded output.
- `node --test scripts/demo-request.test.js` passed all 7 tests.
- Those tests cover payload fields, separate enquiry types/subjects, consent choices, success-response interpretation, activation-required responses, provider rejection, malformed JSON, HTTP failure, network rejection and timeout rejection using test doubles.
- Actual production success, disabled-state behavior during a valid send, timeout/retry UI, inbox receipt and duplicate prevention during real slow network conditions were not exercised in this run.
- The deployed application entry was `index-D4ngr7L3.js`; the newly built local entry was `index-DPoRPTKL.js`. They are different artifacts. Copy parity was checked explicitly, but local tests must not be represented as proof that every deployed implementation detail is identical.

## 5. Human acceptance tests to do

Use synthetic test organizations and an email address you control. Mark submitted messages “QA TEST — please ignore”. Keep a result, device/browser version and screenshot for each failure.

| Priority | Human test | Steps and acceptance condition |
| --- | --- | --- |
| Before accepting lead collection | Approve real policies and contact details | Resolve F01 with the appropriate business/legal owner. Verify the published notices describe actual collection, providers, retention, contact process and applicable terms. |
| Before accepting lead collection | Confirm end-to-end email receipt | From `vcampus.si`, send one Contact enquiry and one Demo request. Check success appears only after provider acceptance, then inspect inbox/spam. Verify subject, reply address, message, selected solutions, date/time/timezone and both consent values. Provider success alone is not inbox proof. |
| High | Valid-send duplicate protection | On a controlled test run with a slow network, click Submit twice and press Enter. Confirm one in-flight request and one received message; fields/button should prevent additional sends. |
| High | Offline/rejection/retry | With approved synthetic data, disconnect/block the provider request or use staging. Confirm an actionable error, preserved values, re-enabled controls, no false success and a working retry/direct-email fallback. Also inspect activation-required and timeout behavior. |
| High | “Send another request” and navigation | After a successful test, check which values/consents remain. Confirm the next request is intentional, Back/refresh does not silently resend, and a visitor understands whether leaving the form loses input. |
| High | Real iPhone and Android | Safari/iOS and Chrome/Android: menus, form keyboard, autofill, date/time pickers, sticky header, touch scrolling, video play/pause, captions, fullscreen and orientation changes. Controls must remain reachable with the keyboard open. |
| High | Accessibility with a screen reader | NVDA with Edge/Chrome and VoiceOver with Safari: skip link, menus, dashboard/journey tabs, FAQ changes, error summary, field/error association, consent, modal focus trap and Escape/focus return. Meaningful controls and state changes must be announced. |
| High | Reduced motion and zoom | Enable actual OS/browser reduced motion, then reload. Review hero entrances, road fallback, ribbons, diagram beams and footer effects. Also test 200%/400% browser zoom, larger text and high-contrast settings for readable content and reachable controls. |
| High | Owner content/capability sign-off | Review every product page against the actual offering: available modules, 12 dimensions, languages, recordings/consent, integrations, exports and access controls. Confirm all examples are understood as illustrative and no outcome is promised. |
| Medium | Multiple desktop browsers | Repeat the main Home → product → Demo and Employers → Contact flows in current Edge, Chrome, Firefox and Safari where available. Browser viewport emulation in this report is not real-device coverage. |
| Medium | International scheduling | Try India, New York and London timezones, dates around midnight and daylight-saving transitions. The selected timezone must be preserved and interpreted consistently; a preference must never be presented as a confirmed calendar booking. |
| Medium | Typing/paste/autofill edge cases | Test long names, Unicode, apostrophes, hyphens, accented text, 3,000+ character messages, email autofill and legitimate international phone formats. Confirm length limits and readable validation without truncating important text silently. |
| Medium | Slow/broken media | On a slow connection, watch the full film with audio and captions, seek backwards/forwards, switch journey views during playback and return. Confirm narration/caption synchronization and that offscreen/unmounted video does not continue playing. In staging, fail the media URL and review fallback messaging. |
| Medium | Final visual/positioning review | Ask one institutional buyer and one employer reviewer to explain the headline and next step after a brief visit. Both should identify a relevant organizational benefit and demo path. Approve the film’s narration, pacing and both journey treatments. |
| Medium | Old public links | Check links already shared by email, social profiles or QR codes. Replace the dead Vercel alias or deliberately restore/redirect it; confirm the canonical custom domain and HTTPS work from another network. |

## 6. Coverage boundaries

This was a Chromium-based Browser review with viewport emulation, not a guarantee against all unpredictable user behavior. Structural checks and representative screenshots supplement each other; they do not prove every pixel or animation frame at every size.

No production form email, account change, deployment, destructive action, load test or penetration test was performed. No mailbox was inspected. Real OS reduced motion, assistive technology, physical devices, broader browsers, slow-network valid submissions, color-contrast certification and field performance/Core Web Vitals remain outside the verified results. Cursor-hover aesthetics and full creative/audio acceptance remain human review items.

The source’s timeout, in-flight guard and reduced-motion protections were reviewed where relevant, but source inspection and unit test doubles are explicitly distinguished from live UI verification. Earlier verification claims were used as context, not counted as new passes.

## 7. Evidence and reproduction files

All new evidence is in `qa/2026-10-24/`:

- `route-matrix.json`: raw 80-case route/viewport samples.
- `route-content.json`: rendered route text and href snapshots.
- `content-authority.txt`: extracted supplied DOCX text.
- `content-parity.json`: item-by-item current-copy coverage and original-pack differences.
- `check-content.mjs`: rerun saved-snapshot comparison with `node qa/2026-10-24/check-content.mjs`. It does not recollect Browser snapshots.
- `faq-expanded.json`, `homepage.json`, `dashboard-mobile.json`, `image-recheck.json`, `browser-console.json`.
- Screenshots of desktop/mobile Home, bento, Recruitment, journey, mobile navigation, invalid form states, policy dialog and video preview.

Representative screenshots:

![Desktop homepage](<C:/Users/yashm/OneDrive/Documents/ChatGPT/v campus SaaS Marketing Portal/qa/2026-10-24/home-desktop.jpg>)

![Narrow-phone homepage](<C:/Users/yashm/OneDrive/Documents/ChatGPT/v campus SaaS Marketing Portal/qa/2026-10-24/home-mobile.jpg>)

![Mobile form error summary](<C:/Users/yashm/OneDrive/Documents/ChatGPT/v campus SaaS Marketing Portal/qa/2026-10-24/demo-errors-mobile.jpg>)

![Policy content requiring correction](<C:/Users/yashm/OneDrive/Documents/ChatGPT/v campus SaaS Marketing Portal/qa/2026-10-24/policy-mobile.jpg>)

## 8. Acceptance decision

The reviewed routes, main interactions and current approved positioning are functioning in the tested environment. The site should remain marked **QA complete with findings; final business/launch acceptance pending**. Resolve F01, reconcile F02, decide the P3 hardening/copy improvements, and complete the high-priority human tests before marking the remaining launch checklist complete.
