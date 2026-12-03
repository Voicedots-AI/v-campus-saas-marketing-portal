# v campus SaaS Marketing Portal

React + Vite + Tailwind CSS marketing site for Campus to Corporate AI. The local implementation includes Home, Platform, eight modules, audience/company pages, FAQ, resources, email-connected contact and demo request forms and a 404 view.

## Run locally

Requires Node 20 or later.

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://127.0.0.1:5173/`.

```powershell
npm run build
npm run preview
npm audit
```

The production preview normally uses port 4173. Keep the dev server running when using its preview URL.

## Positioning

The website targets **institutions and employers**, with **360° AI Interview, Competency Analysis and Behavioural Insights** as the lead message. Students participate through institution-managed workflows; individual student registrations are not a marketing objective. Persistent guidance is saved in [AGENTS.md](AGENTS.md).

## Project guide

| File or folder | Purpose |
| --- | --- |
| `plan.md` | Current feature specifications and scope. |
| `to-do.md` | Verified progress and remaining acceptance/launch dependencies. |
| `docs/verification.md` | Local QA results, reproducible checks and limitations. |
| `docs/history/` | Preserved earlier plans and checklists. |
| `src/App.jsx` | Central route table. |
| `src/components/layout.jsx` | Shared announcement, navigation, footer, policy dialog and route focus. |
| `src/components/home-page.jsx` | Homepage composition. |
| `src/components/journey-comparison.jsx` | Homepage film/play control and retained scroll-animation comparison, with accessible keyboard tabs. |
| `src/data/` | Source-based product, module, audience and FAQ content. |
| `src/theme.css`, `src/ui-theme.css` | Semantic colors and shared UI surfaces/focus styles. |
| `qa/` | Route and internal-link audit evidence. |
| `scripts/video/` | Reproducible local explainer artwork, timing, narration and encoding workflow. |
| `public/video-preview.html`, `public/media/` | Separate 60-second video review page, MP4, poster, captions and transcript. |

## Delivery boundaries

This is a marketing website. Dashboard/student metrics are illustrative; no live SaaS records or hiring decisions are implemented. A demo enquiry does not reserve a calendar slot. The previous FormSubmit delivery path is retired in this local update.

### Enquiry delivery
Contact and demo forms submit directly to Web3Forms using the public form access key in `src/data/company.js`. The recipient is configured in the Web3Forms account associated with that key; confirm it is mohasina@voicedots.io in the provider dashboard. This access key is intended for client-side forms, not an SMTP password. Do not replace it with server credentials.

Both forms retain validation, loading, success and error states. A success message appears only after a positive Web3Forms response. Requests do not open the visitor's email app. Existing call, WhatsApp and direct-email links remain available. Provider acceptance does not independently confirm inbox delivery. No DNS records, mailbox settings or existing emails are changed.

Run `node --test scripts/demo-request.test.js scripts/enquiry-validation.test.js scripts/*.test.mjs` and `npm run build` before publishing. Verify inbox receipt after deploying. The earlier email-draft helper remains available only as a fallback when no access key is supplied; the supplied production key enables direct submission by default.
