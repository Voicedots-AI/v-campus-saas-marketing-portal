import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroIntro } from './hero-intro';
import { JourneyComparison } from './journey-comparison';
import { FeatureRibbon } from './feature-ribbon';
import { InteractiveDashboard } from './interactive-dashboard';
import { ApproachConnections } from './approach-connections';
import { ModuleBento } from './module-bento';
import { Button } from './ui/button';
import { ArrowRight } from './brand-marks';
import { audiences } from '../data/site-content';

function Reveal({children,...props}) { const reduced=useReducedMotion(); return <motion.div initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5}} {...props}>{children}</motion.div> }
export function HomePage({onDemo:bookDemo}){return <main id="main"><section className="hero"><HeroIntro onDemo={bookDemo}/><InteractiveDashboard/></section><JourneyComparison onDemo={bookDemo}/><section id="solutions" className="section solutions"><Reveal><div className="section-heading"><div><div className="eyebrow">ONE ECOSYSTEM. CONNECTED INTELLIGENCE.</div><h2>The intelligence behind<br/>every next step.</h2></div><p>From the first resume to the next opportunity.<br/>Eight modules. One continuous journey.</p></div><ModuleBento/></Reveal></section><section id="audiences" className="section"><Reveal><div className="eyebrow">DIFFERENT PERSPECTIVES. SHARED PROGRESS.</div><h2>Built for the whole career ecosystem.</h2><div className="audiences">{[['01','For institutions','Make career readiness an institutional capability.','Coordinate preparation, identify gaps and review placement progress across departments and batches.'],['02','For students','Move forward with a clearer plan.','Understand your strengths, practise with direction and present your capabilities clearly.'],['03','For employers','Find the evidence that matters.','Compare candidate evidence with role requirements and support structured human review.']].map(([n,t,h,p])=><article key={n}><span>{n} /</span><h3>{t}</h3><h4>{h}</h4><p>{p}</p><Link className="audience-home-link" to={audiences[Number(n)-1].path}>Explore {t.toLowerCase().replace('for ','')} <ArrowRight size={17}/></Link></article>)}</div></Reveal></section><ApproachConnections/><FeatureRibbon/><section className="closing"><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>See what your institution<br/>can do next.</h2><p>Let’s connect your students, placement priorities and recruitment workflows.</p><Button onClick={bookDemo}>Schedule a 30 Minute Demo <ArrowRight size={18}/></Button><small>A focused conversation around your institution’s priorities.</small></section></main>}
