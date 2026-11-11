import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const read = route => readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8');
test('student career workflow presents all eleven stages in order with playback controls', async () => {
 const html = await read('');
 const workflow=html.match(/<ol[^>]*class="career-workflow-stages"[^>]*>([\s\S]*?)<\/ol>/)?.[1];
 assert.ok(workflow, 'The career workflow is rendered before JavaScript loads');
 const stages=['Profile &amp; aspirations','Resume intelligence','Role requirements','AI interview','Evidence-based assessment','Skill gap analysis','AI coaching','Reassessment','Career readiness','Placement workflows','Outcome insights'];
 let previous=-1;
 for(const stage of stages){const index=workflow.indexOf(stage);assert.ok(index>previous,stage);previous=index;}
 assert.equal((workflow.match(/<button\b/g)||[]).length,11);
 assert.match(html,/Pause workflow animation/);
 assert.match(html,/Illustrative journey/);
});
test('homepage presents six linked capabilities and keeps video before dashboard', async () => {
 const html = await read('');
 const cards = (html.match(/<a\b[^>]*>/g) || []).filter(tag => /class="[^"]*\bbento-card\b[^"]*"/.test(tag));
 const links = cards.map(tag => tag.match(/href="([^"]+)"/));
 assert.equal(links.length, 6);
 for (const [, href] of links) assert.match(await read(href.slice(1)), /<h1[\s>]/);
 assert.ok(html.indexOf('sales-video-section') < html.indexOf('dashboard-preview'));
 assert.match(html, /360° AI Interview/);
 assert.doesNotMatch(html, /href="\/for-students"/);
});
test('product pages explain evidence with labeled synthetic examples', async () => {
 for (const route of ['ai-interviews', 'ai-career-coach', 'competency-intelligence', 'candidate-scorecard', 'placement-command-center', 'recruitment-intelligence']) {
  const html = await read(`solutions/${route}`);
  assert.match(html, /Illustrative workflow example/);
  assert.match(html, /Synthetic content showing how information connects/);
 }
});
test('platform and implementation pages explain qualified integration scope', async () => {
 assert.match(await read('platform'), /structured Excel or CSV imports/);
 assert.match(await read('implementation'), /Confirm supported formats/);
 assert.match(await read('implementation'), /participant consent/);
});

test('dashboard exposes five role tabs and labels demo records', async () => {
 const html = await read('');
 for (const name of ['Student dashboard','Placement officer dashboard','Management dashboard','Recruiter dashboard','Autonomous agent activity center']) assert.ok(html.includes(name), name);
 assert.match(html, /CareerPass/);
 assert.match(html, /Interview history/);
 assert.match(html, /Coaching plan/);
 assert.match(html, /synthetic illustrations/);
});
test('governance belongs on implementation and is linked from platform', async () => {
 const html = await read('implementation');
 for (const phrase of ['ERP/SIS integration','SSO where supported','retention controls','appeal/correction workflows','No automated rejection']) assert.ok(html.includes(phrase), phrase);
 assert.match(await read('platform'), /href="\/implementation#governance"/);
});

test('homepage highlights three distinct career intelligence capabilities', async () => {
 const html = await read('');
 const innovations = html.match(/<section id="career-innovations"[\s\S]*?<\/section>/)?.[0];
 assert.ok(innovations);
 assert.equal((innovations.match(/class="innovation-card"/g) || []).length, 3);
 for (const name of ['CareerTwin','ReadyScore','CareerPass']) assert.ok(innovations.includes(name), name);
 const ids = [...html.matchAll(/<pattern id="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(ids.length, new Set(ids).size);
 assert.match(innovations, /Verification and sharing depend on the agreed deployment/);
 assert.match(html, /class="feature-ribbon"(?:(?!<\/section>)[\s\S])*href="\/implementation"(?:(?!<\/section>)[\s\S])*<\/section><\/main><footer/);
 assert.doesNotMatch(html, /class="ribbon-lanes"|id="approach"|class="student-journey-deep-dive"/);
});

test('AI Studio destinations render distinct content at their canonical routes', async () => {
 const home = await read('');
 assert.match(home, /class="nav-trigger [^"]*nav-ai-studio"[^>]*>[\s\S]*?<span>AI Studio<\/span>/);
 assert.match(await read('solutions/ai-interviews'), /class="interview-formats"/);
 assert.match(await read('solutions/ai-career-coach'), /id="coach-schedule-title"/);
 const career = await read('career-intelligence');
 assert.match(career, /rel="canonical" href="https:\/\/vcampus\.si\/career-intelligence"/);
 for (const capability of ['CareerTwin', 'ReadyScore', 'CareerPass', 'Role alignment']) assert.ok(career.includes(capability), capability);
});
