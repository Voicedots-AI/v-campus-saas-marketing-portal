import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from './ui/grid-feature-cards';
import { UserRound, Brain, Mic, Sparkles, LayoutDashboard, FileText, Briefcase, Compass } from './brand-marks';
import './career-innovations.css';

const features = [
 {title:'CareerTwin — AI Career Digital Twin', icon:UserRound, description:'Living student competency profile spanning academic evidence, skills, projects, interviews, coaching and progress history.'},
 {title:'ReadyScore — Career Readiness Index', icon:Brain, description:'Explainable, role-specific readiness indicators with scoring rubrics, evidence, missing data and human review.'},
 {title:'InterviewIQ — Interview Evidence Intelligence', icon:Mic, description:'Trace every competency insight back to relevant answers, rubric criteria and reviewer notes.'},
 {title:'CoachAI — Autonomous Career Coach', icon:Sparkles, description:'Assessment-to-coaching automation: detect gap, explain evidence, create plan, schedule practice, reassess and track progress.'},
 {title:'PlacementIQ — Institutional Command Center', icon:LayoutDashboard, description:'Department/batch readiness, upcoming drives, intervention priorities, funnel tracking and leadership reporting.'},
 {title:'CareerPass — Verified Career Passport', icon:FileText, description:'Student-controlled shareable competency evidence, verified achievements and recruiter access with consent.'},
 {title:'Job Description-to-Interview Intelligence', icon:Briefcase, description:'Parse role requirements, build competency maps, generate targeted practice and assess job-specific gaps.'},
 {title:'AI Skill Gap Forecasting', icon:Brain, description:'Early identification of preparation needs and recommended interventions; predictions must be validated and monitored.'},
 {title:'Multilingual Interview Coach', icon:Mic, description:'Interview practice and coaching across English and selected Indian languages, with language-appropriate evaluation.'},
 {title:'Recruiter Simulation Studio', icon:Briefcase, description:'Company/role-aligned recruitment simulations without implying proprietary employer access or exact prediction.'},
 {title:'Faculty & Mentor Intervention Engine', icon:Compass, description:'Authorized mentor alerts, student support plans and intervention follow-through.'},
 {title:'Career Outcome Intelligence', icon:LayoutDashboard, description:'Evaluate coaching participation, competency improvement, interview progression and placement outcomes.'},
];

export function CareerInnovations() {
 const reduced = useReducedMotion();
 return <section id="career-innovations" className="section career-innovations" aria-labelledby="career-innovations-title">
  <div className="innovation-heading"><div className="eyebrow">CONNECTED CAREER INTELLIGENCE</div><h2 id="career-innovations-title">Signature Career Intelligence Innovations</h2><p>From a living competency profile to focused coaching and institutional insight.</p></div>
  <motion.div className="innovation-grid" initial={reduced?false:{opacity:0,y:8,filter:'blur(4px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.8}}>
   {features.map(feature=><FeatureCard feature={feature} key={feature.title}/>)}
  </motion.div>
  <p className="innovation-context">Availability, supported languages, verification processes and automation scope depend on the agreed deployment. Predictive indicators require validation and monitoring; consequential decisions remain with authorized people.</p>
 </section>;
}
