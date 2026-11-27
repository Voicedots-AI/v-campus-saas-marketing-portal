import { Link } from 'react-router-dom';
import { PageHead } from './page-head';
import { motion, useReducedMotion } from 'framer-motion';
import pages from '../data/pages.json';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowRight } from './brand-marks';
import { ModuleShowcase, ModuleJourney, moduleDesigns, EvidenceExample, InterviewFormats, CoachSchedule } from './module-showcase';
import './module-pages.css';
import { GroupDiscussionModuleSection } from './group-discussions';
import { DevelopmentFramework, PortfolioCatalogue, PortfolioConnections } from './portfolio';

export function ModulePageLayout({page,onDemo}) {
 const reduced=useReducedMotion();
 const design=moduleDesigns[page.path]||moduleDesigns['/platform'];
 const relatedModules=page.path==='/solutions/ai-career-coach'
  ? ['/solutions/ai-interviews','/solutions/placement-command-center','/solutions/candidate-scorecard'].map(path=>pages.find(p=>p.path===path)).filter(Boolean)
  : pages.filter(p=>p.path!==page.path).slice(0,3);
 return <main id="main" className={'product-page module-page module-'+design.kind}><PageHead title={page.seoTitle} description={page.seoDescription}/>
 <section className="product-hero"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span>{page.path!=='/platform'&&<><Link to="/platform">Platform</Link><span>/</span></>}<span>{page.name}</span></div><div className="module-hero-grid"><div className="module-hero-copy"><div className="eyebrow">{page.name.toUpperCase()}</div><motion.h1 key={page.path} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}>{page.headline}</motion.h1><p>{page.intro}</p><div className="actions"><Button onClick={onDemo}>{page.cta||'Schedule a demonstration'} <ArrowRight/></Button><Link className="module-platform-link" to={page.path==='/platform'?'/#solutions':'/platform'}>{page.path==='/platform'?'Explore the modules':'See the whole platform'} <ArrowRight/></Link></div><div className="product-hero-note">Evidence-linked insights. Human-led decisions.</div></div><div className="module-hero-visual"><ModuleShowcase kind={design.kind}/></div></div></section>
 {design.kind==='interview'&&<InterviewFormats/>}
 <ModuleJourney design={design}/>
 {design.kind==='coach'&&<CoachSchedule/>}
 {page.path==='/platform'&&<div className="section platform-governance-link"><Link to="/implementation#governance">Explore integrations, access and governance <ArrowRight/></Link></div>}
 <EvidenceExample kind={design.kind}/>
 {['/solutions/ai-assessments','/solutions/competency-intelligence','/solutions/candidate-scorecard'].includes(page.path)&&<DevelopmentFramework/>}
 {page.path==='/platform'&&<PortfolioCatalogue hub/>}
 {page.path==='/solutions/ai-interviews'&&<PortfolioCatalogue groups={['interviews']}/>}
 {page.path==='/solutions/ai-assessments'&&<PortfolioCatalogue groups={['assessment']}/>}
 {page.path==='/solutions/ai-career-coach'&&<><PortfolioCatalogue groups={['coaching']}/><PortfolioConnections paths={['mentoring']}/></>}
 {['/solutions/recruitment-intelligence','/solutions/placement-command-center'].includes(page.path)&&<><PortfolioCatalogue groups={['placement']}/><PortfolioConnections paths={['employers','communication','management']}/></>}
 {page.path==='/solutions/recruitment-intelligence' ? <GroupDiscussionModuleSection/> : ['/solutions/ai-interviews','/solutions/ai-assessments','/solutions/candidate-scorecard','/solutions/placement-command-center'].includes(page.path)&&<div className="module-sentiment-link"><Link className="sentiment-text-link" to="/solutions/ai-group-discussions">Explore AI Group Discussion Intelligence</Link></div>}
 {['/solutions/ai-career-coach','/solutions/ai-interviews','/solutions/ai-assessments','/solutions/candidate-scorecard','/solutions/placement-command-center','/solutions/recruitment-intelligence'].includes(page.path)&&<div className="module-sentiment-link"><Link className="sentiment-text-link" to="/placement-sentiment-360">Explore Placement Sentiment 360° and CoachAI progress</Link></div>}
 <div className="product-sections" id="module-details">{page.sections.map((section,i)=><section className={'product-section '+(section.features.length?'module-capabilities':'module-editorial')+(i%2?' tinted':'')} key={section.heading}><div className="module-section-heading"><div className="section-number">{String(i+1).padStart(2,'0')} / {page.name}</div><h2>{section.heading}</h2></div><div className="module-section-body"><div className="product-copy">{section.paragraphs.map(p=><p key={p}>{p}</p>)}</div>{section.features.length>0&&<div className="feature-grid">{section.features.map((feature,j)=>{const parts=feature.split(' — ');return <Card key={feature} className="feature-card"><span className="feature-number">{String(j+1).padStart(2,'0')}</span><div>{parts.length>1?<><h3>{parts[0]}</h3><p>{parts.slice(1).join(' — ')}</p></>:<p>{feature}</p>}</div></Card>})}</div>}</div></section>)}</div>
 {page.path==='/platform'&&<section className="section solutions"><div className="eyebrow">EXPLORE THE ECOSYSTEM</div><h2>Connected modules.<br/>A continuous career journey.</h2><div className="feature-grid">{pages.slice(1).map((module,i)=><Card className="feature-card" key={module.path}><span className="feature-number">0{i+1}</span><h3><Link to={module.path}>{module.name}</Link></h3><p>{module.intro}</p><Link className="explore" to={module.path}>Explore module <ArrowRight/></Link></Card>)}</div></section>}
 <section className="closing"><div className="eyebrow">LET’S MAKE IT RELEVANT TO YOUR ORGANIZATION</div><h2>Explore your next step.</h2><p>Discuss your priorities, the relevant modules and an appropriate implementation scope.</p><Button onClick={onDemo}>{page.cta||'Schedule a 30-Minute Demo'} <ArrowRight/></Button></section>
 {page.path!=='/platform'&&<aside className="related-modules"><strong>Continue exploring</strong>{relatedModules.map(p=><Link key={p.path} to={p.path}>{p.name} ↗</Link>)}</aside>}
 </main>;
}
export function NotFound(){return <main id="main" className="closing"><PageHead noindex title="Page not found | v campus" description="This page may have moved. Explore the v campus platform for institutions and employers."/><div className="eyebrow">404</div><h1>Let’s get you back on track.</h1><p>The page you are looking for may have moved. Explore the platform or return to the homepage.</p><div className="actions"><Button asChild><Link to="/">Back to Home</Link></Button><Button asChild variant="outline"><Link to="/platform">Explore the Platform</Link></Button></div></main>}
