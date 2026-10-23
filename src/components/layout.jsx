import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { Button } from './ui/button';
import * as Dialog from './ui/dialog';
import { X } from './brand-marks';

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
  <Helmet><title>v campus | Campus to Corporate AI</title><meta name="description" content="360° AI Interview, Competency Analysis and Behavioural Insights for institutions and employers. Connect career readiness with evidence-based candidate evaluation."/></Helmet>
  <a className="skip" href="#main">Skip to content</a>
  <Link className="announcement announcement-promo" to="/book-demo" aria-label="Book a demo now"><span className="announcement-copy">Book a demo now</span><span className="announcement-arrow" aria-hidden="true">↗</span></Link>
  <Navbar ref={headerRef} modules={modules} pages={pages} onDemo={onDemo}/>
  {children({onDemo,onPolicy})}
  <Footer onPolicy={onPolicy}/>
  <Dialog.Root open={Boolean(policy)} onOpenChange={open=>{if(!open)setPolicy(null)}}>
   <Dialog.Portal><Dialog.Overlay/><Dialog.Content onCloseAutoFocus={event=>{event.preventDefault();const opener=openerRef.current;if(opener?.getClientRects().length)opener.focus();else headerRef.current?.querySelector('[data-nav-trigger]')?.focus()}}>
    <Dialog.Close className="dialog-close" aria-label="Close"><X/></Dialog.Close>
    <div className="eyebrow">V CAMPUS</div><Dialog.Title>{policy}</Dialog.Title>
    <Dialog.Description>Final policy content is pending and will be added before launch. This local preview does not send or store enquiry data or use marketing cookies.</Dialog.Description>
    <Dialog.Close asChild><Button variant="outline">Continue exploring</Button></Dialog.Close>
   </Dialog.Content></Dialog.Portal>
  </Dialog.Root>
 </>;
}
