import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroIntro } from './hero-intro';
import { JourneyComparison } from './journey-comparison';
import { FeatureRibbon } from './feature-ribbon';
import { InteractiveDashboard } from './interactive-dashboard';
import { StudentImprovementJourney } from './student-improvement-journey';
import { AutonomousInitiatives, CareerInnovations } from './career-innovations';
import { ModuleBento } from './module-bento';
import { Button } from './ui/button';
import { ArrowRight } from './brand-marks';
const homeAudiences = [
 {path:'/for-institutions',name:'For institutions',headline:'Make career readiness an institutional capability.',copy:'Coordinate AI interviews, understand competency gaps and guide development across departments and batches.'},
 {path:'/for-employers',name:'For employers',headline:'Set consistent criteria across hiring teams.',copy:'Define what a role requires and give authorized hiring teams a shared basis for evaluation.'},
 {path:'/solutions/placement-command-center',name:'For placement officers',headline:'Bring readiness and placement coordination together.',copy:'Track preparation across batches, coordinate recruitment drives and review placement progress from one connected workspace.'},
 {path:'/for-employers',name:'For recruiters',headline:'Carry reviewer notes from one round to the next.',copy:'Coordinate interviews, record outstanding questions and follow candidate progression through each round.'}
];

function Reveal({children,...props}) { const reduced=useReducedMotion(); return <motion.div initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5}} {...props}>{children}</motion.div> }
export function HomePage({ onDemo: bookDemo }) {
  return (
    <main id="main">
      <section className="hero"><HeroIntro onDemo={bookDemo} /></section>
      <section id="solutions" className="section solutions">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">ONE ECOSYSTEM. CONNECTED INTELLIGENCE.</div>
              <h2>From preparation<br />to informed decisions.</h2>
            </div>
            <p>From the first resume to the next opportunity.<br />Six connected capabilities. One continuous journey.</p>
          </div>
          <ModuleBento />
        </Reveal>
      </section>
      <CareerInnovations />
      <JourneyComparison onDemo={bookDemo} />
      <section className="hero dashboard-preview" aria-label="Interactive platform preview">
        <InteractiveDashboard />
      </section>
      <AutonomousInitiatives />
      <StudentImprovementJourney />
      <section id="audiences" className="section">
        <Reveal>
          <div className="eyebrow">DIFFERENT PERSPECTIVES. SHARED PROGRESS.</div>
          <h2>Built for institutions, placement officers,<br />employers and recruiters.</h2>
          <div className="audiences">
            {homeAudiences.map((audience, i) => (
              <article key={audience.name}>
                <span>0{i + 1} /</span>
                <h3>{audience.name}</h3>
                <h4>{audience.headline}</h4>
                <p>{audience.copy}</p>
                <Link className="audience-home-link" to={audience.path}>
                  Explore {audience.name.toLowerCase().replace('for ', '')} <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="closing">
        <div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
        <h2>See what your organization<br />can do next.</h2>
        <p>Let’s connect your readiness, assessment and recruitment priorities.</p>
        <Button onClick={bookDemo}>Schedule a 30 Minute Demo <ArrowRight size={18} /></Button>
        <small>A focused conversation around your institution or hiring team’s priorities.</small>
      </section>
      <FeatureRibbon />
    </main>
  );
}
