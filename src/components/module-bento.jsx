import { Link } from 'react-router-dom';
import { Card } from './ui/card';
import { ArrowRight } from './brand-marks';
import { careerPillars } from '../data/site-content';
import './module-bento.css';

const photos = {0: 'ai-resume-sculpture', 1: 'interview-practice', 5: 'placement-team'};
const photoLabels = {0: 'From potential to a purposeful profile', 1: 'Practice today. Show up with confidence.', 5: 'A shared view. A clearer way forward.'};
function ProductVisual({index}){
 if(index===1)return <div className="bento-assessment"><div className="bento-mini-heading">Your assessment journey <span>Sample</span></div>{['Aptitude & reasoning','Coding & SQL','Domain knowledge'].map((t,i)=><div className="bento-progress" key={t}><span>{t}</span><i><b style={{width:[78,62,86][i]+'%'}}/></i></div>)}<div className="bento-tags"><span>Think</span><span>Solve</span><span>Demonstrate</span></div></div>;
 if(index===4)return <div className="bento-coach"><span className="bento-spark">✦</span><small>AI CAREER COACH</small><strong>Small steps.<br/>Meaningful progress.</strong><p>Practise structured answers. Build a role-specific project.</p><span className="bento-coach-pill">Your development plan ↗</span></div>;
 return <div className="bento-match"><small>FRONTEND ENGINEER</small><div className="bento-match-line"><span>Role</span><i>↔</i><span>Evidence</span></div><div className="bento-tags"><span>React projects</span><span>Problem solving</span><span>Interview insights</span></div><p>Explainable matches.<br/>Human decisions.</p></div>;
}

export function ModuleBento() {
 return <div className="module-bento">{careerPillars.map(([title, copy, to, label], i) =>
  <Card asChild key={title}><Link className={`bento-card bento-card-${i}`} to={to}>
   {photos[i] ? <div className="bento-photo"><img src={`/images/${photos[i]}.webp`} alt="" width="1100" height="733" loading="lazy" decoding="async"/><span className="bento-photo-label">{photoLabels[i]}</span></div>
    : <div className="bento-product" aria-hidden="true"><ProductVisual index={i === 2 ? 1 : i === 3 ? 4 : 7}/></div>}
   <div className="bento-copy"><small>0{i + 1} / {label}</small><h3>{title}</h3><p>{copy}</p>
    <span className="bento-explore">Explore capability <ArrowRight size={18}/></span>
   </div>
  </Link></Card>
 )}<Link className="career-catalogue-link" to="/platform">Explore all eight platform modules <ArrowRight size={18}/></Link></div>;
}
