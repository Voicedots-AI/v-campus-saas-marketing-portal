import { Link } from 'react-router-dom';
import { PageHead } from './page-head';
import { Button } from './ui/button';
import './placement-sentiment.css';

const features = [
  ['Placement Sentiment 360°', 'Understand how students describe interview clarity, fairness, role relevance, feedback quality, confidence and preparedness.', 'experience'],
  ['Cumulative & Cohort Intelligence', 'Compare participation and feedback across drives, batch years, degrees and departments with the right access permissions.', 'cohorts'],
  ['CoachAI Guidance Intelligence', 'Connect student-rated coaching usefulness and optional motivation check-ins with a practical next step.', 'coaching'],
  ['Progress & Follow-up Intelligence', 'Bring readiness gaps, mentor-owned actions, practice completion and comparable reassessments into one support pathway.', 'progress'],
];
const dimensions = [
  ['Clarity', 'Were the questions and instructions clear?'],
  ['Fairness', 'Did the experience feel fair and consistent?'],
  ['Role relevance', 'Did the interview reflect the role being pursued?'],
  ['Feedback quality', 'Was the feedback useful for the next practice session?'],
  ['Confidence', 'How confident does the student report feeling afterward?'],
  ['Preparedness', 'How prepared does the student report feeling for the role?'],
];
const visibilityLevels = [
  ['Institution', 'Review participation, valid feedback responses, readiness and support commitments across placement drives.'],
  ['Placement drive', 'Explore completed interviews, experience dimensions, readiness gaps and next actions for a selected drive.'],
  ['Batch year', 'Compare readiness progress and voluntary feedback patterns across student cohorts.'],
  ['Degree & department', 'Identify shared learning needs and focus academic support on the right groups.'],
  ['Student 360°', 'Give authorized students and mentors a secure view of evidence, personal goals, coaching, follow-ups and improvement history.'],
];
const stakeholders = [
  ['For institutional leadership', 'See how student experiences and competency readiness evolve across batches and departments, where support is needed and what progress is observable.'],
  ['For placement heads and officers', 'Track participation, recognize recurring preparation gaps and coordinate follow-ups where the evidence shows a need.'],
  ['For heads of department and mentors', 'Review authorized student competencies, recommend targeted practice and follow progress against agreed development goals through approved workflows.'],
  ['For students', 'Through your institution, understand your strengths, choose whether to share feedback and track completed actions and progress across reassessments.'],
  ['For career development teams', 'Compare coaching relevance and programme participation across cohorts, then adapt preparation activities without treating feelings as performance scores.'],
];
const supportSteps = [
  ['Discover', 'Identify the specific gap using approved, role-aligned competency evidence.'],
  ['Guide', 'Suggest focused practice and explain what progress toward the target looks like.'],
  ['Connect', 'Involve a mentor or placement officer when human support would help.'],
  ['Follow up', 'Agree an owner and target date; track acknowledgment, practice, replies and completion evidence.'],
  ['Reassess', 'Compare assessments against the same criteria to review improvement and remaining gaps.'],
];

export function PostInterviewSection() {
  return <section className="post-interview section" aria-labelledby="post-interview-title">
    <div className="post-interview-heading"><div className="eyebrow">POST-INTERVIEW INTELLIGENCE</div>
      <h2 id="post-interview-title">Every interview is a signal.<br/>Every student deserves a way forward.</h2>
      <p>Turn every interview into measurable student progress. Connect voluntary feedback, readiness evidence and focused coaching so institutional teams can see where support can help.</p>
    </div>
    <div className="post-interview-grid">{features.map(([title, copy, anchor]) => <Link className="post-interview-card" key={anchor} to={`/placement-sentiment-360#${anchor}`}><h3>{title}</h3><p>{copy}</p><span>Explore this capability</span></Link>)}</div>
    <div className="post-interview-closing"><p>Listen to student experiences. Act on verified evidence. Improve readiness with purpose.</p><div className="actions"><Button asChild><Link to="/placement-sentiment-360">Explore Placement Sentiment 360°</Link></Button><Button asChild variant="outline"><Link to="/book-demo">Schedule a 30-Minute Live Demo</Link></Button></div><p className="post-interview-trust">Feedback is voluntary. Readiness decisions remain evidence-led and human-governed. Available capabilities depend on institutional configuration.</p></div>
  </section>;
}

export function PlacementSentimentPage() {
  return <main id="main" className="sentiment-page">
    <PageHead title="Placement Sentiment 360° & AI Coach Progress | V Campus" description="Turn voluntary interview feedback into placement insights, cohort trends, CoachAI guidance and evidence-led student progress with V Campus." socialTitle="Every Interview. Deeper Insight. Measurable Progress." socialDescription="Explore voluntary interview feedback, career-readiness gaps, coaching guidance and student progress with V Campus."/>
    <section className="section sentiment-hero"><nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/solutions/placement-command-center">Placement Intelligence</Link><span>/</span><span>Placement Sentiment 360°</span></nav><div className="eyebrow">PLACEMENTIQ · INTERVIEWIQ · READYSCORE · COACHAI</div><h1>Beyond interview scores.<br/>Intelligence that moves every student forward.</h1><p>Connect voluntary student feedback with explainable competency evidence, focused CoachAI guidance and mentor follow-ups. Help institutions turn each interview into a meaningful development checkpoint.</p><div className="actions"><Button asChild><Link to="/book-demo">Schedule a 30-Minute Live Demo</Link></Button><Button asChild variant="outline"><Link to="/solutions/ai-career-coach">Explore AI Career Coach</Link></Button></div><p className="post-interview-trust">An extension of the V Campus career intelligence ecosystem. Scope and availability are confirmed for each institutional deployment.</p></section>
    <section id="experience" className="section sentiment-detail" aria-labelledby="experience-title"><div className="eyebrow">LISTEN TO THE STUDENT EXPERIENCE</div><h2 id="experience-title">Six clear questions. More useful support.</h2><p>Students can choose to share ratings and optional comments after an interview. These are service-quality signals, separate from assessed competency or readiness.</p><div className="sentiment-dimensions">{dimensions.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><p className="sentiment-note">This feedback does not infer emotions, personality or psychological states from facial expressions or voice tone.</p></section>
    <section id="cohorts" className="section sentiment-detail" aria-labelledby="cohorts-title"><div className="eyebrow">FROM THE INSTITUTION TO THE INDIVIDUAL</div><h2 id="cohorts-title">Five levels. One connected view.</h2><p>Where configured, interactive cross-filters connect institution, placement drive, batch year, degree and department views. Explore individual development evidence only with the appropriate access permissions.</p><div className="sentiment-dimensions">{visibilityLevels.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><ul className="sentiment-list"><li>Review participation alongside valid feedback responses, response rates, date scope and sample sizes.</li><li>Compare similar cohorts and periods before interpreting a trend.</li><li>Use recurring clarity, relevance and feedback themes to improve the next interview experience.</li><li>Suppress small groups and keep identifiable comments out of leadership summaries.</li></ul><p className="sentiment-note">Student-reported sentiment describes experience. ReadyScore describes demonstrated readiness against defined criteria. Neither should be substituted for the other.</p></section>
    <section id="coaching" className="section sentiment-detail" aria-labelledby="coaching-title"><div className="eyebrow">COACHAI GUIDANCE & MOTIVATION INTELLIGENCE</div><h2 id="coaching-title">Guidance that continues after the conversation.</h2><div className="sentiment-dimensions"><article><h3>Useful guidance</h3><p>Invite students to rate coaching clarity, relevance and usefulness.</p></article><article><h3>Optional motivation pulse</h3><p>Use voluntary before-and-after self-ratings to understand whether students feel prepared to act.</p></article><article><h3>A practical next step</h3><p>Recommend role-specific practice, resume improvement, communication training, technical revision or a mentor conversation.</p></article></div><p className="sentiment-note">Keep guidance ratings, motivation, practice participation and assessment results separate. Correlation does not establish that coaching caused an improvement.</p></section>
    <section id="progress" className="section sentiment-detail" aria-labelledby="progress-title"><div className="eyebrow">BELOW-TARGET PROGRESS & FOLLOW-UP</div><h2 id="progress-title">Make improvement the next milestone.</h2><p>When approved assessment evidence falls below a configured target, explain the gap and offer a supportive plan. Placement teams and mentors review the pathway; students choose whether to accept optional coaching.</p><ol className="sentiment-steps">{supportSteps.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol><p>Track the action owner, target date, student acknowledgment, replies, completion evidence and unresolved actions. Comparable reassessments show progress, remaining gaps and recovery toward the agreed target.</p></section>
    <section id="stakeholders" className="section sentiment-detail" aria-labelledby="stakeholders-title"><div className="eyebrow">SHARED EVIDENCE. FOCUSED SUPPORT.</div><h2 id="stakeholders-title">Why V Campus matters to every stakeholder.</h2><div className="sentiment-dimensions">{stakeholders.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="section sentiment-detail" aria-labelledby="sentiment-trust-title"><div className="eyebrow">CONSENT, ACCESS & ACCOUNTABILITY</div><h2 id="sentiment-trust-title">Protect the student voice.</h2><ul className="sentiment-list"><li>Collect experience feedback and motivation check-ins by choice, with clear privacy information.</li><li>Keep each institution’s records separate and restrict individual access by role.</li><li>Explain correction requests, retention, safe exports and withdrawal of non-essential consent.</li><li>Exclude sensitive feedback from recruiter-facing profiles; never use it to rank, reject or disadvantage candidates.</li></ul><p>Connections to student and academic records, placement drives, InterviewIQ attempts, ReadyScore assessments, CoachAI sessions and mentor assignments depend on agreed integrations and permissions.</p><Link className="sentiment-text-link" to="/implementation#governance">Review implementation and governance</Link></section>
    <section className="closing home-closing"><h2>Every interview deserves a next step.</h2><p>Explore a scope that helps your institution listen, support and measure progress. Human reviewers remain responsible for consequential decisions.</p><Button asChild><Link to="/book-demo">Discuss Your Institutional Demonstration</Link></Button><p>A more connected experience for students. Better visibility for institutions. Stronger accountability for support. Clearer evidence of progress.</p></section>
  </main>;
}
