import { motion, useReducedMotion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight, Check } from './brand-marks';
import { StripedPattern } from '@/registry/magicui/striped-pattern';

export function HeroIntro({onDemo}) {
 const reduced=useReducedMotion();
 const entrance=(delay,distance=20)=>({initial:reduced?false:{opacity:0,y:distance},animate:{opacity:1,y:0},transition:{duration:reduced?0:1.15,delay:reduced?0:delay,ease:[.22,.61,.36,1]}});
 return <div className="hero-intro">
  <StripedPattern className="hero-striped-pattern" colors={['var(--brand-navy)','var(--brand-blue)','var(--brand-green)','var(--brand-gold)','var(--brand-red)']}/>
  <div className="hero-intro-content">
  <motion.div className="eyebrow" {...entrance(.05,12)}>V CAMPUS | Campus to Corporate AI</motion.div>
  <motion.h1 className="hero-positioning-title" {...entrance(.2,30)}><span className="hero-degree">360°</span> AI Interview Intelligence &amp; Career Readiness</motion.h1>
  <motion.h2 className="hero-sub" {...entrance(.5)}>Beyond AI Interviews. The Future of Career Intelligence.</motion.h2>
  <motion.p className="intro" {...entrance(.65)}>One intelligent ecosystem that discovers student potential, develops competencies, delivers personalized interview coaching, measures career readiness and connects students with career opportunities.</motion.p>
  <motion.p className="hero-promise" {...entrance(.75)}>From Student Potential to Professional Excellence.</motion.p>
  <motion.div className="actions" {...entrance(.85,16)}><Button onClick={onDemo}>Schedule a 30 Minute Demo <ArrowRight/></Button><Button variant="outline" asChild><a href="/platform">Explore the platform <ArrowRight/></a></Button></motion.div>
  <motion.div className="hero-notes" {...entrance(1,12)}><span><Check/> Institutional readiness</span><span><Check/> Candidate evidence</span><span><Check/> Human-led decisions</span></motion.div>

  </div>
 </div>;
}
