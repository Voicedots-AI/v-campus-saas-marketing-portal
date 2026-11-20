import { StudentImprovementJourney } from './student-improvement-journey';
import { Link } from 'react-router-dom';
import { PageHead } from './page-head';
import { Button } from './ui/button';
import { ArrowRight, Brain, Compass, FileText, UserRound } from './brand-marks';

const capabilities = [
  ['CareerTwin', 'A profile that develops over time', 'Bring together academic evidence, projects, interview responses and coaching history to see how demonstrated skills develop.', UserRound],
  ['ReadyScore', 'Readiness for a specific role', 'Use role criteria and rubric-linked evidence to explain what a student has demonstrated and where more assessment would help.', Brain],
  ['CareerPass', 'Evidence students can share', 'Organize accomplishments and supporting evidence for authorized review. Verification and sharing depend on the agreed workflow.', FileText],
  ['Role alignment', 'A clear basis for comparison', 'Connect job requirements to evidence from interviews, projects and assessments so reviewers know what to explore next.', Compass],
];

export function CareerIntelligencePage({ onDemo }) {
  return <main id="main" className="career-intelligence">
    <PageHead title="Career Intelligence | v campus" description="Explore CareerTwin, ReadyScore, CareerPass and role alignment for evidence-based career development and candidate review."/>
    <section className="career-intelligence-hero">
      <div className="career-intelligence-hero-copy">
      <div className="eyebrow">CAREER INTELLIGENCE</div>
      <h1>See the evidence behind career readiness.</h1>
      <p>Connect what students have done, what a role requires and what reviewers still need to learn. Use that evidence to plan development and support recruitment decisions.</p>
      <div className="actions">
        <Button onClick={onDemo}>Explore Career Intelligence in a demo <ArrowRight/></Button>
      </div>
      </div>
      <div className="career-intelligence-profile">
        <div className="eyebrow">ILLUSTRATIVE PROFILE</div>
        <h2 id="career-workspace-title">Aarav Sharma</h2>
        <p>Target role · Graduate software engineer</p>
        <dl>
          <div><dt>Problem solving</dt><dd>Explained project constraints and the approach taken.</dd></div>
          <div><dt>Collaboration</dt><dd>Further evidence needed. Ask about resolving a team disagreement.</dd></div>
          <div><dt>Next review</dt><dd>Compare the next interview response against the same rubric.</dd></div>
        </dl>
        <Link to="/solutions/competency-intelligence">Explore the competency framework <ArrowRight/></Link>
      </div>
    </section>
    <section className="career-intelligence-workspace" aria-label="Career intelligence capabilities">
      <div className="career-intelligence-capabilities">
        {capabilities.map(([name, heading, copy, Icon]) => <article key={name}>
          <Icon size={28}/>
          <div><div className="eyebrow">{name}</div><h3>{heading}</h3><p>{copy}</p></div>
        </article>)}
      </div>
    </section>
    <StudentImprovementJourney />
    <section className="section career-intelligence-review">
      <div>
        <h2>Give every reviewer a starting point.</h2>
        <p>Placement teams can identify where coaching may help. Employer reviewers can use authorized evidence to prepare follow-up questions and record their own judgment.</p>
      </div>
      <div className="actions">
        <Button asChild variant="outline"><Link to="/solutions/ai-interviews">Explore AI Interview <ArrowRight/></Link></Button>
        <Button asChild variant="outline"><Link to="/solutions/ai-career-coach">Explore AI Career Coach <ArrowRight/></Link></Button>
      </div>
    </section>
  </main>;
}
