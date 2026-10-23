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
  <motion.div className="eyebrow" {...entrance(.05,12)}><span/> FOR INSTITUTIONS & EMPLOYERS</motion.div>
  <motion.h1 className="hero-positioning-title" {...entrance(.2,30)}>360° AI Interview,<br/>Competency Analysis and<br/><span>Behavioural Insights</span></motion.h1>
  <motion.p className="hero-sub" {...entrance(.5)}>Clearer readiness. Better-informed recruitment.</motion.p>
  <motion.p className="intro" {...entrance(.65)}>Help your institution build career readiness. Help your hiring team evaluate candidates.<br className="desktop"/> Connect interview evidence, competency analysis and behavioural insights in one platform.</motion.p>
  <motion.div className="actions" {...entrance(.85,16)}><Button onClick={onDemo}>Schedule a 30 Minute Demo <ArrowRight/></Button><Button variant="outline" asChild><a href="/platform">Explore the platform <ArrowRight/></a></Button></motion.div>
  <motion.div className="hero-notes" {...entrance(1,12)}><span><Check/> Institutional readiness</span><span><Check/> Candidate evidence</span><span><Check/> Human-led decisions</span></motion.div>
  <motion.div className="hero-feature-banner" aria-label="Core platform capabilities" {...entrance(1.1,12)}>
   <a href="/solutions/ai-interviews"><small>01 / INTERVIEW</small><strong>360° AI Interview</strong><p>Structured interviews, contextual follow-ups and evidence-linked feedback.</p><span>Explore interviews <ArrowRight size={16}/></span></a>
   <a href="/solutions/competency-intelligence"><small>02 / ANALYSE</small><strong>Competency Analysis</strong><p>Review demonstrated strengths and development needs across 12 dimensions.</p><span>Explore competencies <ArrowRight size={16}/></span></a>
   <a href="/solutions/competency-intelligence"><small>03 / UNDERSTAND</small><strong>Behavioural Insights</strong><p>Understand response evidence and identify areas for further assessment.</p><span>Explore behavioural evidence <ArrowRight size={16}/></span></a>
  </motion.div>
  </div>
 </div>;
}
