import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from './ui/grid-feature-cards';
import { UserRound, Brain, Sparkles, FileText, Briefcase } from './brand-marks';
import './career-innovations.css';

const features = [
 {title:'CareerTwin — AI Career Digital Twin', icon:UserRound, description:'Living student competency profile spanning academic evidence, skills, projects, interviews, coaching and progress history.'},
 {title:'ReadyScore — Career Readiness Index', icon:Brain, description:'Explainable, role-specific readiness indicators with scoring rubrics, evidence, missing data and human review.'},
 {title:'CareerPass — Verified Career Passport', icon:FileText, description:'Student-controlled shareable competency evidence, verified achievements and recruiter access with consent.'},
];

export function CareerInnovations() {
 const reduced = useReducedMotion();
 return <section id="career-innovations" className="section career-innovations" aria-labelledby="career-innovations-title">
  <div className="innovation-heading"><div className="eyebrow">CONNECTED CAREER INTELLIGENCE</div><h2 id="career-innovations-title">Signature Career Intelligence Innovations</h2><p>See how a student’s evidence is organized, interpreted for a role and shared with authorized reviewers.</p></div>
  <motion.div className="innovation-grid" initial={reduced?false:{opacity:0,y:8,filter:'blur(4px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.8}}>
   {features.map(feature=><FeatureCard feature={feature} key={feature.title}/>)}
  </motion.div>
  <p className="innovation-context">Verification and sharing depend on the agreed deployment. Readiness indicators require human review.</p>
 </section>;
}

const autonomousInitiatives = [
  {
    title: 'Autonomous AI Placement Agent',
    icon: Sparkles,
    description: 'With consent and institutional permissions, monitor readiness, recommend suitable opportunities, prepare students for drives, coordinate reminders and surface pending actions. Human approval is required for consequential external actions.',
  },
  {
    title: 'AI Corporate Recruitment Intelligence',
    icon: Briefcase,
    description: 'Analyze publicly available or institution-provided job descriptions and recruitment requirements to recommend company- and role-specific preparation pathways.',
  },
  {
    title: 'Career Outcome Prediction & Intervention',
    icon: Brain,
    description: 'Use validated, explainable risk signals to recommend additional support and resource allocation; never use predictions as automatic hiring or exclusion decisions.',
  },
];

export function AutonomousInitiatives() {
  return (
    <section className="section autonomous-initiatives" aria-labelledby="autonomous-initiatives-title">
      <h2 id="autonomous-initiatives-title">Advanced Autonomous AI Initiatives</h2>
      <div className="innovation-grid">
        {autonomousInitiatives.map(feature => <FeatureCard feature={feature} key={feature.title} />)}
      </div>
    </section>
  );
}
