import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(`dist/${path}`, 'utf8');
test('all sitemap URLs have crawlable HTML and unique, matching metadata', async () => {
  const sitemap = await read('sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.ok(urls.length > 10);
  const titles = new Set();
  for (const url of urls) {
    assert.equal(new URL(url).origin, 'https://www.vcampus.si');
    const pathname = new URL(url).pathname;
    const html = await read(`${pathname.slice(1)}${pathname === '/' ? '' : '/'}index.html`);
    assert.equal((html.match(/<title[^>]*>/g) || []).length, 1, url);
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, url);
    assert.ok(html.includes(`href="${url}"`), url);
    assert.match(html, /<h1[\s>]/);
    assert.match(html, /name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /content="noindex/);
    const title = html.match(/<title[^>]*>(.*?)<\/title>/s)[1];
    assert.ok(!titles.has(title), `Duplicate title: ${title}`);
    titles.add(title);
    const schema = JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
    assert.equal(schema['@graph'].find(item => item['@type'] === 'WebPage').url, url);
    assert.ok(schema['@graph'].find(item => item['@type'] === 'Organization').logo.url.startsWith('https://www.vcampus.si/'));
    assert.ok(html.includes(`property="og:url" content="${url}"`), url);
    for (const field of ['og:image:alt', 'og:image:type', 'og:image:width', 'og:image:height']) {
      assert.equal([...html.matchAll(new RegExp(`property="${field}"`, 'g'))].length, 1, `${url}: ${field}`);
    }
    assert.match(html, /name="twitter:image:alt" content="[^"]+"/);
    const imageUrl = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.ok((await readFile(`dist${new URL(imageUrl).pathname}`)).length > 0);
    if (pathname.startsWith('/solutions/') || pathname === '/platform') {
      const trail = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList').itemListElement;
      assert.equal(trail[0].item, 'https://www.vcampus.si/');
      assert.equal(trail.at(-1).item, url);
      assert.deepEqual(trail.map(item => item.position), trail.map((_, index) => index + 1));
    }
    assert.match(html, /href="\/for-employers"/);
  }
});
test('empty collections and error page are not indexed', async () => {
  for (const file of ['blogs/index.html', 'resources/index.html', '404.html']) {
    assert.match(await read(file), /content="noindex, follow"/);
  }
});
test('robots advertises sitemap and production config declares a 404 fallback', async () => {
  assert.match(await read('robots.txt'), /Sitemap: https:\/\/www\.vcampus.si\/sitemap.xml/);
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.routes.at(-1).status, 404);
});

