import { careerFeatures } from './data/career-ecosystem';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import pages from './data/pages.json';
import { audiences } from './data/site-content';
import { portfolioDestinations } from './data/portfolio';
import { careersJobs } from './data/careers';

export const routes = ['/', ...careerFeatures.map(f=>f.path), '/solutions/placement-intelligence', ...pages.map(p => p.path), ...audiences.map(p => p.path), ...portfolioDestinations.map(p=>p.path), '/solutions/ai-group-discussions', '/placement-sentiment-360', '/career-intelligence', '/about', '/implementation', '/blogs', '/resources', '/careers', ...careersJobs.map(job=>`/careers/${job.slug}`), '/contact', '/book-demo'];
export function render(url) {
  const context = {};
  const body = renderToString(<HelmetProvider context={context}><StaticRouter location={url}><App/></StaticRouter></HelmetProvider>);
  const { helmet } = context;
  return { body, head: [helmet.title, helmet.meta, helmet.link, helmet.script].map(part => part.toString()).join('\n') };
}
