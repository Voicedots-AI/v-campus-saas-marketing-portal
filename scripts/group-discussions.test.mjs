import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const route = '/solutions/ai-group-discussions';
const read = path => readFile(`dist/${path ? `${path}/` : ''}index.html`, 'utf8');

test('group discussion page is discoverable from the homepage, related modules and sitemap', async () => {
 for (const path of ['', 'solutions/recruitment-intelligence', 'solutions/ai-interviews', 'solutions/ai-assessments', 'solutions/candidate-scorecard', 'solutions/placement-command-center']) {
  const html = await read(path);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  const target = path === 'solutions/recruitment-intelligence' ? `${route}#management` : route;
  assert.ok(main?.includes(`href="${target}"`), `Missing contextual link on /${path}`);
 }
 assert.ok((await readFile('dist/sitemap.xml', 'utf8')).includes(`https://www.vcampus.si${route}`));
});

test('group discussion copy renders without JavaScript and keeps illustrative evidence distinct', async () => {
 const html = await read(route.slice(1));
 assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
 assert.match(html, /AI Group Discussion Intelligence for Multi-Round Campus Recruitment/);
 assert.match(html, /Illustrative discussion room/);
 assert.match(html, /No measured scores/);
 assert.match(html, /Earlier evidence stays intact/);
 assert.match(html, /exception, not an assumed low score/);
 assert.match(html, /href="\/book-demo"/);
 assert.equal((html.match(/class="gd-step-number"/g) || []).length, 8);
 const faq = html.match(/<section[^>]*class="section gd-faq"[^>]*>([\s\S]*?)<\/section>/)?.[1];
 assert.equal((faq?.match(/data-state="closed"[^>]*class="faq-trigger"/g) || []).length, 6);
});
