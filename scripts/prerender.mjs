import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

// Build real route content without a browser or additional dependencies.
const server = await createServer({ ssr: { noExternal: ['react-router', 'react-router-dom', 'react-helmet-async'], resolve: { conditions: ['module-sync', 'module', 'node', 'development'] } }, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { routes, render } = await server.ssrLoadModule('/src/entry-prerender.jsx');
  const template = (await readFile('dist/index.html', 'utf8')).replace(/<title>.*?<\/title>/s, '');
  for (const route of [...routes, '/404']) {
    const { body, head } = render(route);
    const destination = route === '/404' ? 'dist/404.html' : path.join('dist', route.slice(1), 'index.html');
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, template.replace('</head>', () => `${head}</head>`).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`));
  }
  const urls = routes.filter(route => !['/blogs', '/resources'].includes(route));
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(route => `  <url><loc>https://www.vcampus.si${route}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log(`Prerendered ${routes.length} pages, a 404 page and sitemap.xml.`);
} finally {
  await server.close();
}



