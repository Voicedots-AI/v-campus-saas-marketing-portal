import { Link } from 'react-router-dom';
import { ArrowRight } from './brand-marks';
import { StudentCareerWorkflow } from './ui/student-career-workflow';
import './student-improvement-journey.css';

export function StudentImprovementJourney() {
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
