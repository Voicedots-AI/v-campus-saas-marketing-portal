import { FeatureCard } from './ui/grid-feature-cards';
import { GradientBackground } from './ui/marine-foam';
import { StudentImprovementJourney } from './student-improvement-journey';
import { UserRound, Brain, Sparkles, FileText, Briefcase, Mic, LayoutDashboard, Compass } from './brand-marks';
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
 return <section id="career-innovations" className="section career-innovations" aria-labelledby="career-innovations-title">
   <div className="innovation-features">
    <div className="innovation-backdrop"><GradientBackground /></div>
    <div className="innovation-features-heading">
     <p>Signature Career Intelligence Innovations</p>
     <h2 id="career-innovations-title">Super Intelligence</h2>
    </div>
    <div className="innovation-grid">
     {features.map(feature=><FeatureCard feature={feature} key={feature.title}/>)}
    </div>
    <p className="innovation-context">Verification and sharing depend on the agreed deployment. Readiness indicators require human review.</p>
   </div>
   <StudentImprovementJourney />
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
      <h2 id="autonomous-initiatives-title">Advanced Autonomous e Initiatives</h2>
      <div className="innovation-grid">
        {autonomousInitiatives.map(feature => <FeatureCard feature={feature} key={feature.title} />)}
      </div>
    </section>
  );
}
