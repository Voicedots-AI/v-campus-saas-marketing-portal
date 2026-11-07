# Search visibility rollout

Implemented locally on 26 October 2026:
- Build-time rendering of real React routes, including page text and navigation links.
- Unique page titles/descriptions, canonical production URLs, Open Graph and Twitter cards.
- WebSite (v campus / vcampus) and Organization (Voicedots Infotech) structured data.
- robots.txt and generated sitemap.xml; empty blog/resource collections excluded and noindexed until content is published.
- Prerendered error page and Vercel HTTP 404 fallback; legacy FAQ redirect retained.

Run `npm run build` then `node --test scripts/seo.test.mjs`.
No new dependencies. The development server still uses normal Vite rendering; generated HTML is in dist.

After production deployment:
1. Verify https://vcampus.si/ and key deep links return 200, nonexistent URLs return 404, and robots.txt/sitemap.xml serve the correct types.
2. Verify domain routing for www.vcampus.si: it should redirect permanently to https://vcampus.si/ while retaining paths and queries. Canonicals use the apex domain.
3. Verify ownership of vcampus.si in Google Search Console using the exact DNS TXT token Google provides. Do not invent a token.
4. Submit https://vcampus.si/sitemap.xml and inspect/request indexing for the homepage, platform, institutional and employer pages.
5. Review indexing exclusions, Google-selected canonicals and crawl errors. Track branded impressions (v campus / vcampus) and qualified demo enquiries before interpreting ranking changes.
6. Publish substantive, reviewed articles around institutional AI interviews, competency evidence and employer evaluation, with real authorship. Remove the collection noindex and add to sitemap when substantive content is available.
7. Add verified official company profiles and relevant institution/partner links when available. Avoid fabricated reviews, credentials, keyword stuffing or paid link schemes.

Search tools surfaced a www-domain result but could not retrieve live site content. This is not proof of Google's current index status; Search Console is required to diagnose the user's specific search experience. No Search Console access was available in this session. Rankings and correction of misspelled queries cannot be guaranteed.

