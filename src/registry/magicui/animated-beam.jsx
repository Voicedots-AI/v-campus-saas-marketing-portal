import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';

// JSX adaptation of the connecting-ref pattern from Magic UI Animated Beam.
// https://magicui.design/r/animated-beam.json
export function AnimatedBeam({containerRef,fromRef,toRef,curvature=0,reverse=false,duration=5,delay=0,startXOffset=0,startYOffset=0,endXOffset=0,endYOffset=0,gradientStartColor='var(--brand-blue)',gradientStopColor='var(--brand-green)',active=true,className}){
 const id=useId(),[geometry,setGeometry]=useState(null);
 useEffect(()=>{
  const container=containerRef.current,from=fromRef.current,to=toRef.current;
  if(!container||!from||!to)return;
  const update=()=>{
   const box=container.getBoundingClientRect(),a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
   if(!box.width||!box.height)return;
   const sx=a.left-box.left+a.width/2+startXOffset,sy=a.top-box.top+a.height/2+startYOffset,ex=b.left-box.left+b.width/2+endXOffset,ey=b.top-box.top+b.height/2+endYOffset;
   const next={width:box.width,height:box.height,path:`M ${sx},${sy} Q ${(sx+ex)/2},${sy-curvature} ${ex},${ey}`};
   setGeometry(old=>old?.path===next.path&&old?.width===next.width&&old?.height===next.height?old:next);
  };
  update();
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(update);
  [container,from,to].forEach(element=>observer?.observe(element));
  window.addEventListener('resize',update);
  return()=>{observer?.disconnect();window.removeEventListener('resize',update)};
 },[containerRef,fromRef,toRef,curvature,startXOffset,startYOffset,endXOffset,endYOffset]);
 if(!geometry)return null;
 return <svg className={cn('animated-beam',active&&'beam-active',reverse&&'beam-reverse',className)} aria-hidden="true" focusable="false" width={geometry.width} height={geometry.height} viewBox={`0 0 ${geometry.width} ${geometry.height}`} fill="none" style={{'--beam-duration':`${duration}s`,'--beam-delay':`${delay}s`}}>
  <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={geometry.width} y2="0"><stop stopColor={gradientStartColor}/><stop offset="1" stopColor={gradientStopColor}/></linearGradient></defs>
  <path className="beam-track" d={geometry.path} stroke="var(--border)" strokeWidth="1.5" strokeLinecap="round"/>
  <path className="beam-pulse" d={geometry.path} pathLength="100" stroke={`url(#${id})`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="12 88"/>
 </svg>;
}
