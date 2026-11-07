import fs from 'node:fs';
import { audiences, faqs } from '../../src/data/site-content.js';

const read = name => JSON.parse(fs.readFileSync(new URL(name, import.meta.url), 'utf8'));
const pages = read('../../src/data/pages.json');
const live = read('route-content.json');
const normalize = text => text.replace(/\s+/gu, ' ').trim();
const pack = normalize(fs.readFileSync(new URL('content-authority.txt', import.meta.url), 'utf8'));
const productResults = pages.map(page => {
  const text = normalize(live.find(item => item.path === page.path)?.text || '');
  const checks = [
    ['headline', page.headline], ['intro', page.intro], ['cta', page.cta],
    ...page.sections.flatMap(section => [
      ['heading', section.heading],
      ...section.paragraphs.map(value => ['paragraph', value]),
      ...section.features.map(value => ['feature', value]),
    ]),
  ];
  // Feature labels/descriptions are rendered as separate elements without the
  // source em dash. Check both exact text pieces; do not call that a copy loss.
  const present = value => value.split(' — ').every(part => text.includes(normalize(part)));
  return {
    path: page.path,
    checks: checks.length,
    missingFromLive: checks.filter(([, value]) => !present(value)),
    differsFromOriginalPack: checks.filter(([, value]) => !pack.includes(normalize(value))),
  };
});
const audienceResults = audiences.map(page => {
  const text = normalize(live.find(item => item.path === page.path)?.text || '');
  const checks = [page.headline, page.intro, page.cta, page.closing, page.closingCopy, ...page.sections.flat()];
  return { path: page.path, checks: checks.length, missingFromLive: checks.filter(value => !text.includes(normalize(value))) };
});
const faqText = normalize(read('faq-expanded.json').text);
const faqResults = faqs.map(([question, answer]) => ({ question, questionPresent: faqText.includes(normalize(question)), answerPresent: faqText.includes(normalize(answer)) }));
const known = new Set(live.map(item => item.path));
const links = [...new Set(live.flatMap(item => item.links))];
const unresolvedRoutes = links.filter(href => href.startsWith('/')).filter(href => {
  const path = new URL(href, 'https://vcampus.si').pathname;
  return !known.has(path) && !path.startsWith('/media/') && path !== '/video-preview.html';
});
const result = {
  method: 'Whitespace-normalized text presence, with exact feature label/description pieces checked separately. This is content coverage, not a screenshot or byte-for-byte document comparison.',
  products: productResults, audiences: audienceResults, faqs: faqResults,
  links: { uniqueHrefs: links.length, unresolvedRoutes },
};
fs.writeFileSync(new URL('content-parity.json', import.meta.url), JSON.stringify(result, null, 2));
console.log(JSON.stringify({
  productItems: productResults.reduce((sum, item) => sum + item.checks, 0),
  productMissing: productResults.flatMap(item => item.missingFromLive),
  audienceItems: audienceResults.reduce((sum, item) => sum + item.checks, 0),
  audienceMissing: audienceResults.flatMap(item => item.missingFromLive),
  faqAnswers: faqResults.length,
  faqMissing: faqResults.filter(item => !item.questionPresent || !item.answerPresent),
  originalPackDifferences: productResults.filter(item => item.differsFromOriginalPack.length),
  links: result.links,
}, null, 2));
