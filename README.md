# v campus SaaS Marketing Portal

React + Vite + Tailwind CSS marketing site for Campus to Corporate AI. The local implementation includes Home, Platform, eight modules, audience/company pages, FAQ, resources, a contact preview and an email-connected demo request form and a 404 view.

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

The `/book-demo` form validates in the browser and posts demo requests to FormSubmit for forwarding to `voicedotsio@gmail.com`. The contact form remains a local preview. Policy controls clearly identify pending legal content. All dashboard/student metrics are illustrative. No live SaaS records or hiring decisions are implemented here.

The site is deployed on Vercel: [https://v-campus-saas-marketing-portal.vercel.app](https://v-campus-saas-marketing-portal.vercel.app). The GitHub repository is connected for future deployments. Filesystem-first routing preserves static media and falls back to index.html for React routes; homepage, Platform, AI Assessments and the narrated MP4 returned HTTP 200. Demo email delivery requires the recipient to activate FormSubmit once; contact remains UI-only. Final legal/contact details, operational claims and any custom domain remain review items.

## Demo request email

The fixed recipient is `voicedotsio@gmail.com` in `src/lib/demo-request.js`. FormSubmit receives the submitted details and sends a table-format email; the visitor email becomes the reply address. The request includes selected solutions, scheduling preferences with timezone, requirements, and separate contact/marketing consent. No API key is embedded in the website.

Before launch, click **Activate Form** in the FormSubmit email sent to the recipient inbox. Activation is required before requests can be delivered. A success message is shown only when FormSubmit reports success; rejected requests and network failures preserve entries and offer retry/direct email. A demo request does not reserve a calendar slot.

Verify with `node --test scripts/demo-request.test.js` and `npm run build`. On 23 October 2026, five automated tests passed and the production build passed. The first live request returned an activation-required response. After the recipient confirmed activation, the live retest returned HTTP 200 with `success: "true"` and `The form was submitted successfully.` This confirms provider acceptance; inbox receipt was not independently inspected. Browser UI verification was unavailable because the in-app browser could not reach the local dev server.
