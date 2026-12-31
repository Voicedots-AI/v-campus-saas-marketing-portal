import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { portfolio, portfolioDestinations } from '../src/data/portfolio.js';

test('brochure mapping covers all 170 references once across 14 portfolio categories', () => {
 const ids=portfolio.flatMap(group=>group.features.map((_,i)=>group.start+i));
 assert.equal(portfolio.length,14);
 assert.deepEqual(ids,Array.from({length:170},(_,i)=>i+1));
 assert.equal(portfolio.find(group=>group.id==='medical').features.length,14);
 assert.ok(portfolio.every(group=>group.features.every(([name,copy])=>name&&copy)));
});

test('all portfolio destinations have crawlable content, governance and organizational demo links', async () => {
 const sitemap=await readFile('dist/sitemap.xml','utf8');
 for(const page of portfolioDestinations){
  const html=await readFile(`dist${page.path}/index.html`,'utf8');
  assert.match(html,/<h1[\s>]/);
  assert.ok(html.includes(`https://www.vcampus.si${page.path}`));
  assert.ok(sitemap.includes(`https://www.vcampus.si${page.path}`));
  assert.ok(html.includes('href="/book-demo"'));
  assert.ok(html.includes('href="/implementation#governance"'));
  for(const group of portfolio.filter(g=>page.groups.includes(g.id))) for(const [title] of group.features) assert.ok(html.includes(title.replaceAll('&','&amp;')),`${page.path}: ${title}`);
 }
});

test('homepage keeps broad 720-degree messaging, six capabilities and institution-managed medical use case', async () => {
 const home=await readFile('dist/index.html','utf8');
 assert.match(home,/360°.*?AI Interview, Competency Analysis and Behavioural Insights/);
 assert.match(home,/Competency Intelligence/);
 assert.match(home,/Behavioural &amp; Growth Insights/);
 assert.match(home,/Future-Ready Professionals/);
 assert.match(home,/One Student/);
 assert.doesNotMatch(home,/Proposed extension/);
 assert.doesNotMatch(home,/Healthcare|healthcare|170 capabilities|24 macro|student signup/i);
 assert.equal((home.match(/<article class="feature-bento__card"/g)||[]).length,6);
 const med=await readFile('dist/solutions/medscore-720/index.html','utf8');
 assert.doesNotMatch(med,/proposed extension|proposed medical|proposed support/i);
 assert.match(med,/do not provide clinical decision-making/);
 assert.match(med,/AETCOM-related educational support/);
});
