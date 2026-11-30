import { COMPANY_NAME } from '../data/company';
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
  <Dialog.Root open={Boolean(policy)} onOpenChange={open=>{if(!open)setPolicy(null)}}>
   <Dialog.Portal><Dialog.Overlay/><Dialog.Content onCloseAutoFocus={event=>{event.preventDefault();const opener=openerRef.current;if(opener?.getClientRects().length)opener.focus();else headerRef.current?.querySelector('[data-nav-trigger]')?.focus()}}>
    <Dialog.Close className="dialog-close" aria-label="Close"><X/></Dialog.Close>
    <div className="eyebrow">V CAMPUS</div><Dialog.Title>{policy}</Dialog.Title>
    <Dialog.Description>v campus is operated by {COMPANY_NAME}. Final {policy} content is awaiting approval. {DIRECT_SUBMISSION?'Contact and demo requests are submitted through Formspree.':'Contact and demo forms prepare an email draft that you review and send using your email app.'} Our enquiry address is {DEMO_RECIPIENT}. For questions about your enquiry, email this address.</Dialog.Description>
    <Dialog.Close asChild><Button variant="outline">Continue exploring</Button></Dialog.Close>
   </Dialog.Content></Dialog.Portal>
  </Dialog.Root>
 </>;
}
