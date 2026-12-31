# Local SEO improvements — 31 December 2026

The working tree was clean at inspection, on commit `6739a29`. No software was installed, external settings changed, commits made or deployments initiated.

## Canonical host and live checks

Direct HTTP checks confirmed HTTPS apex `/` redirects permanently (308) to HTTPS www `/`. Apex `/platform?seo-check=1` also redirects to www, preserving the path and query. HTTPS www `/` returns 200. Retain **https://www.vcampus.si**: this matches the functioning redirect, existing canonical/social/schema URLs, robots declaration and successful 30-URL sitemap. Search Console's previously chosen apex canonical alone does not justify reversing these signals. The deployment link in `.vercel/project.json` identifies `v-campus-saas-marketing-portal`; the host redirect operates outside the checked-in routes. No duplicate redirect was added.

HTTP apex redirects to HTTPS apex first, then www (two hops). HTTP www redirects to HTTPS www. HTTPS www `/platform/` returns 200 rather than redirecting to the slashless version. Existing canonical URLs normalize trailing slashes. A deliberately missing path returned HTTP 404. Robots allows crawling and advertises the www sitemap. The live sitemap has 30 URLs.

## Local changes

- Share the canonical origin and pathname normalization between page metadata and sitemap generation (`src/data/seo.js`).
- Generate sitemap eligibility from rendered robots metadata rather than a hardcoded list of two excluded collections. Deduplicate canonical URLs. Output remains 30 URLs; no speculative URLs or fabricated modification dates were added.
- Deliver the initial interview dashboard using lossless WebP at 480, 800, 1200 and 1600 pixels, with `srcSet`, layout-based `sizes`, explicit dimensions, eager loading and high fetch priority in prerendered HTML. Other carousel images retain their existing paths and presentation. The original PNG is retained as a source asset.
- Wait for the current carousel image to load before starting its 1.5-second advance timer. This avoids replacing a slow-loading initial image before it arrives.
- Add sitemap uniqueness/exclusion and responsive image delivery/budget tests; update the existing dashboard assertion for the new asset.
- Include `scripts/optimize-interview-image.py` for reproducibility using the already available Pillow installation. This is optional maintenance tooling, not a new build dependency.

## Image measurements

Original 1600×900 PNG: **2,404,303 bytes**. Lossless WebP derivatives:

| Width | Bytes | Reduction versus original |
| --- | ---: | ---: |
| 480 | 156,340 | 93.5% |
| 800 | 376,054 | 84.4% |
| 1200 | 757,576 | 68.5% |
| 1600 | 1,088,640 | 54.7% |

Pillow's decoded RGB pixel comparison between the original and full-resolution WebP found no differences. Smaller variants use Lanczos resizing with the same 16:9 ratio; browser selection depends on viewport and device pixel ratio. The page's image fit and reserved frame dimensions are unchanged.

## Verification and follow-up

Run `npm run build`, then `node --test scripts/*.test.mjs scripts/*.test.js` and `git diff --check`. SEO checks cover crawlable HTML, canonical/schema/social URL agreement, unique titles, descriptions, social assets, breadcrumbs, noindex exclusions, robots, error fallback and the new image variants. Enquiry tests remain part of the suite.

No post-change mobile Lighthouse/PageSpeed or browser visual run has been performed, so the reported 14.8-second LCP is a user-supplied baseline, not a locally reproduced benchmark. Byte savings and full-size pixel equality are measured; improved field LCP and Google canonical selection remain unverified. Hero text still uses existing entrance animations and the JS/CSS bundles remain potential performance work requiring profiling.

After review and a separately authorized deployment: verify live response headers and responsive image selection at mobile/desktop DPRs, test carousel controls and loading on a throttled connection, and rerun mobile PageSpeed on the final www URL. In Search Console, inspect the www homepage and representative sitemap URLs, verify declared versus selected canonicals after recrawl, and request indexing where appropriate. Keep the already successful www sitemap. Consider consolidating HTTP apex into a single redirect and trailing-slash redirects after verifying Vercel routing/query preservation in a deployment preview; no external configuration changes were made here. Canonical consolidation can take time and cannot be guaranteed by source changes.
