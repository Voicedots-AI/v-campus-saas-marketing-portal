import { Link } from 'react-router-dom';
import { PageHead } from './page-head';
import { Button } from './ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
import { ArrowRight, UserRound, Briefcase, Brain, Mic, Compass, FileText, LayoutDashboard, Sparkles } from './brand-marks';
import './group-discussions.css';

const discussionPath = '/solutions/ai-group-discussions';
const managementItems = [
  ['Group allocation', 'Automatically assign qualified students to groups of 3, 4 or 5. Flag remaining students for regrouping or later scheduling.'],
  ['Job-specific topics', 'Generate discussion topics from the placement drive’s job description, required skills and role, with coordinator review.'],
  ['Scheduling', 'Choose the date, start time and 20- or 30-minute duration, with optional staggered sessions.'],
  ['Notifications', 'Send email invitations with student-specific joining details and reminders.'],
  ['Progress tracking', 'Review shortlisted, assigned, scheduled, joined, participated, absent, completed and pending students by drive and group.'],
  ['Post-discussion evaluation', 'Review individual AI scorecards, transcripts, participation analytics and next-round recommendations. People approve progression.'],
];
const highlights = [
  [UserRound, 'Interview-to-GD automation', 'Bring an approved first-round shortlist into the next stage of the same placement drive.'],
  [LayoutDashboard, 'Intelligent student allotment', 'Form groups of 3, 4 or 5, with duplicate checks, conflict detection and administrator adjustments.'],
  [Briefcase, 'Job description–driven topics', 'Connect discussion scenarios to role requirements, workplace challenges and relevant competencies.'],
  [Compass, 'Flexible 20/30-minute sessions', 'Agree the duration, agenda, available slots and consistent ground rules.'],
  [Mic, 'Human-like AI moderation', 'Introduce the topic, guide turn-taking and encourage balanced, respectful participation.'],
  [Sparkles, 'One connected workspace', 'Bring participant tiles, topic, timer, prompts, transcript and session status together.'],
  [FileText, 'Updated 360° candidate scorecard', 'Add discussion evidence to the candidate journey while preserving the individual interview result.'],
  [Brain, 'Automated email communication', 'Coordinate invitations, secure joining instructions, reminders, changes and post-session updates.'],
];
const journey = [
  ['Confirm the shortlist', 'An authorized placement officer or recruiter approves eligible students for the company, role and drive.'],
  ['Form the groups', 'Allocate 3, 4 or 5 students. Flag duplicates, active-session conflicts and remaining students for review.'],
  ['Review the topic', 'Propose a job-specific scenario. The coordinator can approve or replace it.'],
  ['Schedule the discussion', 'Choose a 20- or 30-minute session and a window; review joining times and group readiness.'],
  ['Invite participants', 'Send the time, timezone, secure joining link, briefing policy and participation instructions.'],
  ['Guide the conversation', 'The AI moderator introduces the topic, manages time and captures observable contributions.'],
  ['Prepare the scorecard', 'Create an individual, rubric-based GD record with strengths, evidence gaps and development actions.'],
  ['Review the next step', 'People review attendance, exceptions and evidence before releasing feedback or approving progression.'],
];
const dimensions = [
  ['Communication', 'Clear, structured and relevant contributions.'],
  ['Critical thinking', 'Reasoning, examples, evidence and problem framing.'],
  ['Active listening', 'Acknowledgment and constructive responses to others’ ideas.'],
  ['Collaboration', 'Working with different views to build shared understanding.'],
  ['Initiative', 'Constructive leadership and inclusion of other participants.'],
  ['Role & topic fit', 'Relevance to the opportunity and workplace context.'],
  ['Professionalism', 'Respectful disagreement, turn management and focused participation.'],
];
const faqs = [
  ['How are students selected for an AI Group Discussion?', 'Students shortlisted from the first-level interview can move into the next round within the same placement drive, subject to authorized confirmation.'],
  ['Can we choose three, four or five participants?', 'Placement teams can configure groups of 3, 4 or 5 students and review allocations before confirmation. Students who cannot yet be grouped should be flagged for regrouping or later scheduling.'],
  ['How are discussion topics chosen?', 'Role-relevant topics are proposed from the employer’s job description and assessment requirements. An authorized coordinator can review, approve or replace the topic.'],
  ['How long does each group discussion last?', 'The proposed workflow supports 20- or 30-minute sessions, with scheduling, invitations and reminders coordinated through the placement drive. Confirm availability for your deployment.'],
  ['What happens after the session?', 'An individual GD scorecard complements the existing interview assessment. Authorized teams review and release the evidence, development guidance and next steps through the secure student portal.'],
  ['Does AI decide who progresses to the next round?', 'No. AI supports moderation and evidence organization. Authorized institutions and recruiters remain responsible for progression and recruitment decisions.'],
];

function DiscussionJourney() {
  return <ol className="gd-rounds" aria-label="Connected recruitment rounds">{['Individual interview', 'Approved shortlist', 'Group discussion', 'Updated scorecard'].map((label, i) => <li key={label}><span>0{i + 1}</span>{label}{i < 3 && <span className="gd-round-arrow" aria-hidden="true">→</span>}</li>)}</ol>;
}

function DiscussionRoom() {
  return <figure className="gd-room" aria-labelledby="gd-room-caption">
    <img className="gd-room-image" src="/images/ai-group-discussion-preview.jpeg" alt="Illustrative AI group discussion interface with four students, an AI moderator, discussion topic, transcript and assessment panels" width="1175" height="663"/>
    <figcaption id="gd-room-caption">Illustrative discussion room · Sample participants, scores and outcomes. Progression requires human review.</figcaption>
  </figure>;
}
export function GroupDiscussionSpotlight() {
  return <section className="section gd-spotlight" aria-labelledby="gd-spotlight-title"><div className="gd-spotlight-copy"><div className="eyebrow">THE NEXT ROUND OF READINESS</div><h2 id="gd-spotlight-title">From interviews to intelligent group discussions.</h2><p>Bring shortlisted students into job-specific, AI-moderated conversations. Connect individual interview evidence with how students listen, reason and collaborate.</p><div className="gd-tags"><span>3–5 students</span><span>20/30 minutes</span><span>Job-specific topics</span></div><Link className="gd-text-link" to={discussionPath}>Explore AI Group Discussions <ArrowRight/></Link></div><DiscussionJourney/></section>;
}

export function GroupDiscussionModuleSection() {
  return <section className="section gd-module-section" aria-labelledby="gd-module-title"><div className="eyebrow">INTELLIGENT PLACEMENT & MULTI-ROUND RECRUITMENT</div><h2 id="gd-module-title">AI Group Discussion Intelligence.</h2><p>Move from an approved shortlist to groups of 3, 4 or 5, role-relevant topics and 20- or 30-minute moderated sessions. Placement officers can coordinate allocation, schedules and email invitations, track participation, and review scorecards before approving the next round.</p><Link className="gd-text-link" to={`${discussionPath}#management`}>Explore AI Group Discussion Management <ArrowRight/></Link></section>;
}

export function GroupDiscussionsPage() {
  return <main id="main" className="gd-page">
    <PageHead title="AI Group Discussions for Campus Placements | V Campus" description="Automate job-specific group discussions for 3–5 shortlisted students with AI moderation, 20/30-minute sessions, email alerts and updated scorecards."/>
    <section className="section gd-hero"><nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/solutions/recruitment-intelligence">Recruitment Intelligence</Link><span>/</span><span>AI Group Discussions</span></nav><div className="gd-hero-grid"><div><div className="eyebrow">AI GROUP DISCUSSION INTELLIGENCE</div><h1>AI Group Discussion Intelligence for Multi-Round Campus Recruitment</h1><p className="gd-hero-line">The next round begins with a conversation that reveals more.</p><p>Bring approved first-round selections into job-specific group discussions. Coordinate groups, topics and sessions, then connect each student’s contributions to a reviewable scorecard.</p><div className="gd-tags"><span>3, 4 or 5 students</span><span>20 or 30 minutes</span><span>Human-led decisions</span></div><div className="actions"><Button asChild><Link to="/book-demo">Schedule a 30-Minute Demo <ArrowRight/></Link></Button><Link className="gd-text-link" to="#journey">See the journey ↓</Link></div><p className="gd-scope">Explore the intended workflow. Availability and integrations depend on your institutional deployment.</p></div><DiscussionRoom/></div><DiscussionJourney/></section>
    <section className="section" aria-labelledby="gd-features-title"><div className="gd-section-heading"><div className="eyebrow">LESS COORDINATION. MORE CONTEXT.</div><h2 id="gd-features-title">The intelligence behind every discussion.</h2><p>Smarter cohorts. Relevant conversations. Clearer candidate evidence.</p></div><div className="gd-highlights">{highlights.map(([Icon, title, copy]) => <article key={title}><Icon size={30}/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section id="management" className="section gd-management" aria-labelledby="gd-management-title">
      <div className="gd-section-heading"><div className="eyebrow">FOR PLACEMENT OFFICERS</div><h2 id="gd-management-title">AI Group Discussion Management</h2><p>From first-round qualification to a reviewed next-round decision.</p></div>
      <div className="gd-management-grid"><div className="gd-management-items">{managementItems.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><figure className="gd-room"><img className="gd-room-image" src="/images/dashboard-previews/ai-group-discussion.png" alt="Illustrative AI Group Discussion Management dashboard showing group allocation, job-specific topics, scheduling and drive-wise progress" width="1096" height="708" loading="lazy"/><figcaption>Illustrative management dashboard · Sample records and metrics. Available controls depend on institutional configuration.</figcaption></figure></div>
    </section>
    <section id="journey" className="section gd-journey" aria-labelledby="gd-journey-title"><div className="gd-section-heading"><div className="eyebrow">SHORTLIST TO SCORECARD</div><h2 id="gd-journey-title">One connected workflow.<br/>A considered next step.</h2><p>Every stage stays within the placement drive, with coordinator controls and human review.</p></div><ol className="gd-timeline">{journey.map(([title, copy], i) => <li key={title}><span className="gd-step-number">{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol><p className="gd-scope">Allotment controls should flag scheduling conflicts and ungrouped students for review, rather than silently exclude anyone.</p></section>
    <section className="section gd-room-details" aria-labelledby="gd-experience-title"><div className="gd-section-heading"><div className="eyebrow">BUILT FOR REAL PARTICIPATION</div><h2 id="gd-experience-title">A shared room.<br/>Space for every voice.</h2><p>A balanced stage for the moderator and students, with role context, session milestones and clear participation rules.</p></div><div className="gd-detail-columns"><article><h3>During the conversation</h3><p>See names, microphone and camera indicators, connection state, attendance and speaking order. Follow the topic, opening question, clarification prompts and closing summary.</p></article><article><h3>Evidence in context</h3><p>Keep timestamped, attributable transcripts and observable contributions available to authorized reviewers. Share personalized readiness tips after review, where permitted.</p></article><article><h3>Support when it matters</h3><p>Provide clear joining instructions, permission disclosures, technical readiness checks, support requests, incident reporting and rescheduling paths.</p></article></div></section>
    <section className="section" aria-labelledby="gd-assessment-title"><div className="gd-section-heading"><div className="eyebrow">EVIDENCE BEFORE CONCLUSIONS</div><h2 id="gd-assessment-title">Seven dimensions.<br/>The contribution behind each finding.</h2><p>Review observable discussion behavior against published, role-relevant rubrics.</p></div><dl className="gd-dimensions">{dimensions.map(([title, copy], i) => <div key={title}><dt><span>0{i + 1}</span>{title}</dt><dd>{copy}</dd></div>)}</dl></section>
    <section className="section gd-scorecard-section" aria-labelledby="gd-scorecard-title"><div className="gd-section-heading"><div className="eyebrow">ONE CANDIDATE. DISTINCT ROUND RECORDS.</div><h2 id="gd-scorecard-title">Build the story.<br/>Keep the evidence.</h2><p>The GD assessment adds to the interview record. Earlier evidence stays intact.</p></div><figure className="gd-scorecard"><div className="gd-scorecard-top"><FileText size={32}/><div><strong>Career Readiness Scorecard</strong><span>Illustrative candidate record · No measured scores</span></div></div><div className="gd-round-records"><article><span className="eyebrow">ROUND 01</span><h3>AI Individual Interview</h3><p>Original result, assessment date, rubric and reviewer notes retained.</p></article><article><span className="eyebrow">ROUND 02</span><h3>AI Group Discussion</h3><p>Distinct discussion findings, transcript references and human review.</p></article></div><div className="gd-scorecard-outcome"><p><strong>Updated ReadyScore context</strong>Role-specific readiness, assessment dimensions and changes since the previous checkpoint.</p><p><strong>A useful next action</strong>Explain strengths, missing evidence and targeted practice, communication exercises or mentor follow-up.</p></div><figcaption>Each finding should link to authorized excerpts, observed contributions or reviewer notes. Human reviewers approve progression.</figcaption></figure></section>
    <section className="section" aria-labelledby="gd-audiences-title"><div className="gd-section-heading"><div className="eyebrow">A SHARED JOURNEY</div><h2 id="gd-audiences-title">Clearer for everyone involved.</h2></div><div className="gd-detail-columns gd-benefits">{[['Institutions', 'Connect communication, collaboration and readiness evidence across drives, batches and departments.'], ['Placement officers', 'Review allocations, schedules, attendance, email delivery failures and scorecards awaiting approval.'], ['Recruiters', 'Use consistent, role-relevant discussions and reviewable evidence to support human judgment.'], ['Student participants', 'Through your institution, see group details, timezone, joining instructions and released feedback in the secure portal.']].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="section gd-trust" aria-labelledby="gd-trust-title"><div className="gd-section-heading"><div className="eyebrow">INSTITUTION-GOVERNED ASSESSMENT</div><h2 id="gd-trust-title">Fair participation.<br/>Accountable review.</h2></div><ul><li>Explain AI moderation, recording, transcript use, scoring criteria, retention and access permissions.</li><li>Assess role-relevant evidence—not accent, appearance, facial emotion, disability or unrelated personal traits.</li><li>Provide accommodations and an alternate review path. No-shows, poor connectivity or insufficient evidence should trigger an exception, not an assumed low score.</li><li>Keep topic approvals, allocation overrides, attendance, scorecard appeals and release approvals in auditable records.</li><li>Send invitations and reminders to verified addresses. Keep scores behind authenticated portal links; never email other participants’ scorecards.</li></ul><Link className="gd-text-link" to="/implementation#governance">Explore implementation and governance <ArrowRight/></Link></section>
    <section className="section gd-faq" aria-labelledby="gd-faq-title"><div className="gd-section-heading"><div className="eyebrow">A LITTLE MORE CLARITY</div><h2 id="gd-faq-title">About the next round.</h2></div><Accordion type="single" collapsible>{faqs.map(([question, answer], i) => <AccordionItem value={`gd-${i}`} key={question}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent><p>{answer}</p></AccordionContent></AccordionItem>)}</Accordion></section>
    <section className="closing home-closing"><div className="eyebrow">FROM STUDENT POTENTIAL TO PROFESSIONAL EXCELLENCE</div><h2>See beyond the interview.</h2><p>Understand how students think, communicate and collaborate. Make every placement round more connected, measurable and meaningful.</p><Button asChild><Link to="/book-demo">Schedule a 30-Minute Demo <ArrowRight/></Link></Button></section>
  </main>;
}
