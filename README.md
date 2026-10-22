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

The site is local and unpublished. Before hosting, provide approved policies/contact details, confirm operational claims, complete final review and choose a domain/host. Configure that host to serve `index.html` for client-side routes while preserving asset files; verify deep-link refreshes on the chosen host. Do not point preview forms at a live service without an agreed integration.
