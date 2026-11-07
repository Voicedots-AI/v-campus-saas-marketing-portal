import { Link } from 'react-router-dom';
import { ArrowRight } from './brand-marks';
import { StudentCareerWorkflow } from './ui/student-career-workflow';
import './student-improvement-journey.css';

const phases = [
  {
    number: '01',
    label: 'ASSESS & UNDERSTAND',
    title: 'Start with interview evidence',
    steps: [
      ['01', 'AI Avatar Interview', 'Complete a structured practice interview for the student’s target role.'],
      ['02', 'Score & competency review', 'See evidence across technical knowledge, problem solving, communication, domain knowledge and answer quality.'],
      ['03', 'Offer an AI Coach', 'Below the institution’s configured threshold, invite the student to explore coaching. They choose whether to begin.'],
    ],
  },
  {
    number: '02',
    label: 'PLAN & PRACTISE',
    title: 'Make improvement personal',
    steps: [
      ['04', 'Personal improvement plan', 'Set goals with the coach around clear, evidence-based development areas.'],
      ['05', 'Daily coaching schedule', 'Build a practical routine around the student’s goals and availability.'],
      ['06', 'Relevant practice', 'Connect lessons and exercises to syllabus topics, approved questions and placement-drive requirements.'],
    ],
  },
  {
    number: '03',
    label: 'TRACK & REASSESS',
    title: 'See progress over time',
    steps: [
      ['07', 'Choose a reattempt', 'Schedule up to three interview attempts according to institutional rules.'],
      ['08', 'Compare competencies', 'Update practice progress and review evidence after each interview.'],
      ['09', 'Review placement readiness', 'Bring the starting score, activities and reattempt results together for student and institution review.'],
    ],
  },
];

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
      <details className="student-journey-deep-dive"><summary>Inside the interview → coaching → reassessment cycle <span aria-hidden="true">+</span></summary><div className="student-journey-phases">
        {phases.map((phase) => (
          <article className="student-journey-phase" key={phase.number}>
            <div className="student-phase-heading"><span>{phase.number}</span><div><small>{phase.label}</small><h3>{phase.title}</h3></div></div>
            <ol>{phase.steps.map(([number, title, description]) => (
              <li key={number}>
                <span className="student-step-number">{number}</span>
                <div><h4>{title}</h4><p>{description}</p></div>
              </li>
            ))}</ol>
          </article>
        ))}
      </div></details>

      <div className="student-journey-context">
        <div><small>GROUNDED IN REAL CONTEXT</small><p>Syllabus · Question Bank · Drive requirements · Interview evidence</p></div>
        <div><small>TRANSPARENT RUBRICS</small><p>Technical · Problem solving · Communication · Domain · Answer quality</p></div>
        <div><small>STUDENT AND HUMAN AGENCY</small><p>Students choose their schedule. Readiness informs support; it does not decide placement eligibility.</p></div>
      </div>

      <Link className="student-journey-link" to="/solutions/ai-career-coach">Explore the AI Career Coach journey <ArrowRight size={17}/></Link>
    </section>
  );
}
