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
  <motion.div className="eyebrow" {...entrance(.05,12)}><span/> THE CONNECTED CAREER READINESS PLATFORM</motion.div>
  <motion.h1 {...entrance(.2,30)}>Student potential.<br/><span>Meet career possibility.</span></motion.h1>
  <motion.p className="hero-sub" {...entrance(.5)}>Turn student potential into career readiness.</motion.p>
  <motion.p className="intro" {...entrance(.65)}>Connect preparation, assessment and placement in one intelligent ecosystem.<br className="desktop"/> Give students a clearer path forward. Give institutions the evidence to guide it.</motion.p>
  <motion.div className="actions" {...entrance(.85,16)}><Button onClick={onDemo}>Schedule a 30 Minute Demo <ArrowRight/></Button><Button variant="outline" asChild><a href="/platform">Explore the platform <ArrowRight/></a></Button></motion.div>
  <motion.div className="hero-notes" {...entrance(1,12)}><span><Check/> Evidence-linked insights</span><span><Check/> Personalized preparation</span><span><Check/> Human-led decisions</span></motion.div>
  </div>
 </div>;
}
