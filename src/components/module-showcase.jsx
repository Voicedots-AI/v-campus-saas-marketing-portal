// Each module has its own composition; all use the shared brand tokens.
export const moduleDesigns = {
 '/platform': {kind:'platform', label:'One connected ecosystem', steps:['Discover','Prepare','Assess','Improve','Connect','Advance']},
 '/solutions/ai-resume-intelligence': {kind:'resume', label:'A clearer first impression', steps:['Build your story','Align to the role','Refine and share']},
 '/solutions/ai-assessments': {kind:'assessment', label:'Knowledge, put into practice', steps:['Define the context','Explore capabilities','Review the evidence']},
 '/solutions/ai-interviews': {kind:'interview', label:'Practice with purpose', steps:['Set the role','Start the conversation','Reflect and improve']},
 '/solutions/competency-intelligence': {kind:'competency', label:'Beyond a single score', steps:['Observe behaviours','Connect evidence','Understand readiness']},
 '/solutions/ai-career-coach': {kind:'coach', label:'Small steps. Meaningful progress.', steps:['Understand your starting point','Make a focused plan','Practise and reassess']},
 '/solutions/candidate-scorecard': {kind:'scorecard', label:'The evidence, brought together', steps:['Connect the profile','Review in context','Share with purpose']},
 '/solutions/placement-command-center': {kind:'placement', label:'Clarity for the whole team', steps:['See the pipeline','Explore the detail','Coordinate next steps']},
 '/solutions/recruitment-intelligence': {kind:'recruitment', label:'A more considered shortlist', steps:['Map the requirements','Review the match','Bring in human judgment']},
};

function PreviewFrame({title,children,className=''}) {
 return <div className={'module-preview '+className}><div className="module-preview-bar"><span className="module-preview-brand">v campus <span>/ {title}</span></span><span className="module-preview-tag">ILLUSTRATIVE VIEW</span></div>{children}</div>;
}

function Photo({src,alt,caption}) {
 return <figure className="module-photo"><img src={'/images/'+src} alt={alt} width="1100" height="733" fetchpriority="high"/></figure>;
}

export function ModuleShowcase({kind}) {
 if(kind==='resume') return <div className="resume-composition"><div className="resume-sheet"><div className="resume-sheet-label">CANDIDATE PROFILE / SAMPLE</div><h2>Aarav Mehta</h2><p>Graduate · Software Engineering</p><div className="resume-rule"/><h3>Professional summary</h3><p>Turning technical learning into practical, thoughtful solutions.</p><h3>Selected project</h3><strong>Campus resource planner</strong><p>Built a scheduling interface with a focus on clarity and accessibility.</p><h3>Skills & experience</h3><div className="module-chips"><span>React</span><span>Problem solving</span><span>Teamwork</span></div></div><div className="resume-review"><span className="module-kicker">A PURPOSEFUL REVISION</span><strong>Make the contribution clear.</strong><p>Describe your role, your approach and what you learned.</p><span className="module-status">↗ Strengthen the evidence</span></div><span className="module-illustration-note">Illustrative resume and review</span></div>;
 if(kind==='interview') return <div className="interview-composition"><Photo src="interview-practice.webp" alt="Student practising an interview at a laptop" caption="Space to practise. Confidence to progress."/><div className="interview-prompt"><span className="module-kicker">PRACTICE PROMPT · EXAMPLE</span><p>“Tell me about a time you solved an unfamiliar problem.”</p><div className="interview-wave" aria-hidden="true">{[18,30,20,42,56,34,48,24,39,60,32,20,38,25,15].map((h,i)=><i key={i} style={{height:h}}/>)}</div><span>Reflect on your approach. Build a stronger answer.</span></div></div>;
 if(kind==='coach') return <div className="coach-composition"><Photo src="resume-preparation.webp" alt="Student working on career preparation at a desk" caption="Your next step, with a little more direction."/><div className="coach-plan"><span className="module-kicker">EXAMPLE DEVELOPMENT PLAN</span><h2>A little more ready,<br/>every day.</h2>{['Choose a target role','Build a STAR example','Practise your answer'].map((s,i)=><div key={s}><span>{String(i+1).padStart(2,'0')}</span><strong>{s}</strong></div>)}</div></div>;
 if(kind==='competency') return <PreviewFrame title="Competency evidence" className="competency-preview"><div className="competency-title"><span className="module-kicker">A MULTIDIMENSIONAL PERSPECTIVE</span><h2>Capability has<br/>many dimensions.</h2></div><div className="competency-mosaic">{['Problem solving','Decision making','Accountability','Adaptability','Learning orientation','Collaboration','Interpersonal judgment','Self management','Ethical judgment','Communication','Leadership','Work motivation'].map((s,i)=><div key={s}><span>{String(i+1).padStart(2,'0')}</span><strong>{s}</strong></div>)}</div><p className="module-preview-foot">12 dimensions. Evidence interpreted in context.</p></PreviewFrame>;
 if(kind==='assessment') return <PreviewFrame title="Assessment workspace"><div className="assessment-context"><span className="module-kicker">PRACTICAL TASK · EXAMPLE</span><h2>Show your thinking.</h2><p>A scheduling tool has conflicting requests. How would you identify the constraints and decide what to prioritise?</p><div className="assessment-answer"><span>01 / Understand the problem</span><p>Identify the people, requirements and trade-offs involved.</p></div></div><div className="assessment-domains">{['Knowledge','Reasoning','Coding','Practical tasks'].map((s,i)=><span key={s}><i>0{i+1}</i>{s}</span>)}</div><p className="module-preview-foot">Structured tasks · Role-relevant context · Evidence for review</p></PreviewFrame>;
 if(kind==='scorecard') return <PreviewFrame title="Candidate profile"><div className="scorecard-identity"><span className="candidate-avatar">AM</span><div><span className="module-kicker">SAMPLE CANDIDATE</span><h2>Aarav Mehta</h2><p>Software engineering pathway</p></div></div><div className="scorecard-evidence">{[['Resume','Role relevance & revision priorities'],['Interviews','Responses & reviewer evidence'],['Competencies','Demonstrated behaviours'],['Development','Practice & progress over time']].map(([a,b],i)=><div key={a}><span>0{i+1}</span><div><strong>{a}</strong><p>{b}</p></div><span>↗</span></div>)}</div><p className="module-preview-foot">The story behind the indicators matters.</p></PreviewFrame>;
 if(kind==='placement') return <div className="placement-composition"><PreviewFrame title="Placement overview"><div className="placement-top"><span className="module-kicker">FROM OVERVIEW TO ACTION</span><h2>Keep the next<br/>move in sight.</h2></div><div className="placement-lanes">{[['Prepare','Resume & practice'],['Assess','Readiness evidence'],['Connect','Drives & opportunities']].map(([s,d],i)=><div key={s}><span>0{i+1}</span><strong>{s}</strong><p>{d}</p><i style={{width:[85,62,43][i]+'%'}}/></div>)}</div><p className="module-preview-foot">Illustrative pipeline · Explore by cohort and job family</p></PreviewFrame><img className="placement-team-photo" src="/images/placement-team.webp" alt="Placement professionals reviewing progress together" width="1100" height="733"/></div>;
 if(kind==='recruitment') return <PreviewFrame title="Role alignment"><div className="recruitment-role"><span className="module-kicker">EXAMPLE ROLE REVIEW</span><h2>Software Engineer</h2><p>Role requirements → candidate evidence</p></div><div className="recruitment-match">{[['Technical skills','Practical assessment','Review evidence'],['Problem solving','Interview responses','Explore approach'],['Collaboration','Project examples','Discuss context']].map(([s,d,t])=><div key={s}><strong>{s}</strong><span>{d}</span><small>{t} ↗</small></div>)}</div><div className="recruitment-note"><span>↗</span><p>A considered decision starts with understanding the match.</p></div></PreviewFrame>;
 return <PreviewFrame title="Connected career journey"><div className="platform-preview-title"><span className="module-kicker">ONE CONTINUOUS JOURNEY</span><h2>From potential<br/>to possibility.</h2></div><div className="platform-path">{['Discover','Prepare','Assess','Improve','Connect','Advance'].map((s,i)=><div key={s}><span>0{i+1}</span><strong>{s}</strong></div>)}</div><p className="module-preview-foot">Student preparation ↔ Institutional visibility ↔ Employer review</p></PreviewFrame>;
}

export function ModuleJourney({design}) {
 return <div className="module-journey" aria-label="Module workflow"><span>{design.label}</span><ol>{design.steps.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,'0')}</span>{step}</li>)}</ol><a href="#module-details">Explore the details ↓</a></div>;
}

const evidenceExamples = {
 interview: ['From an answer to useful feedback', [
  ['Question', 'How did you resolve competing requests in a team project?'],
  ['Response excerpt', 'I listed the deadlines, checked dependencies with the team and proposed an order.'],
  ['Rubric criterion', 'Problem solving: identifies constraints and explains a reasoned approach.'],
  ['Feedback', 'The answer explains prioritization. Ask for the outcome and the trade-offs considered.'],
 ]],
 competency: ['Evidence before interpretation', [
  ['Target role', 'Graduate software engineer'],
  ['Demonstrated criterion', 'Explains constraints and a practical approach in the project response.'],
  ['Further evidence needed', 'No example of resolving a disagreement has been assessed in this sample.'],
  ['Reviewer next step', 'Explore collaboration in a follow-up. Missing evidence is not a low score.'],
 ]],
 coach: ['A plan that can be reviewed', [
  ['Starting point', 'The first answer describes a task but leaves the individual contribution unclear.'],
  ['Chosen practice', 'Prepare one situation, task, action and result example; adjust the schedule with the coach.'],
  ['Reattempt evidence', 'The revised answer identifies the action taken. The result still needs supporting detail.'],
  ['Next step', 'Review the feedback and choose further practice under institutional reattempt rules.'],
 ]],
 scorecard: ['A connected candidate record', [
  ['Profile context', 'Graduate software engineer; project details provided by the participant.'],
  ['Assessed evidence', 'An interview response demonstrates a structured approach to prioritization.'],
  ['Outstanding evidence', 'Project impact and collaboration examples need further review.'],
  ['Sharing context', 'Recipient access and export permissions depend on the configured sharing workflow.'],
 ]],
 placement: ['From a cohort trend to coordinated support', [
  ['Cohort view', 'A placement officer reviews communication feedback for a sample department.'],
  ['Support priority', 'Invite a mentor to review answer structure with participants who need support.'],
  ['Follow-through', 'Compare practice participation and reassessment evidence before the next drive.'],
  ['Outcome review', 'Track offers and confirmed joining separately from readiness indicators.'],
 ]],
 recruitment: ['A review trail through recruitment rounds', [
  ['Role criteria', 'Problem solving, relevant technical knowledge and clear explanation.'],
  ['Assessment round', 'Review candidate responses and record questions needing follow-up.'],
  ['Interview round', 'Authorized reviewers add role context and discuss the evidence.'],
  ['Selection review', 'People decide progression and record the outcome in the agreed workflow.'],
 ]],
};

export function EvidenceExample({ kind }) {
 const example = evidenceExamples[kind];
 if (!example) return null;
 return <section className="section evidence-example" aria-label="Illustrative workflow example">
  <div><div className="eyebrow">ILLUSTRATIVE EXAMPLE</div><h2>{example[0]}</h2><p>Synthetic content showing how information connects. This is not a live assessment or candidate record.</p></div>
  <ol>{example[1].map(([label, copy], i) => <li key={label}><span>0{i + 1}</span><div><h3>{label}</h3><p>{copy}</p></div></li>)}</ol>
 </section>;
}

export function InterviewFormats() {
 const formats = [
  ['Mock interviews', 'Practise HR, technical and behavioural questions with feedback before the next attempt.'],
  ['Role simulations', 'Use the job description to shape scenarios, questions and contextual follow-ups.'],
  ['Live interviews', 'Support configured recruitment sessions with structured rubrics and evidence for authorized reviewers.'],
 ];
 return <section className="interview-formats" aria-label="Interview formats">
  {formats.map(([name, copy]) => <article key={name}><h3>{name}</h3><p>{copy}</p></article>)}
 </section>;
}

export function CoachSchedule() {
 const activities = [
  ['Monday · Review the feedback', 'Pick one competency to improve and identify the response evidence behind it.'],
  ['Wednesday · Practise a revised answer', 'Work through an approved prompt. Use a concrete example to explain your contribution.'],
  ['Friday · Reassess', 'Compare a new attempt against the same criterion and adjust the next week’s plan.'],
 ];
 return <section className="section coach-schedule" aria-labelledby="coach-schedule-title">
  <div><div className="eyebrow">ILLUSTRATIVE PRACTICE SCHEDULE</div><h2 id="coach-schedule-title">A week from feedback to reassessment.</h2><p>The coach can suggest a schedule. Students can adjust it around their availability and institutional reattempt rules.</p></div>
  <ol>{activities.map(([name, copy]) => <li key={name}><strong>{name}</strong><p>{copy}</p></li>)}</ol>
 </section>;
}
