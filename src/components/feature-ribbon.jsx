import { Link } from 'react-router-dom';

const rows = [
 [
  ['AI Resume Builder','ai-resume-intelligence'],
  ['Role-aligned Assessments','ai-assessments'],
  ['AI Interview Practice','ai-interviews'],
  ['12-dimensional Competency Framework','competency-intelligence'],
  ['Personalized Career Coaching','ai-career-coach'],
  ['Candidate Scorecards','candidate-scorecard'],
 ],
 [
  ['Placement Intelligence','placement-command-center'],
  ['Explainable Candidate Matching','recruitment-intelligence'],
  ['Resume & Job Alignment','ai-resume-intelligence'],
  ['Evidence-linked Feedback','ai-interviews'],
  ['Development Roadmaps','ai-career-coach'],
  ['Cohort Readiness Insights','placement-command-center'],
 ]
];

export function FeatureRibbon(){
 return <section className="feature-ribbon" aria-labelledby="feature-ribbon-title">
  <div className="ribbon-heading"><div className="eyebrow">CONNECTED BY DESIGN</div><h2 id="feature-ribbon-title">More possibilities.<br/><span>One connected platform.</span></h2><p>From the first resume to the next opportunity, explore the capabilities that bring the journey together.</p></div>
  <div className="ribbon-lanes">{rows.map((items,row)=><div className={`ribbon-lane lane-${row}`} key={row}><div className="ribbon-track">{[0,1].map(copy=><div className="ribbon-group" key={copy} aria-hidden={copy===1?true:undefined}>{items.map(([name,slug],i)=>copy===0?<Link className={`feature-pill pill-${(i+row*2)%5}`} to={`/solutions/${slug}`} key={name}><span className="pill-spark" aria-hidden="true">✦</span>{name}<span className="pill-arrow" aria-hidden="true">↗</span></Link>:<span className={`feature-pill pill-${(i+row*2)%5}`} key={name}><span className="pill-spark">✦</span>{name}<span className="pill-arrow">↗</span></span>)}</div>)}</div></div>)}</div>
 </section>
}
