import { FeatureCard } from './ui/grid-feature-cards';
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
    <div className="innovation-features-heading">
     <p>Signature Career Intelligence Innovations</p>
     <h2 id="career-innovations-title">Super Intelligence</h2>
    </div>
    <div className="innovation-grid">
     {features.map(feature=><FeatureCard feature={feature} key={feature.title}/>)}
    </div>
    <p className="innovation-context">Verification and sharing depend on the agreed deployment. Readiness indicators require human review.</p>
   </div>
   <StudentImprovementJourney compact />
 </section>;
}


export function AutonomousInitiatives() {
 return (
  <section className="section autonomous-initiatives" aria-labelledby="autonomous-initiatives-title">
   <div className="placement-coordination-card">
    <div className="placement-coordination-copy">
     <span className="placement-coordination-mark"><Sparkles size={28}/></span>
   <h2 id="autonomous-initiatives-title">AI-assisted placement coordination</h2>
   <p className="autonomous-summary">Help placement teams coordinate preparation, opportunities and follow-ups. Use job requirements to recommend role-specific practice, identify students who may benefit from mentor support, and surface reminders and pending actions.</p>

    </div>
    <ul className="placement-coordination-actions">
     <li><span className="placement-coordination-action-icon"><Briefcase size={24}/></span><div><h3>Role-specific preparation</h3><p>Connect job requirements to focused practice.</p></div></li>
     <li><span className="placement-coordination-action-icon"><UserRound size={24}/></span><div><h3>Timely mentor support</h3><p>Identify where guidance can help students progress.</p></div></li>
     <li><span className="placement-coordination-action-icon"><LayoutDashboard size={24}/></span><div><h3>Clear next actions</h3><p>Bring reminders and pending follow-ups into view.</p></div></li>
    </ul>
    <p className="autonomous-summary autonomous-summary-note">Recommendations use consented data and institutional permissions. People review consequential external actions and recruitment decisions.</p>
   </div>
  </section>
 );
}
