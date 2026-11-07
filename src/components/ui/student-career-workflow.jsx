import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { UserRound, FileText, Briefcase, Mic, Brain, Compass, Sparkles, LayoutDashboard } from '../brand-marks';
import './student-career-workflow.css';

const stages = [
 ['Profile & aspirations', 'Start with the student’s interests, academic context, experience and career goals.', 'A personal starting point', UserRound],
 ['Resume intelligence', 'Bring projects, skills and experience into a clear resume, then review its relevance to the target role.', 'A clearer professional story', FileText],
 ['Role requirements', 'Understand the knowledge, skills and competencies a role calls for before preparing for it.', 'Preparation with context', Briefcase],
 ['AI interview', 'Practise a role-relevant conversation with contextual questions and follow-ups.', 'Responses to learn from', Mic],
 ['Evidence-based assessment', 'Review observable response evidence against defined criteria. Keep the reasoning behind the feedback visible.', 'Feedback grounded in evidence', Brain],
 ['Skill gap analysis', 'Compare the evidence with role requirements to identify strengths, gaps and areas needing further review.', 'Focused development priorities', Compass],
 ['AI coaching', 'Translate development priorities into a practical plan, with focused practice and a schedule the student chooses.', 'A practical improvement plan', Sparkles],
 ['Reassessment', 'Revisit relevant assessments and interview practice to understand what has changed over time.', 'A fresh view of progress', Brain],
 ['Career readiness', 'Bring preparation and assessment evidence together. Readiness guides support; it does not determine placement eligibility.', 'Readiness understood in context', UserRound],
 ['Placement workflows', 'Coordinate opportunities, recruitment rounds and candidate review through institution-managed workflows.', 'Coordinated next steps', Briefcase],
 ['Outcome insights', 'Review participation, development and placement activity to inform future institutional support.', 'Insight for the next cycle', LayoutDashboard],
];

export function StudentCareerWorkflow() {
 const ref=useRef(null),visible=useInView(ref,{amount:.15}),reduced=useReducedMotion();
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),[background,setBackground]=useState(false);
 const playing=visible&&!reduced&&!paused&&!background;
 useEffect(()=>{const sync=()=>setBackground(document.hidden);sync();document.addEventListener('visibilitychange',sync);return()=>document.removeEventListener('visibilitychange',sync)},[]);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setActive(step=>(step+1)%stages.length),2800);return()=>window.clearInterval(timer)},[playing]);
 const select=index=>{setActive(index);setPaused(true)};
 const [title,description,outcome,Icon]=stages[active];
 return <div className="career-workflow" ref={ref} data-playing={playing}>
  <div className="career-workflow-toolbar"><span><i aria-hidden="true"/> ONE CONNECTED CAREER JOURNEY</span><button type="button" onClick={()=>setPaused(value=>!value)} disabled={Boolean(reduced)} aria-label={reduced?'Workflow animation disabled for reduced motion':paused?'Play workflow animation':'Pause workflow animation'}>{reduced?'Static view':paused?'▶ Play journey':'Ⅱ Pause journey'}</button></div>
  <div className="career-workflow-layout">
   <div className="career-workflow-map">
    <div className="career-workflow-map-label"><span>DISCOVER → DEVELOP → CONNECT</span><small>Explore any stage</small></div>
    <div className="career-workflow-circuit">
     <svg className="career-workflow-wires" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true"><path className="career-workflow-track" d="M150 100H1050Q1170 100 1170 200T1050 300H150Q30 300 30 400T150 500H750"/><path className="career-workflow-signal" pathLength="1000" d="M150 100H1050Q1170 100 1170 200T1050 300H150Q30 300 30 400T150 500H750"/></svg>
     <ol className="career-workflow-stages">{stages.map(([name,, ,StageIcon],i)=>{const row=Math.floor(i/4),column=row%2?4-i%4:i%4+1;return <li key={name} style={{'--stage-column':column,'--stage-row':row+1}}><button className="career-workflow-stage" type="button" aria-current={active===i?'step':undefined} aria-controls="career-workflow-detail" onFocus={()=>select(i)} onClick={()=>select(i)} onKeyDown={event=>{let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(i+1)%stages.length;if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(i+stages.length-1)%stages.length;if(event.key==='Home')next=0;if(event.key==='End')next=stages.length-1;if(next!==undefined){event.preventDefault();select(next);ref.current?.querySelectorAll('.career-workflow-stage')[next]?.focus()}}}><span className="career-workflow-node-top"><StageIcon size={23}/><span>{String(i+1).padStart(2,'0')}</span></span><strong>{name}</strong><span className="career-workflow-node-port" aria-hidden="true"/></button></li>})}</ol>
    </div>
    <div className="career-workflow-map-footer"><span><i aria-hidden="true"/> Evidence connects every step.</span><span>11 stages · One continuous journey</span></div>
   </div>
   <aside id="career-workflow-detail" className="career-workflow-detail" aria-labelledby="career-workflow-stage-title">
    <span className="career-workflow-detail-label">IN FOCUS <span>{String(active+1).padStart(2,'0')} / 11</span></span>
    <div className="career-workflow-detail-art" aria-hidden="true"><div><Icon size={48}/></div><span/><i/><i/><i/></div>
    <h3 id="career-workflow-stage-title">{title}</h3><p>{description}</p>
    <div className="career-workflow-output"><span>WHAT THIS ADDS</span><strong>{outcome}</strong></div>
    <p className="career-workflow-illustrative">Illustrative journey · Availability and configuration depend on your institution. People remain responsible for consequential decisions.</p>
   </aside>
  </div>
 </div>;
}
