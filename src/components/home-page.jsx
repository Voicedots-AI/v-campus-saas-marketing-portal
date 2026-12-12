import { CareerFeatureCards } from './career-ecosystem';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroIntro } from './hero-intro';
import { PlacementAgentSpotlight } from './placement-agent';
import { PostInterviewSection } from './placement-sentiment';
import { GroupDiscussionSpotlight } from './group-discussions';
import { DevelopmentFramework, MedicalSpotlight } from './portfolio';
import { AutonomousInitiatives, CareerInnovations } from './career-innovations';
import { ModuleBento } from './module-bento';
import { Button } from './ui/button';
import { ArrowRight } from './brand-marks';
const homeAudiences = [
 {path:'/for-institutions',name:'For institutions',headline:'Make career readiness an institutional capability.',copy:'Connect competency evidence with voluntary feedback themes, coaching relevance and progress across departments and batches.'},
 {path:'/for-employers',name:'For employers',headline:'Set consistent criteria across hiring teams.',copy:'Define what a role requires and give authorized hiring teams a shared basis for evaluation.'},
 {path:'/solutions/placement-command-center',name:'For placement officers',headline:'Bring readiness and placement coordination together.',copy:'Recognize preparation gaps, coordinate drives and mentor support, and track follow-ups against agreed dates and completion evidence.'},
 {path:'/for-employers',name:'For recruiters',headline:'Carry reviewer notes from one round to the next.',copy:'Coordinate interviews, record outstanding questions and follow candidate progression through each round.'}
];

function Reveal({children,...props}) { const reduced=useReducedMotion(); return <motion.div initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5}} {...props}>{children}</motion.div> }
export function HomePage({ onDemo: bookDemo }) {
  return (
    <main id="main">
      <section className="hero"><HeroIntro onDemo={bookDemo} /></section>
      <CareerFeatureCards />
      <PlacementAgentSpotlight />
      <ModuleBento />
      <DevelopmentFramework compact />
      <GroupDiscussionSpotlight />
      <CareerInnovations />
      <AutonomousInitiatives />
      <PostInterviewSection />
      <MedicalSpotlight />
      <div className="section"><Link className="portfolio-link" to="/platform#portfolio">Explore the full institutional portfolio <ArrowRight/></Link></div>
      <section id="audiences" aria-labelledby="home-audiences-title">
        <Reveal className="home-audiences">
          <div className="eyebrow">DIFFERENT PERSPECTIVES. SHARED PROGRESS.</div>
          <h2 id="home-audiences-title">Built for institutions, placement officers, employers and recruiters.</h2>
          <div className="home-audience-rows">
            {homeAudiences.map((audience) => (
              <article className="home-audience-row" key={audience.name}>
                <h3>{audience.name}</h3>
                <div className="home-audience-detail">
                  <h4>{audience.headline}</h4>
                  <p>{audience.copy}</p>
                </div>
                <Link className="audience-home-link" to={audience.path}>
                  Explore {audience.name.toLowerCase().replace('for ', '')} <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="closing home-closing" aria-labelledby="home-closing-title">
        <h2 id="home-closing-title">One Student.<br /><span>Complete Development Intelligence.</span></h2>
        <p>See how V Campus turns interview evidence into focused coaching and gives placement and hiring teams a clearer view of candidate readiness.</p>
        <Button onClick={bookDemo}>Schedule a 30-Minute Demo <ArrowRight size={18} /></Button>
      </section>
    </main>
  );
}
