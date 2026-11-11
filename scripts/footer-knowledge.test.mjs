import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import helmet from 'react-helmet-async';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdtemp, writeFile, unlink, rmdir } from 'node:fs/promises';
import path from 'node:path';
const {HelmetProvider}=helmet;

// Compile the actual JSX for Node without starting a server or submitting forms.
const result=await build({stdin:{contents:`export {Footer} from './src/components/footer.jsx'; export {BlogsPage} from './src/components/site-pages.jsx'; export {faqs} from './src/data/site-content.js'; export {default as App} from './src/App.jsx';`,resolveDir:process.cwd()},alias:{'@':path.resolve('src')},bundle:true,platform:'node',format:'cjs',packages:'external',jsx:'automatic',loader:{'.css':'empty'},write:false});
const tempDir=await mkdtemp(path.join(process.cwd(),'node_modules/.footer-test-'));
const compiledFile=path.join(tempDir,'components.cjs');
after(async()=>{await unlink(compiledFile);await rmdir(tempDir)});
await writeFile(compiledFile,result.outputFiles[0].contents);
const {Footer,BlogsPage,faqs,App}=createRequire(import.meta.url)(compiledFile);
const render = component => renderToStaticMarkup(React.createElement(StaticRouter,{location:'/blogs'},React.createElement(HelmetProvider,null,component)));
const footer = render(React.createElement(Footer,{onPolicy:()=>{}}));

test('the shared footer contains every FAQ as an accessible, collapsed disclosure',()=>{
 assert.match(footer,/<footer[^>]*>[\s\S]*<section id="footer-faq"/);
 assert.equal((footer.match(/class="faq-trigger"/g)||[]).length,faqs.length);
 assert.equal((footer.match(/aria-expanded="false"/g)||[]).length,faqs.length);
 for(const [question] of faqs) assert.ok(footer.includes(question),question);
 const triggers=[...footer.matchAll(/<button\b[^>]*>/g)].map(match=>match[0]).filter(tag=>tag.includes('class="faq-trigger"'));
 assert.ok(triggers.every(tag=>tag.includes('type="button"')&&tag.includes('data-state="closed"')));
});

test('footer links reach the FAQ anchor and an empty blog destination',()=>{
 assert.match(footer,/href="\/blogs"/);
 assert.match(footer,/href="\/blogs#footer-faq"/);
 assert.match(footer,/Our first articles will appear here when published/);
 assert.doesNotMatch(footer,/href="\/faq"/);
});

test('the blog page is an honest empty state without fabricated articles',()=>{
 const markup=render(React.createElement(BlogsPage));
 assert.match(markup,/<main[^>]*class="blogs-page"/);
 assert.match(markup,/There are no blog posts yet/);
 assert.doesNotMatch(markup,/<article\b/);
});

test('legacy FAQ URLs redirect to the footer and Blogs has a route',()=>{
 const layout=React.Children.toArray(App().props.children).find(child=>typeof child.props.children==='function');
 assert.ok(layout);
 const routes=layout.props.children({onDemo:()=>{},onPolicy:()=>{}});
 const entries=React.Children.toArray(routes.props.children);
 const faq=entries.find(entry=>entry.props.path==='/faq');
 assert.equal(faq.props.element.props.to,'/#footer-faq');
 assert.equal(faq.props.element.props.replace,true);
 assert.ok(entries.find(entry=>entry.props.path==='/blogs'));
});
