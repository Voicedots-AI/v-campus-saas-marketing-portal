// Keep prerendered metadata and sitemap URLs on the verified production host.
export const SITE_ORIGIN = 'https://www.vcampus.si';
export const canonicalUrl = pathname => SITE_ORIGIN + (pathname.replace(/\/+$/, '') || '/');
