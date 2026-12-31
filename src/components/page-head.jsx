import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY_NAME } from '../data/company';
import pages from '../data/pages.json';
import { portfolioDestinations } from '../data/portfolio';
import { SITE_ORIGIN, canonicalUrl } from '../data/seo';

export function PageHead({ title = 'VCampus | AI Placement Platform for Colleges & Employers', description = 'VCampus connects 360° AI interviews, competency analysis and behavioural insights with campus placements and human-led recruitment.', socialTitle = title, socialDescription = description, socialImage = '/media/vcampus-explainer-poster.jpg', socialImageAlt = 'V Campus: students prepare, institutions guide career readiness and recruiters review evidence.', socialImageWidth = 1920, socialImageHeight = 1080, breadcrumbItems, noindex = false }) {
  const { pathname } = useLocation();
  const base = SITE_ORIGIN;
  const url = canonicalUrl(pathname);
  const image = `${base}${socialImage}`;
  const imageAlt = socialImageAlt;
  const modulePage = pages.find(page => page.path === pathname) || portfolioDestinations.find(page=>page.path===pathname) || (pathname === '/solutions/ai-group-discussions' ? { name: 'AI Group Discussions' } : null);
  const breadcrumbs = breadcrumbItems ? breadcrumbItems.map(({name, path}) => ({name, item: `${base}${path}`})) : pathname === '/placement-sentiment-360' ? [
    { name: 'Home', item: `${base}/` },
    { name: 'Placement Intelligence', item: `${base}/solutions/placement-command-center` },
    { name: 'Placement Sentiment 360°', item: url },
  ] : modulePage && !noindex ? [
    { name: 'Home', item: `${base}/` },
    ...(pathname === '/platform' ? [] : [{ name: 'Platform', item: `${base}/platform` }]),
    { name: modulePage.name, item: url },
  ] : null;
  const graph = [
    { '@type': 'Organization', '@id': `${base}/#organization`, name: COMPANY_NAME, url: base, logo: { '@type': 'ImageObject', url: `${base}/vcampus-logo.jpg` } },
    { '@type': 'WebSite', '@id': `${base}/#website`, name: 'VCampus', alternateName: ['V Campus', 'vcampus.si'], url: `${base}/`, publisher: { '@id': `${base}/#organization` } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, inLanguage: 'en', primaryImageOfPage: { '@id': `${base}/#sharing-image` }, ...(breadcrumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}) },
    { '@type': 'ImageObject', '@id': `${base}/#sharing-image`, url: image, width: socialImageWidth, height: socialImageHeight, caption: imageAlt },
    ...(breadcrumbs ? [{ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: breadcrumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) }] : []),
  ];
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description}/>
    <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}/>
    <link rel="canonical" href={url}/>
    <meta property="og:type" content="website"/>
    <meta property="og:site_name" content="VCampus"/>
    <meta property="og:title" content={socialTitle}/>
    <meta property="og:description" content={socialDescription}/>
    <meta property="og:url" content={url}/>
    <meta property="og:locale" content="en_IN"/>
    <meta property="og:image" content={image}/>
    <meta property="og:image:secure_url" content={image}/>
    <meta property="og:image:type" content="image/jpeg"/>
    <meta property="og:image:width" content={socialImageWidth}/>
    <meta property="og:image:height" content={socialImageHeight}/>
    <meta property="og:image:alt" content={imageAlt}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={socialTitle}/>
    <meta name="twitter:description" content={socialDescription}/>
    <meta name="twitter:image" content={image}/>
    <meta name="twitter:image:alt" content={imageAlt}/>
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
  </Helmet>;
}
