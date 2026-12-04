import { forwardRef, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from './ui/button';
import { ChevronDown, Menu, X, Brain } from './brand-marks';

const studio = 'Intelligence';
const studioLinks = [
 ['Platform', 'Explore the v campus platform.', '/platform'],
 ['AI Interview', 'Explore mock and live interviews, role simulations and assessment evidence.', '/solutions/ai-interviews'],
 ['Career Intelligence', 'Explore CareerTwin, ReadyScore, CareerPass and role alignment.', '/career-intelligence']
 ,['Institutional Portfolio', 'Explore administration, mentoring, employer relationships and communication.', '/platform#portfolio']
];
const solutionGroups = [
 { name: 'Preparation', indices: [0, 1, 2] },
 { name: 'Evidence & coaching', indices: [3, 4, 5] },
 { name: 'Placement & recruitment', indices: [6, 7] }
];
const solutionAudienceLinks = [
 ['Institutions', 'Connect preparation, assessment and placement across your institution.', '/for-institutions'],
 ['Placement Officers', 'Coordinate student readiness, recruitment drives and placement progress.', '/solutions/placement-command-center'],
 ['Students', 'Explore preparation and development through your institution.', '/for-students'],
 ['Recruiters', 'Review candidate evidence and coordinate human hiring decisions.', '/for-employers']
];
const resourceLinks = [
 ['Resources', 'Guidance for readiness and placement teams.', '/resources'],
 ['Blogs', 'Perspectives and ideas from v campus.', '/blogs'],
 ['Frequently asked questions', 'Answers about the platform and getting started.', '/#footer-faq']
];
const companyLinks = [
 ['About v campus', 'Our mission and approach to career readiness.', '/about'],
 ['Implementation', 'Plan configuration, integrations and rollout.', '/implementation'],
 ['Contact us', 'Discuss adoption, partnerships or support.', '/contact']
];

export const Navbar = forwardRef(function Navbar({ modules, pages, onDemo }, forwardedRef) {
 const [open, setOpen] = useState(null), [mobile, setMobile] = useState(false);
 const root = useRef(null), triggers = useRef({}), toggle = useRef(null);
 const location = useLocation(), reduced = useReducedMotion();
 const close = () => { setOpen(null); setMobile(false); };
 const goHome = event => {
  close();
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (location.pathname === '/' && !location.hash) {
   window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
 };
 useEffect(() => { close(); }, [location.pathname, location.hash]);
 useEffect(() => {
  const dismiss = e => {
   if (e.type === 'keydown') {
    if (e.key !== 'Escape' || document.querySelector('[role=dialog]')) return;
    if (open) { triggers.current[open]?.focus(); setOpen(null); }
    else if (mobile) { toggle.current?.focus(); setMobile(false); }
   } else if (!root.current?.contains(e.target)) close();
  };
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('keydown', dismiss);
  return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', dismiss); };
 }, [open, mobile]);
 const trigger = name => <button key={name} type="button" className={`nav-trigger ${open === name ? 'nav-trigger-active' : ''}${name === studio ? ' nav-intelligence' : ''}`} data-nav-trigger ref={node => triggers.current[name] = node} aria-expanded={open === name} aria-controls={open === name ? 'primary-mega-panel' : undefined} onClick={() => setOpen(value => value === name ? null : name)} onKeyDown={e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(name); requestAnimationFrame(() => root.current?.querySelector('.nav-mega a')?.focus()); }
 }}><span>{name}</span><span className="nav-chevron"><ChevronDown/></span></button>;
 const renderLinks = links => <div className="nav-role-grid company-nav-grid">
  {links.map(([name, desc, to]) => <Link to={to} onClick={close} key={to}><strong>{name}</strong><p>{desc}</p><span className="nav-role-action">Explore <span aria-hidden="true">&rarr;</span></span></Link>)}
 </div>;
 return <header className="site-navbar" ref={node => { root.current = node; if (typeof forwardedRef === 'function') forwardedRef(node); else if (forwardedRef) forwardedRef.current = node; }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
  <Link to="/" aria-label="v campus home" onClick={goHome}><img src="/vcampus-logo.jpg" className="logo" width="768" height="282" alt="v campus - Campus to Corporate AI"/></Link>
  <nav className={`site-nav-links ${mobile ? 'mobile-open' : ''}`} id="main-navigation" aria-label="Main navigation">
   <NavLink to="/" end onClick={close}>Home</NavLink>
   {trigger(studio)}
   {trigger('Solutions')}
   {trigger('Resources')}
   {trigger('Company')}
  </nav>
  <Button size="sm" className="nav-demo" onClick={() => { close(); onDemo(); }}>Request a 30-Minute Live Demo</Button>
  <button type="button" className="nav-mobile-toggle" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-expanded={mobile} aria-controls="main-navigation" ref={toggle} onClick={() => { setMobile(v => !v); setOpen(null); }}>{mobile ? <X/> : <Menu/>}</button>
  <AnimatePresence>{open && <motion.div key="mega" id="primary-mega-panel" className={`nav-mega nav-mega-simple ${mobile ? 'nav-mega-mobile' : ''}`} role="region" aria-label={`${open} navigation`} initial={reduced ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .18 }}>
   {open === studio ? renderLinks(studioLinks) : open === 'Solutions' ? <><div className="nav-solution-groups">{solutionGroups.map(group => <section className="nav-solution-group" key={group.name} aria-label={group.name}>
    <h2>{group.name}</h2>
    {group.name === 'Placement & recruitment' && <Link className="nav-module" to="/solutions/placement-intelligence" onClick={close}><span className="nav-brand-icon nav-brand-1"><Brain size={26}/></span><div><strong>PlacementAgent</strong><p>Autonomous AI Agentic Placement Operating System</p></div></Link>}
    {group.indices.map(i => { const [name, description, Icon] = modules[i]; return <Link className="nav-module" to={pages[i + 1].path} key={name} onClick={close}><span className={`nav-brand-icon nav-brand-${i % 4}`}><Icon size={26}/></span><div><strong>{name}</strong><p>{description}</p></div></Link>; })}
    {group.name === 'Evidence & coaching' && <Link className="nav-module" to="/solutions/medscore-720" onClick={close}><span className="nav-brand-icon nav-brand-1"><Brain size={26}/></span><div><strong>Medical Colleges · MedScore 720°</strong><p>Competency, professional conduct and student development for medical education.</p></div></Link>}
    {group.name === 'Placement & recruitment' && <><Link className="nav-module-child" to="/solutions/ai-group-discussions" onClick={close}>AI Group Discussion Intelligence</Link><Link className="nav-module-child" to="/placement-sentiment-360" onClick={close}>Placement Sentiment 360°</Link></>}
   </section>)}</div><section className="nav-solution-audiences" aria-labelledby="solution-audiences-title"><h2 id="solution-audiences-title">Solutions for every role</h2>{renderLinks(solutionAudienceLinks)}</section></> : renderLinks(open === 'Resources' ? resourceLinks : companyLinks)}
   <button type="button" className="nav-panel-close" aria-label="Close dropdown" onClick={() => { triggers.current[open]?.focus(); setOpen(null); }}><X/></button>
  </motion.div>}</AnimatePresence>
 </header>;
});
