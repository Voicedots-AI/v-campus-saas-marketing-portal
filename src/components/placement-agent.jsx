import { Link } from 'react-router-dom';
import { PageHead } from './page-head';
import { Button } from './ui/button';
import { ArrowRight, Briefcase } from './brand-marks';
import './placement-agent.css';

export const placementAgentPath = '/solutions/placement-intelligence';

const lifecycle = [
  ['Student onboarding', 'Connect academic records, qualifications and career aspirations.', '/solutions/institution-management'],
  ['Interests & preferences', 'Understand participation decisions and ranked job preferences.', '#student-interest'],
  ['Career preparation', 'Connect resume intelligence, assessments, AI interviews, coaching and mentoring.', '/solutions/ai-career-coach'],
  ['Employer engagement', 'Coordinate employer relationships, vacancies and job requirements.', '/solutions/employer-relationships'],
  ['Recruitment & selection', 'Organize drives, assessments, group discussions and human interview rounds.', '/solutions/recruitment-intelligence'],
  ['Offers & joining', 'Follow acceptance, joining confirmation and career outcomes.', '/solutions/placement-command-center'],
];
const capabilities = [
  ['Plan & prepare', [
    ['Annual placement planning', 'Set department goals and monitor progress against institutional targets.'],
    ['Student interest intelligence', 'Collect participation decisions and ranked career preferences.'],
    ['Career readiness intelligence', 'Identify preparation gaps through documented assessment evidence.'],
    ['Personalized preparation', 'Recommend role-specific practice, coaching and training.'],
    ['Employer discovery', 'Identify prospective employers aligned with institutional talent.'],
  ]],
  ['Connect & recruit', [
    ['Employer relationship CRM', 'Track contacts, discussions, commitments and follow-ups.'],
    ['Job description intelligence', 'Connect job requirements with relevant recruitment activities.'],
    ['Student–job matching', 'Recommend opportunities with transparent eligibility explanations.'],
    ['Placement drive automation', 'Coordinate registrations, schedules, communications and deadlines.'],
    ['Assessment coordination', 'Organize aptitude, technical and interview assessments.'],
  ]],
  ['Support & follow through', [
    ['AI group discussion coordination', 'Plan job-relevant topics, groups and session schedules.'],
    ['Mentor–mentee intelligence', 'Coordinate development tasks and review intervention progress.'],
    ['Student engagement', 'Recognize missed activities and offer supportive follow-up.'],
    ['Autonomous communication', 'Coordinate authorized email, WhatsApp and AI voice communications.'],
    ['Placement sentiment intelligence', 'Surface voluntary feedback and concerns for supportive human review.'],
  ]],
  ['Measure & govern', [
    ['Offer management', 'Track offers, acceptance deadlines and confirmations.'],
    ['Joining intelligence', 'Monitor joining dates and employment confirmation.'],
    ['Placement forecasting', 'Estimate outcomes and flag potential shortfalls against targets.'],
    ['Executive reporting', 'Bring institutional performance into consolidated summaries.'],
    ['Governance & escalation', 'Manage approvals, action histories and operational exceptions.'],
  ]],
];
const workflow = [
  ['Monitor', 'Bring overdue tasks, upcoming deadlines, employer commitments and preparation priorities into view.'],
  ['Recommend', 'Suggest coaching, mentor support and practical next actions using documented gaps and student requests.'],
  ['Authorize & coordinate', 'Route sensitive actions for approval and coordinate permitted reminders and follow-ups.'],
  ['Track & review', 'Record action owners, completion, communication outcomes and reassessment evidence.'],
];

function DemoLink() {
  return <Button asChild><Link to="/book-demo">Request a Live Demo <ArrowRight/></Link></Button>;
}

export function PlacementAgentSpotlight() {
  return <section className="placement-agent-spotlight" aria-labelledby="placement-agent-spotlight-title">
    <div className="placement-agent-mark"><Briefcase size={34}/></div>
    <div className="placement-agent-spotlight-copy">
      <div className="placement-agent-label">INTRODUCING PLACEMENTAGENT <span>Coming soon</span></div>
      <h2 id="placement-agent-spotlight-title">Your Autonomous AI Placement Officer.</h2>
      <p>Connect student readiness, employer engagement and recruitment follow-ups. One intelligent workflow, with your placement team in control.</p>
    </div>
    <Link className="placement-agent-explore" to={placementAgentPath}>Explore PlacementAgent <ArrowRight/></Link>
  </section>;
}

function Preview({name, title, children}) {
  return <figure className="placement-agent-preview">
    <a href={`/images/placement-agent/${name}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} concept at full size (opens in a new tab)`}>
      <img src={`/images/placement-agent/${name}.webp`} alt={`${title} — illustrative PlacementAgent concept, shown with PlacementIQ branding`} width="1672" height="941" loading="lazy"/>
    </a>
    <figcaption>{children} <span>Illustrative concept preview · Sample data · PlacementIQ interface</span></figcaption>
  </figure>;
}

export function PlacementAgentPage() {
  return <main id="main" className="placement-agent-page">
    <PageHead title="Autonomous AI Placement Officer | V Campus" description="Explore the vision for V Campus PlacementAgent: connected student readiness, employer engagement, campus recruitment and placement coordination."
      socialImage="/images/placement-agent/placement-agent-social.jpg" socialImageAlt="PlacementAgent institutional placement intelligence dashboard — illustrative concept" socialImageWidth={1672} socialImageHeight={941}
      breadcrumbItems={[{name:'Home', path:'/'}, {name:'Solutions', path:'/platform'}, {name:'PlacementAgent', path:placementAgentPath}]}/>
    <section className="placement-agent-intro section">
      <nav className="placement-agent-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/platform">Solutions</Link><span>/</span><span>PlacementAgent</span></nav>
      <div className="placement-agent-label">PLACEMENTAGENT <span>Coming soon</span></div>
      <h1>Meet Your Autonomous<br/>AI Placement Officer.</h1>
      <p className="placement-agent-lead">Beyond placement management.<br/>Intelligent placement execution.</p>
      <p>Connect student aspirations, career preparation, employer relationships and recruitment operations. PlacementAgent is designed to help institutions identify what needs to happen next, coordinate authorized actions and monitor progress from onboarding to employment confirmation.</p>
      <div className="actions"><DemoLink/><Button variant="outline" asChild><a href="#placement-lifecycle">Explore the placement journey <ArrowRight/></a></Button></div>
      <p className="placement-agent-note">Introducing the vision for PlacementAgent. Capabilities and integrations are subject to release readiness and institutional configuration.</p>
    </section>

    <section className="section placement-agent-overview" aria-labelledby="placement-overview-title">
      <div className="eyebrow">ONE CONNECTED VIEW</div><h2 id="placement-overview-title">Know what needs to happen next.</h2>
      <p>Give placement teams more time to build employer relationships and help students prepare. Bring preparation gaps, participation, recruitment activity and follow-ups into a shared institutional view.</p>
      <Preview name="placement-intelligence" title="Placement intelligence dashboard">A proposed command center for participation, preparation priorities and placement operations.</Preview>
    </section>

    <section className="section" id="placement-lifecycle" aria-labelledby="placement-lifecycle-title">
      <div className="eyebrow">THE COMPLETE PLACEMENT LIFECYCLE</div><h2 id="placement-lifecycle-title">From student potential to professional excellence.</h2>
      <ol className="placement-agent-lifecycle">{lifecycle.map(([title, copy, to], i)=><li key={title}><span className="placement-agent-step">0{i+1}</span><h3>{title}</h3><p>{copy}</p><a href={to}>Explore this stage <ArrowRight/></a></li>)}</ol>
    </section>

    <section className="section" aria-labelledby="placement-capabilities-title">
      <div className="eyebrow">20 CONNECTED CAPABILITIES</div><h2 id="placement-capabilities-title">Intelligence across every placement priority.</h2>
      <p>The proposed PlacementAgent scope connects planning, preparation, recruitment and accountable follow-through.</p>
      <div className="placement-agent-capabilities">{capabilities.map(([group, items], groupIndex)=><section key={group}><h3>{group}</h3><ol start={groupIndex*5+1}>{items.map(([title, copy])=><li key={title}><h4>{title}</h4><p>{copy}</p></li>)}</ol></section>)}</div>
    </section>

    <section className="section" id="student-interest" aria-labelledby="student-interest-title">
      <div className="eyebrow">STUDENT INTEREST & JOB PREFERENCES</div><h2 id="student-interest-title">Understand aspirations before planning recruitment.</h2>
      <p>Send secure institution-managed invitations with job information and a response deadline. Students can express interest, rank preferred job categories and revise their response before the deadline. Students who decline can optionally share a reason or choose not to say.</p>
      <Preview name="interview-participation" title="Student interview participation request">A proposed student response journey connecting an invitation with interests and job preferences.</Preview>
      <div className="placement-agent-detail-columns"><div><h3>Preferences with context</h3><p>Configurable categories can cover software and IT, data and AI, core engineering, electronics, finance, consulting, product and design, sales and marketing, operations, healthcare, government and other pathways.</p></div><div><h3>Supportive follow-up</h3><p>Optional reasons can include higher studies, an existing offer, examinations, entrepreneurship, role, salary or location preferences, preparation needs and personal circumstances. Approved reminders respect institutional communication limits.</p></div></div>
    </section>

    <section className="section" aria-labelledby="participation-intelligence-title">
      <div className="eyebrow">PARTICIPATION INTELLIGENCE</div><h2 id="participation-intelligence-title">See participation clearly. Focus support thoughtfully.</h2>
      <p>Explore responses by batch year, degree, department, section, gender, job category and CGPA range. Review interested, not interested and pending responses alongside the reporting cohort and interest-rate denominator.</p>
      <Preview name="student-interest" title="Student interest and participation analytics">A proposed placement officer view with cohort filters, participation trends and response details.</Preview>
      <div className="placement-agent-detail-columns"><div><h3>Meaningful comparisons</h3><p>Distinguish first, second and third preferences from unique interested students. Category selections may overlap. CGPA bands include unavailable records, with defined boundaries for consistent reporting.</p></div><div><h3>Authorized actions & reporting</h3><p>Scoped student lists, approved reminders and role-restricted Excel or PDF exports are part of the proposed workflow. Analytics must use a shared, validated data source; figures in these previews are illustrative.</p></div></div>
    </section>

    <section className="section placement-agent-workspace" aria-labelledby="placement-workflow-title">
      <div className="eyebrow">THE PLACEMENTAGENT COMMAND CENTER</div><h2 id="placement-workflow-title">From a clear priority to a coordinated next step.</h2>
      <div className="placement-agent-workflow">{workflow.map(([title, copy], i)=><div key={title}><span className="placement-agent-step">0{i+1}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
      <p>Track expected vacancies, pending job descriptions and recruitment dates. Compare actual unique placements with targets and estimated outcomes, including uncertainty. Coordinate authorized email, WhatsApp and AI voice communications with delivery status, approval history and timestamped activity records.</p>
    </section>

    <section className="section placement-agent-governance" aria-labelledby="placement-governance-title"><div className="eyebrow">HUMAN-LED DECISIONS</div><h2 id="placement-governance-title">Your placement team stays in control.</h2><p>AI supports recommendations and routine workflows. Authorized staff and employers decide who is shortlisted, selected or rejected. Sensitive operations require approval, forecasts are estimates, and student feedback supports human review.</p><div className="placement-agent-related"><Link to="/solutions/placement-command-center">Placement Command Center <ArrowRight/></Link><Link to="/solutions/ai-group-discussions">AI Group Discussions <ArrowRight/></Link><Link to="/placement-sentiment-360">Placement Sentiment 360° <ArrowRight/></Link></div></section>

    <section className="section placement-agent-closing"><div><div className="eyebrow">EVERY STUDENT. EVERY EMPLOYER. EVERY OPPORTUNITY.</div><h2>Bring placement intelligence together.</h2><p>Discuss your institution’s priorities and explore the next step with V Campus.</p></div><DemoLink/></section>
  </main>;
}
