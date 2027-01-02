import { COMPANY_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from '../data/company';
import { Link } from 'react-router-dom';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
import { faqs } from '../data/site-content';
import './footer-knowledge.css';

const columns=[['Platform',[['Platform overview','/platform'],['All solutions','/#solutions'],['For institutions','/for-institutions'],['For employers','/for-employers']]],['Company',[['About v campus','/about'],['Implementation','/implementation'],['Resources','/resources'],['Blogs','/blogs'],['Careers','/careers'],['Frequently asked questions','#footer-faq']]],['Connect',[['Book a demonstration','/book-demo'],['Contact us','/contact'],[CONTACT_PHONE,CONTACT_PHONE_HREF],[CONTACT_EMAIL,'mailto:'+CONTACT_EMAIL]]]];

export function Footer({onPolicy}) {
 return <footer className="global-footer">
  <div className="footer-knowledge">
   <section id="footer-faq" className="footer-faq" aria-labelledby="footer-faq-title">
    <div className="eyebrow">A LITTLE MORE CLARITY</div>
    <h2 id="footer-faq-title">Frequently asked questions.</h2>
    <p className="footer-faq-intro">About the platform, the evidence and your next step.</p>
    <Accordion type="multiple">{faqs.map(([question,answer])=><AccordionItem value={question} key={question}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent><p>{answer}</p></AccordionContent></AccordionItem>)}</Accordion>
    <p className="footer-faq-contact">Have a question about your organization? <Link to="/contact">Talk to us ↗</Link></p>
   </section>
   <section className="footer-blogs" aria-labelledby="footer-blogs-title">
    <span className="eyebrow">PERSPECTIVES & IDEAS</span>
    <h2 id="footer-blogs-title">Blogs.</h2>
    <div className="footer-blogs-empty"><span className="footer-blog-mark" aria-hidden="true">✳</span><h3>New perspectives,<br/>coming soon.</h3><p>Our first articles will appear here when published.</p></div>
    <Link className="footer-blogs-link" to="/blogs">Explore blogs <span aria-hidden="true">↗</span></Link>
   </section>
  </div>
  <div className="footer-brand"><Link to="/" aria-label="v campus home"><img src="/vcampus-logo.jpg" alt="v campus" width="768" height="282"/></Link><p>Campus to Corporate AI</p><small>AI interviews, competency analysis and behavioural insights<br/>for institutions and employers.</small></div>
  {columns.map(([heading,links])=><div key={heading}><h4>{heading}</h4>{links.map(([label,to])=>/^(tel|mailto):/.test(to)?<a key={to} href={to}>{label}</a>:<Link key={to} to={to}>{label}</Link>)}{heading==='Connect'&&<address className="contact-address">{CONTACT_ADDRESS}</address>}</div>)}
  <div className="footer-bottom"><span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span><div>{['Privacy Notice','Terms of Use','Cookie Notice'].map(label=><button key={label} onClick={()=>onPolicy(label)}>{label}</button>)}</div></div>
 </footer>;
}
