import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const read = route => readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8');
test('post-interview cards reach rendered feature sections before audiences', async () => {
 const home = await read('');
 const feature = await read('placement-sentiment-360');
 assert.ok(home.indexOf('id="post-interview-title"') > home.indexOf('id="solutions"'));
 assert.ok(home.indexOf('id="post-interview-title"') < home.indexOf('id="audiences"'));
 for (const anchor of ['experience', 'cohorts', 'coaching', 'progress']) {
  assert.ok(home.includes(`href="/placement-sentiment-360#${anchor}"`));
  assert.ok(feature.includes(`id="${anchor}"`));
 }
 assert.match(feature, /href="\/book-demo"/);
 assert.match(feature, /rel="canonical" href="https:\/\/www\.vcampus.si\/placement-sentiment-360"/);
 assert.doesNotMatch(feature, /Executive Pulse|role="tablist"|<canvas/);
 for (const html of [home, feature]) assert.equal((html.match(/id="footer-faq"/g) || []).length, 1);
 assert.match(feature, /never use it to rank, reject or disadvantage candidates/);
});

test('related solution pages link to sentiment without exposing private feedback as hiring evidence', async () => {
 for (const route of ['ai-interviews', 'ai-assessments', 'ai-career-coach', 'candidate-scorecard', 'placement-command-center', 'recruitment-intelligence']) {
  assert.match(await read(`solutions/${route}`), /href="\/placement-sentiment-360"/);
 }
 assert.match(await read('solutions/candidate-scorecard'), /Keep voluntary sentiment, motivation check-ins and sensitive comments out of recruiter-facing profiles/);
 assert.match(await read('solutions/ai-career-coach'), /student acknowledgment/);
});
test('student career workflow presents all eleven stages in order with playback controls', async () => {
 const html = await read('career-intelligence');
 const workflow=html.match(/<ol[^>]*class="career-workflow-stages"[^>]*>([\s\S]*?)<\/ol>/)?.[1];
 assert.ok(workflow, 'The career workflow is rendered before JavaScript loads');
 const stages=['Profile &amp; aspirations','Resume intelligence','Role requirements','AI interview','Evidence-based assessment','Skill gap analysis','AI coaching','Reassessment','Career readiness','Placement workflows','Outcome insights'];
 let previous=-1;
 for(const stage of stages){const index=workflow.indexOf(stage);assert.ok(index>previous,stage);previous=index;}
 assert.equal((workflow.match(/<button\b/g)||[]).length,11);
 assert.match(html,/Pause workflow animation/);
 assert.match(html,/Illustrative journey/);
});
test('homepage presents six linked capabilities without the video', async () => {
 const html = await read('');
 const cards = [...html.matchAll(/<article class="feature-bento__card"[^>]*>([\s\S]*?)<\/article>/g)];
 assert.equal(cards.length, 6);
 assert.match(cards[0][0], /data-span="2"/);
 assert.match(cards[0][1], /href="\/solutions\/ai-career-coach"/);
 assert.ok(cards.every(([, card]) => !card.includes('href="/solutions/ai-resume-intelligence"')));
 const links = cards.map(([, card]) => {
  const matches = [...card.matchAll(/<a class="feature-bento__link" href="([^"]+)"/g)];
  assert.equal(matches.length, 1);
  return matches[0];
 });
 for (const [, href] of links) assert.match(await read(href.slice(1)), /<h1[\s>]/);
 assert.doesNotMatch(html, /class="sales-video-section"/);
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

test('homepage displays a dashboard image with side controls and no bottom toolbar', async () => {
 const html = await read('');
 assert.match(html, /<figure class="hero-dashboard-space"/);
 assert.match(html, /src="\/images\/dashboard-previews\/ai-interview-panel-1600\.webp"/);
 assert.doesNotMatch(html, /dashboard-preview-toolbar|Choose a dashboard preview/);
 assert.match(html, /aria-label="Previous dashboard preview"/);
 assert.match(html, /aria-label="Next dashboard preview"/);
});
test('governance belongs on implementation and is linked from platform', async () => {
 const html = await read('implementation');
 for (const phrase of ['ERP/SIS integration','SSO where supported','retention controls','appeal/correction workflows','No automated rejection']) assert.ok(html.includes(phrase), phrase);
 assert.match(await read('platform'), /href="\/implementation#governance"/);
});

test('homepage presents all twelve innovations after the six pillars', async () => {
 const html = await read('');
 const innovations = html.match(/<section id="career-innovations"[\s\S]*?(?=<section class="section autonomous-initiatives")/)?.[0];
 assert.ok(innovations);
 assert.match(innovations, /<h2 id="career-innovations-title">Super Intelligence<\/h2>[\s\S]*?class="innovation-grid"[\s\S]*?id="student-improvement"/);
 assert.match(html, /<section class="hero">[\s\S]*?<\/section>\s*<section class="placement-agent-spotlight"[\s\S]*?href="\/solutions\/placement-intelligence"[\s\S]*?<\/section>\s*<section id="solutions"/);
 assert.ok(html.indexOf('id="solutions"') < html.indexOf('id="career-innovations"'));
 assert.equal((innovations.match(/class="innovation-card"/g) || []).length, 12);
 for (const name of ['CareerTwin','ReadyScore','InterviewIQ','CoachAI','PlacementIQ','CareerPass','Job Description-to-Interview Intelligence','AI Skill Gap Forecasting','Multilingual Interview Coach','Recruiter Simulation Studio','Faculty &amp; Mentor Intervention Engine','Career Outcome Intelligence']) assert.ok(innovations.includes(name), name);
 const ids = [...html.matchAll(/<pattern id="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(ids.length, new Set(ids).size);
 assert.match(innovations, /Verification and sharing depend on the agreed deployment/);
 const closing = html.match(/<section class="closing home-closing"[^>]*>([\s\S]*?)<\/section><\/main><footer/)?.[1];
 assert.ok(closing, "The demo CTA is the last homepage section");
 assert.equal((closing.match(/<button\b/g) || []).length, 1);
 assert.match(closing, /<button[^>]*>Schedule a 30-Minute Demo[\s\S]*?<\/button>\s*$/);
 assert.doesNotMatch(closing, /<a\b/);
 assert.doesNotMatch(html, /class="ribbon-lanes"|id="approach"|class="student-journey-deep-dive"/);
});

test('Intelligence destinations render distinct content at their canonical routes', async () => {
 const home = await read('');
 assert.doesNotMatch(home, /aria-label="Dark mode"/);
 assert.match(home, /Request a 30-Minute Live Demo/);
 assert.match(home, /class="nav-trigger [^"]*nav-intelligence"[^>]*>[\s\S]*?<span>Intelligence<\/span>/);
 assert.match(await read('solutions/ai-interviews'), /class="interview-formats"/);
 assert.match(await read('solutions/ai-career-coach'), /id="coach-schedule-title"/);
 const career = await read('career-intelligence');
 assert.match(career, /rel="canonical" href="https:\/\/www\.vcampus\.si\/career-intelligence"/);
 for (const capability of ['CareerTwin', 'ReadyScore', 'CareerPass', 'Role alignment']) assert.ok(career.includes(capability), capability);
});
