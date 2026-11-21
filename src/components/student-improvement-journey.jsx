import { Link } from 'react-router-dom';
import { ArrowRight } from './brand-marks';
import { StudentCareerWorkflow } from './ui/student-career-workflow';
import './student-improvement-journey.css';


const overviewSteps = [
 ['Prepare', 'Build a career profile, review your resume and understand role requirements.'],
 ['Practise & Improve', 'Practise interviews, review competency evidence and follow a personalized coaching plan.'],
 ['Connect to Opportunities', 'Bring readiness evidence into institution-managed placement and recruitment workflows.'],
];

export function StudentImprovementJourney({ compact = false }) {
 if (compact) return (
  <section id="student-improvement" className="section student-improvement journey-overview" aria-labelledby="student-improvement-title">
   <div className="eyebrow">FROM ASPIRATION TO OPPORTUNITY</div>
   <h2 id="student-improvement-title">From preparation to opportunity.</h2>
   <ol className="journey-overview-steps">
    {overviewSteps.map(([title, description]) => (
     <li key={title}><h3>{title}</h3><p>{description}</p></li>
    ))}
   </ol>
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
