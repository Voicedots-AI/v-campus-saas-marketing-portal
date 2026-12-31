import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {careerFeatures} from '../src/data/career-ecosystem.js';
const decode=text=>text.replaceAll('&amp;','&').replaceAll('&#x27;',"'");
test('all three feature cards precede PlacementAgent and point to dedicated pages',async()=>{
 const home=await readFile('dist/index.html','utf8');
 assert.ok(home.indexOf('ce-card-grid')<home.indexOf('placement-agent-spotlight'));
 for(const f of careerFeatures) assert.ok(home.includes(`href="${f.path}"`));
});
test('dedicated pages include the complete document feature sets and crawlable SEO',async()=>{
 const sitemap=await readFile('dist/sitemap.xml','utf8');
 assert.deepEqual(careerFeatures.map(f=>f.features.length),[7,9,9]);
 for(const f of careerFeatures){
  const html=decode(await readFile(`dist${f.path}/index.html`,'utf8'));
  for(const [heading,copy] of f.features){assert.ok(html.includes(heading),heading);assert.ok(html.includes(copy),heading);}
  assert.ok(html.includes(f.title));assert.ok(html.includes(f.description));
  assert.ok(html.includes(`https://www.vcampus.si${f.path}`));assert.ok(sitemap.includes(`https://www.vcampus.si${f.path}`));
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  if(f.id!=='mentor') assert.ok(html.includes(f.image));
  if(f.id==='mentor') assert.ok(!html.includes('THE MENTOR WORKSPACE'));
  if(f.id==='intern') assert.ok(!html.includes('interniq-student-journey.webp'));assert.ok(html.includes('BreadcrumbList'));
  assert.ok(!html.includes('ce-upcoming'));
 }
});
