import { COMPANY_NAME, WHATSAPP_URL } from '../data/company';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageHead } from './page-head';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { Button } from './ui/button';
import { Component as SiteBackground } from './ui/background-snippets';
import * as Dialog from './ui/dialog';
import { X } from './brand-marks';
import { DEMO_RECIPIENT, DIRECT_SUBMISSION } from '../lib/demo-request';

export function Layout({modules,pages,children}) {
 const location=useLocation(),navigate=useNavigate();
 const [policy,setPolicy]=useState(null);
 const openerRef=useRef(null),headerRef=useRef(null),previousPath=useRef(location.pathname);
 const onDemo=()=>navigate('/book-demo');
 const onPolicy=(label='Privacy Notice')=>setPolicy(label);

 useEffect(()=>{
  const remember=event=>{if(!event.target.closest('[role=dialog]')){const button=event.target.closest('button');if(button)openerRef.current=button}};
  document.addEventListener('click',remember,true);
  return()=>document.removeEventListener('click',remember,true);
 },[]);

 useEffect(()=>{
  const main=document.getElementById('main');
  if(main)main.tabIndex=-1;
  if(previousPath.current!==location.pathname){main?.focus({preventScroll:true});previousPath.current=location.pathname}
  if(location.hash){
   let target;
   try{target=decodeURIComponent(location.hash.slice(1))}catch{return}
   const frame=requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
   return()=>cancelAnimationFrame(frame);
  }
  window.scrollTo({top:0,behavior:'instant'});
 },[location.pathname,location.hash]);

 return <>
  <SiteBackground/>
  {location.pathname==='/'&&<PageHead/>}
  <a className="skip" href="#main">Skip to content</a>
  <Navbar ref={headerRef} modules={modules} pages={pages} onDemo={onDemo}/>
  {children({onDemo,onPolicy})}
  <Footer onPolicy={onPolicy}/>
  <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp (opens in a new tab)">
   <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.91 11.91 0 0 0 12.04 0C5.45 0 .09 5.36.09 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.95 11.95 0 0 0 5.77 1.47h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.47-8.4ZM12.04 21.8a9.91 9.91 0 0 1-5.05-1.38l-.36-.21-3.72.97.99-3.63-.24-.38a9.9 9.9 0 0 1-1.52-5.22c0-5.48 4.46-9.94 9.95-9.94a9.88 9.88 0 0 1 7.03 2.91 9.88 9.88 0 0 1 2.9 7.04c0 5.48-4.46 9.94-9.98 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.3 1.26.49 1.69.62.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
   <span className="whatsapp-float-label">Enquire on WhatsApp</span>
  </a>
  <Dialog.Root open={Boolean(policy)} onOpenChange={open=>{if(!open)setPolicy(null)}}>
   <Dialog.Portal><Dialog.Overlay/><Dialog.Content onCloseAutoFocus={event=>{event.preventDefault();const opener=openerRef.current;if(opener?.getClientRects().length)opener.focus();else headerRef.current?.querySelector('[data-nav-trigger]')?.focus()}}>
    <Dialog.Close className="dialog-close" aria-label="Close"><X/></Dialog.Close>
    <div className="eyebrow">V CAMPUS</div><Dialog.Title>{policy}</Dialog.Title>
    <Dialog.Description>v campus is operated by {COMPANY_NAME}. Final {policy} content is awaiting approval. {DIRECT_SUBMISSION?'Contact and demo requests are submitted through Web3Forms.':'Contact and demo forms prepare an email draft that you review and send using your email app.'} Our enquiry address is {DEMO_RECIPIENT}. For questions about your enquiry, email this address.</Dialog.Description>
    <Dialog.Close asChild><Button variant="outline">Continue exploring</Button></Dialog.Close>
   </Dialog.Content></Dialog.Portal>
  </Dialog.Root>
 </>;
}
