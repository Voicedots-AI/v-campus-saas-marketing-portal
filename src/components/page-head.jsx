import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY_NAME } from '../data/company';

export function PageHead({ title = 'v campus | 360° AI Interviews & Competency Analysis', description = 'v campus helps institutions and employers connect 360° AI interviews, competency analysis and behavioural insights with career readiness and candidate evaluation.', noindex = false }) {
  const { pathname } = useLocation();
  const base = 'https://vcampus.si';
  const url = base + (pathname.replace(/\/+$/, '') || '/');
  const graph = [
    { '@type': 'Organization', '@id': `${base}/#organization`, name: COMPANY_NAME, url: base },
    { '@type': 'WebSite', '@id': `${base}/#website`, name: 'v campus', alternateName: ['vcampus', 'V Campus'], url: `${base}/`, publisher: { '@id': `${base}/#organization` } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, inLanguage: 'en' },
  ];
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description}/>
    <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}/>
    <link rel="canonical" href={url}/>
    <meta property="og:type" content="website"/>
    <meta property="og:site_name" content="v campus"/>
    <meta property="og:title" content={title}/>
    <meta property="og:description" content={description}/>
    <meta property="og:url" content={url}/>
    <meta property="og:image" content={`${base}/media/vcampus-explainer-poster.jpg`}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={title}/>
    <meta name="twitter:description" content={description}/>
    <meta name="twitter:image" content={`${base}/media/vcampus-explainer-poster.jpg`}/>
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
  </Helmet>;
}
