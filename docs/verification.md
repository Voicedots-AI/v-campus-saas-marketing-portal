# Local website verification

Date: 23 October 2026

## Environment and scope

Verified the Vite production build through the in-app Chromium browser on this Windows machine. The temporary production preview used `http://127.0.0.1:4173`; the normal development preview remains `http://127.0.0.1:5173`. This was local verification, not public deployment or a universal device/accessibility certification.

## Results

| Check | Result |
| --- | --- |
| Production build | Passed. Separate application, React/router, motion and Radix UI chunks; no size warning. |
| Dependency audit | Zero reported vulnerabilities after the reviewed update to React Router DOM 7.18.4. |
| Route matrix | 20 routes × 4 viewport sizes = 80 cases, including the 404 view. |
| Viewports | 1440×1000, 768×1024, 390×844 and 320×740. Short-screen journey fallback also checked at 1440×700. |
| Page structure | One main and one H1; titles/descriptions, loaded images, unique IDs and named visible buttons passed the matrix checks. |
| Overflow/clipping | No document horizontal overflow. One 320px dashboard metric label initially clipped; wrapping/minimum label height fixed it, with all five views rechecked. |
| Direct navigation | Built-site deep routes and 404 recovery render through local SPA fallback. Final hosting configuration is pending. |
| Internal links | No unresolved route targets in the route-link audit. Homepage product/audience/footer targets are connected to the completed routes. |
| Keyboard and focus | Dashboard tabs, FAQ expansion/filtering, menu categories/dismissal, stationary ribbon links, route main focus, and dialog Tab wrapping/Escape/focus return exercised across delivery checks. |
| Forms | Required fields, invalid email, consent defaults, preferred date/time pairing and valid preview completion checked using synthetic entries. Student/employer enquiry presets verified. |
| Journey | Desktop final-stage activation, one active panel, inactive-panel isolation and demo CTA verified; mobile/short-screen views expose all six stacked stages without pinning. Earlier delivery checks exercised all stages and reverse scrolling. |
| Layout stability | Local initial-render samples and a homepage interaction/journey sample reported CLS 0. This is a sample measurement, not a field-performance claim. |

The final matrix incorporates the recheck of the fixed 320px homepage case. The remaining initial matrix cases were followed by another direct-route/link smoke pass on the final built output. See [route-matrix.json](../qa/route-matrix.json) and [link-audit.json](../qa/link-audit.json).

## Fixes from the final review

- Extracted a reusable Layout and HomePage, retaining route behavior and adding main-content focus and safe malformed-hash handling.
- Centralized brand/semantic tokens and shared component surfaces/focus styling.
- Increased secondary mega-menu text contrast and fixed the narrow dashboard label.
- Removed the unused Lucide package.
- Reviewed the router update against this project's Node 25/React 18 environment and declarative routing usage. Production route, menu, focus and form checks pass after the update.

The audit findings referenced the [open-redirect advisory](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6) and [SSR hydration advisory](https://github.com/advisories/GHSA-337j-9hxr-rhxg). The site uses client-side declarative routing, not SSR hydration. The patched release was installed explicitly; no forced blanket dependency upgrade was used.

## Reproducing local checks

Use Node 20 or later and run `npm ci`, `npm run build`, and `npm run preview`. Deep links should render the corresponding page when loaded directly. Run `npm audit` for the current registry report; audit results can change after this date.

Append `?qa=1` on localhost to enable the small layout-shift diagnostic. Inspect the document element's `data-qa-cls` and `data-qa-cls-supported` attributes. It observes layout shifts without collecting form data or sending requests. It remains inactive on non-local hosts. It does not replace production field monitoring.

## Subsequent visual refinements

Footer refinement: the oversized navy/blue “v campus” wordmark was checked at 320, 390, 768 and 1440px. The full word fits without text clipping or horizontal document overflow. It is decorative and aria-hidden, with accessible company branding retained above. The desktop capture is [footer-wordmark-desktop.png](../qa/footer-wordmark-desktop.png).

Hero refinement: added a reusable striped SVG adapted from the supplied Magic UI example. All five gradient stops resolve to the brand palette. The radial mask fades at the edges, the SVG is decorative and ignores pointer events, and the dashboard remains on its own surface. Checks at 320, 390, 768 and 1440px found no horizontal overflow. Actual clicks on the primary and secondary hero CTAs reached `/book-demo` and `/platform`. The desktop capture is [hero-striped-desktop.png](../qa/hero-striped-desktop.png).

## Limits and remaining acceptance

The assessment-to-action section now includes a compact connecting-beam diagram adapted from the supplied example, using v campus branding and the eight actual module routes. Desktop rendering and 768, 390 and 320px responsive checks passed: eight nodes/eight SVG paths, no label clipping or horizontal overflow, and zero measured endpoint error at the hub after resizing. Keyboard focus pauses the beams and changes the description; a module link and the hub reached their intended routes. Beams stop while offscreen. Native reduced-motion verification remains subject to the existing limit below. The diagram illustrates module relationships; it is not a live account/service integration.

- The available browser controls expose viewport changes but not reduced-motion emulation. CSS and Framer Motion preference guards were reviewed in source. An actual preference-enabled OS/browser session remains unverified and is explicitly open in the checklist.
- The route matrix checks DOM structure, wrapping and overflow. Representative visual inspections supplement it; it does not prove every pixel, screen reader, physical device, browser or zoom level is correct.
- Legal copy, contact details, operational claims and final design acceptance need owner input.
- No public host was selected or deployed. Vite's local SPA fallback is verified; the chosen host's rewrite rules must be configured and checked before launch.
- Contact/demo interfaces are previews. No enquiry was sent, persisted, emailed or booked during testing.


## Local 60-second platform explainer

The user authorized a locally rendered alternative after HeyGen Video Agent rejected the 60-second request for regional plan availability. The finished film is `public/media/vcampus-explainer-60s.mp4`; the separate `/video-preview.html` page leaves the homepage journey intact.

- FFprobe confirms 1920×1080 H.264, 24 fps, 1,440 frames, 60.000-second video and stereo AAC narration. The file is approximately 5 MB with fast-start metadata.
- FFmpeg decoded the entire encoded file without errors (exit 0).
- All eleven scene compositions were inspected via the contact sheet; full-size product/placement frames were also reviewed. All eight modules have individual readable titles and explanations.
- Narration is locally synthesized English using Microsoft Zira Desktop, normalized and paced within each scene. Original measured narration peak is -1.8 dB, with no clipping; largest tempo correction approximately 1.16×. Final voice tone remains part of user creative review.
- Eleven English caption cues and a chaptered transcript derive from the same narration source; captions are also burned into the film.
- Browser metadata reports a 60-second, 1920×1080 playable file with a caption track and readyState 4. Playback reaches the end; native controls and chapter seeking work.
- The separate preview was checked at 1440×1000 and 390×844 with no horizontal overflow. The explicit mobile Play control and Candidate Scorecard chapter were exercised successfully.
- The current SVG journey source was not edited; its SHA256 remains `7dc8ac7ba95215998e5c5df83d108a51e4953ae680609f0550a4e01d5dedb4eb`.

Production source and reproduction instructions are in `scripts/video/README.md`. `video-production/verification.json`, audio timing, contact sheet and stills preserve evidence. The film uses illustrated people and product motion graphics; it is not photorealistic footage. User creative review and any decision to mount the film in the homepage remain pending.


## Narration-only upgrade

The user requested a warmer, more human delivery while preserving all visuals and the existing website animation. After the first speech request was rejected for using Starfish, the user explicitly approved retrying with the workspace-required Orca engine. One successful full-script generation used Jennifer — Smooth & Warm.

The 62.119-second source was aligned by returned word timestamps into the same eleven scene slots. Sentence-level delivery and pauses remain; limited pitch-preserving corrections peak at 1.125×. The resulting audio and video are both exactly 60 seconds. Encoded audio peak is -4.4 dB, with no clipping. Full-file decoding passes.

The H.264 packet SHA256 before and after is `7fbd35efa69c7655b7cadde8763b17f6a4b9c2363d8461e301f8925bd9e60b6b`: no frames were re-encoded or changed. The storyboard SHA256 and website journey SHA256 also match the pre-upgrade versions. Captions, poster, on-screen text and chapter timings remain unchanged. `video-production/narration-upgrade.json` contains exact alignment, checks and provider request ID. The original Zira film remains backed up locally.


## Homepage journey comparison

The homepage now defaults to the 60-second film, with the original animation selectable in a second tab. No animation artwork, motion source or video frames were changed. The original journey source SHA256 remains `7dc8ac7ba95215998e5c5df83d108a51e4953ae680609f0550a4e01d5dedb4eb`.

- Before interaction, the film uses a poster, `preload="none"`, readyState 0 and time 0; there is no autoplay. Desktop and 390px mobile Play actions load and play the 60-second file successfully. Native controls appear after playback starts.
- Only the active view mounts. Leaving the film invokes pause cleanup. The original desktop six-stage road and six mobile checkpoint panels remain available.
- Keyboard ArrowLeft/ArrowRight/Home/End selects tabs and maintains focus. Both panel IDs remain present; only one `career-journey` anchor exists at a time.
- Direct `?journey=animation#career-journey` loading works. Switching from Advance back to the film returns the controls to y=72 on desktop; query updates preserve the existing hash and avoid an unintended page-top jump.
- At 320×740, 390×844, 768×1024, 1440×700 and 1440×1000, no horizontal overflow or clipped tab labels was found. `qa/journey-comparison.json` records the layout sample.
- At 1440×740 the pinned scene and footer fit within the viewport. At 1440×700 the existing stacked fallback appears. Mobile switching from the final stacked stage returns to the film controls correctly.
- The chaptered player and transcript links remain available. Reduced-motion visitors still receive the original static/stacked animation fallback, and the film always requires an explicit play action. Actual OS preference testing remains in the existing manual acceptance list.

Screenshots: `qa/journey-comparison-desktop.png` and `qa/journey-comparison-mobile.png`.


### Footer wave refinement — 23 October 2026

Replaced the distortion effect with cursor-origin circular light waves clipped to the wordmark. Broad feathered masks create subtle blue highlights without any outlined circles or background rings. Desktop DOM inspection confirmed no pseudo-element outline, no text filter and no horizontal overflow. The 320px mobile layout keeps the complete name visible without document overflow. Touch and reduced-motion guards remain in place. Production build passed. Desktop capture: [soft circular waves](../qa/footer-soft-circular-waves.png).


Navbar chevron refinement: replaced baseline-dependent text glyphs with centered SVG chevrons in fixed 14px boxes. At 920px, the Platform chevron retained the exact same x/y and dimensions before and after a 180-degree rotation. All four menus opened correctly; 390px mobile review confirmed chevrons stay beside their labels. Production build passed. Capture: [navbar alignment](../qa/navbar-chevron-alignment.png).


### Homepage bento — 23 October 2026

All eight module links remain mapped to their existing module routes. Three custom AI-generated photos are optimized as WebP (194,048 bytes combined), loaded lazily with intrinsic dimensions. Desktop 1440px review confirmed loaded images and eight cards; 768px uses two columns; 320px uses one column with no document or card overflow. Product visuals are decorative and sample profiles are labeled. Reduced-motion CSS disables hover translations and zoom. Vite production build passed (539 modules). Captures: [desktop](../qa/module-bento-desktop.png), [mobile](../qa/module-bento-mobile.png).


Bento artwork refinement: replaced the three human photographs with custom AI-generated abstract glass document, interview waveform and placement-network illustrations. Optimized WebP assets loaded successfully on desktop; 1440px and 390px reviews found no horizontal overflow. Existing module copy, links and animations retained. Production build passed. Capture: [AI artwork](../qa/module-bento-ai-art.png).


## Founder positioning update — 23 October 2026

- Hero: “360° AI Interview, Competency Analysis and Behavioural Insights”, with three linked capability cards.
- Primary audience messaging, navigation, footer and homepage cards now target institutions and employers. Removed student-access enquiry option and promotional prompt; retained the legacy student information URL with institution-managed access guidance.
- Persistent positioning saved in AGENTS.md and reflected in README.md and plan.md.
- `npm run build` passed. Initial output cleanup hit a transient OneDrive ENOTEMPTY error; the subsequent standard build succeeded.
- Local preview returned HTTP 200. Browser QA confirmed desktop headline and two-audience navigation; 390px mobile viewport showed all three feature cards and no horizontal overflow. Contact options were checked without submitting a form.
- Screenshots: `qa/institution-employer-hero.png` and `qa/institution-employer-hero-mobile.png`.
- This positioning update was verified locally; no Vercel publication was performed in this chat. Other concurrent workspace changes were preserved.

### Feature page variation — 23 October 2026

Updated Platform and all eight module pages with distinct product-specific hero visuals and capability layouts. Resume uses a paper-and-review composition; assessments use task tiles; interviews use realistic photography and a practice prompt; competencies use a 12-dimension matrix; coaching uses photography and a development plan; scorecards use an evidence dossier; placement uses a pipeline overview; recruitment uses a role-evidence table. Existing navy/blue/white branding and restrained green/gold accents are preserved. All source feature copy and organizational demo routes remain intact. Illustrative records and previews are labeled.

- Production build passed (542 modules). Git diff whitespace check passed.
- All nine routes checked at 320, 390, 768 and 1440px (36 route/viewport combinations): no document overflow or horizontally clipped headings/cards.
- Existing WebP photography loads successfully. Two initial 320px observations preceded image decode; settled rechecks confirmed both loaded.
- All nine primary demo buttons navigate to `/book-demo`; desktop details anchor updates to `#module-details`.
- Fixed React 18 image attribute casing warning with `fetchpriority`. Reduced-motion visitors retain the global motion override and unrotated resume sheet.
- QA evidence: `qa/feature-page-variation.json`; final screenshot: `qa/feature-interview-desktop.jpg`.
- Changes are local; production deployment was not performed in this task.
