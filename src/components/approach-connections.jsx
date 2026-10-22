import { forwardRef, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView, useReducedMotion } from 'framer-motion';
import { AnimatedBeam } from '@/registry/magicui/animated-beam';
import { modules } from '../data/modules';
import pages from '../data/pages.json';
import { Check } from './brand-marks';
import { Card } from './ui/card';

const shortNames=['AI Resume','Assessments','AI Interviews','Competencies','Career Coach','Scorecard','Placement','Recruitment'];
const colors=['var(--brand-blue)','var(--brand-green)','var(--brand-gold)','var(--brand-red)','var(--brand-blue)','var(--brand-navy)','var(--brand-green)','var(--brand-blue)'];
const ModuleNode=forwardRef(function ModuleNode({index,onHighlight},ref){
 const [name,,Icon]=modules[index];
 return <Link className="connection-module" to={pages[index+1].path} aria-label={`Explore ${name}`} style={{'--node-color':colors[index]}} onPointerEnter={()=>onHighlight(index)} onPointerLeave={()=>onHighlight(null)} onFocus={()=>onHighlight(index)} onBlur={()=>onHighlight(null)}>
  <span className="connection-circle" ref={ref}><Icon size={25}/></span>
  <span className="connection-node-label"><span className="connection-long-name">{name}</span><span className="connection-short-name">{shortNames[index]}</span></span>
 </Link>;
});

export function ApproachConnections(){
 const containerRef=useRef(null),hubRef=useRef(null),nodes=useRef(Array.from({length:8},()=>({current:null}))).current;
 const [highlight,setHighlight]=useState(null),reduced=useReducedMotion(),visible=useInView(containerRef,{amount:.15});
 return <section id="approach" className="section approach connection-section">
  <div className="connection-copy"><div className="eyebrow">INTELLIGENCE WITH PURPOSE</div><h2>From assessment<br/>to meaningful action.</h2><p>Connect each interview to a development plan. Link each resume to a target role. Use each assessment cycle to understand progress and guide the next intervention.</p><div className="principles"><span><Check/> Evidence you can understand</span><span><Check/> Feedback students can use</span><span><Check/> People responsible for decisions</span></div></div>
  <Card className="connection-panel">
   <div className="connection-panel-heading"><span>ONE CONNECTED ECOSYSTEM</span><small>Preparation → Evidence → Action</small></div>
   <div className="connection-diagram" ref={containerRef}>
    <div className="connection-column connection-inputs">{[0,1,2,3].map(index=><ModuleNode key={index} ref={nodes[index]} index={index} onHighlight={setHighlight}/>)}</div>
    <div className="connection-hub"><Link to="/platform" className="connection-hub-logo" ref={hubRef} aria-label="Explore the v campus platform"><img src="/vcampus-logo.jpg" width="768" height="282" alt="v campus — Campus to Corporate AI"/></Link><span>Connected<br/>intelligence</span></div>
    <div className="connection-column connection-outputs">{[4,5,6,7].map(index=><ModuleNode key={index} ref={nodes[index]} index={index} onHighlight={setHighlight}/>)}</div>
    {nodes.map((node,index)=><AnimatedBeam key={index} containerRef={containerRef} fromRef={node} toRef={hubRef} curvature={[-60,-20,20,60][index%4]} reverse={index>=4} duration={4.8+(index%3)*.3} delay={-.4-index*.6} gradientStartColor={colors[index]} gradientStopColor={index>=4?'var(--brand-blue)':'var(--brand-green)'} active={visible&&!reduced} className={highlight===index?'beam-highlighted':''}/>)}
   </div>
   <p className="connection-caption">{highlight===null?'Eight modules bring preparation, candidate evidence and institutional action together. Explore a module to see its role.':modules[highlight][1]}</p>
  </Card>
 </section>;
}
