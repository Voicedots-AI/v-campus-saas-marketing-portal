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
    assert.match(html, /href="\/for-employers"/);
  }
});
test('empty collections and error page are not indexed', async () => {
  for (const file of ['blogs/index.html', 'resources/index.html', '404.html']) {
    assert.match(await read(file), /content="noindex, follow"/);
  }
});
test('robots advertises sitemap and production config declares a 404 fallback', async () => {
  assert.match(await read('robots.txt'), /Sitemap: https:\/\/vcampus.si\/sitemap.xml/);
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.routes.at(-1).status, 404);
});

