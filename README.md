# v campus SaaS Marketing Portal

React + Vite + Tailwind CSS marketing site for Campus to Corporate AI. The local implementation includes Home, Platform, eight modules, audience/company pages, FAQ, resources, UI-only contact/demo forms and a 404 view.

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

Forms validate in the browser but do not send or persist enquiries. Policy controls clearly identify pending legal content. All dashboard/student metrics are illustrative. No live SaaS records or hiring decisions are implemented here.

The site is deployed on Vercel: [https://v-campus-saas-marketing-portal.vercel.app](https://v-campus-saas-marketing-portal.vercel.app). The GitHub repository is connected for future deployments. Filesystem-first routing preserves static media and falls back to index.html for React routes; homepage, Platform, AI Assessments and the narrated MP4 returned HTTP 200. Forms remain UI-only. Final legal/contact details, operational claims and any custom domain remain review items.
