import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, Brain, Compass, Sparkles, UserRound, Briefcase, LayoutDashboard } from './brand-marks';
import { StudentCareerWorkflow } from './ui/student-career-workflow';
import './student-improvement-journey.css';


const overviewSteps = [
 ['Assess', 'Practise interviews and gather role-relevant evidence.', Brain, '/solutions/ai-assessments'],
 ['Understand', 'See strengths, gaps and observable professional behaviours.', Compass, '/solutions/competency-intelligence'],
 ['Coach & Mentor', 'Turn priorities into supported practice and agreed actions.', Sparkles, '/solutions/ai-career-coach'],
 ['Reassess', 'Compare progress against the same criteria.', UserRound, '/placement-sentiment-360#progress'],
 ['Discuss & Place', 'Connect approved students to GD and recruitment rounds.', Briefcase, '/solutions/ai-group-discussions'],
 ['Measure Growth', 'Use development and outcome evidence to improve support.', LayoutDashboard, '/solutions/placement-command-center'],
];

export function StudentImprovementJourney({ compact = false }) {
 const [activeStep, setActiveStep] = useState(null);
 if (compact) return (
  <section id="student-improvement" className="section student-improvement journey-overview" aria-labelledby="student-improvement-title">
   <div className="eyebrow">FROM ASPIRATION TO OPPORTUNITY</div>
   <h2 id="student-improvement-title">Every step connected.<br/>Every student moving forward.</h2>
   <div className="journey-reference-map">
   <svg className="journey-reference-wire" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="journey-brand-path"><stop stopColor="#1c50a0"/><stop offset=".4" stopColor="#28a8df"/><stop offset=".7" stopColor="#2ca85d"/><stop offset="1" stopColor="#1c50a0"/></linearGradient></defs><path d="M35 180 H105 Q120 180 120 195 V315 Q120 330 135 330 H205 Q220 330 220 315 V80 Q220 65 235 65 H335 Q350 65 350 80 V315 Q350 330 365 330 H535 Q550 330 550 315 V80 Q550 65 565 65 H735 Q750 65 750 80 V165 Q750 180 765 180 H965"/></svg>
   <ol className="journey-overview-steps">
    {overviewSteps.map(([title, description, Icon, destination], index) => (
     <li key={title} className={activeStep===index?'is-active':''} onMouseEnter={()=>setActiveStep(index)} onMouseLeave={()=>setActiveStep(null)}>
      <h3><Link to={destination}>{title}</Link></h3>
      <Link to={destination} id={`journey-step-${index}`} className="journey-path-node" aria-label={`Explore ${title}`} aria-describedby={activeStep===index?`journey-detail-${index}`:undefined} onFocus={()=>setActiveStep(index)} onBlur={event=>{if(!event.currentTarget.parentElement.contains(event.relatedTarget))setActiveStep(null)}} onKeyDown={event=>{if(event.key==='Escape')setActiveStep(null)}}><Icon size={32}/></Link>
      <div id={`journey-detail-${index}`} className="journey-hover-panel" hidden={activeStep!==index}><div><Icon size={20}/><strong>{title}</strong></div><p>{description}</p><span>0{index+1} / Connected student development</span></div>
     </li>
    ))}
   </ol></div>
   <p>Listen to voluntary student feedback. Understand the competency evidence. Act through focused practice and mentor support, then reassess progress.</p>
   <Link className="student-journey-link" to="/career-intelligence#student-improvement">Explore the full career journey <ArrowRight size={17}/></Link>
  </section>
 );

  return (
    <section id="student-improvement" className="section student-improvement" aria-labelledby="student-improvement-title">
      <div className="student-journey-heading">
        <div>
          <div className="eyebrow">FROM ASPIRATION TO OPPORTUNITY</div>
          <h2 id="student-improvement-title">Student Career Development Journey.</h2>
        </div>
        <p>Follow the connections from a student’s first aspirations to development, career readiness and institutional outcome insights.</p>
      </div>

      <StudentCareerWorkflow />
      <Link className="student-journey-link" to="/solutions/ai-career-coach">Explore the AI Career Coach journey <ArrowRight size={17}/></Link>
    </section>
  );
}
