// Original filled brand marks, rather than an application icon library.
const paths = {
 FileText: <><rect x="10" y="5" width="24" height="34" rx="4" fill="currentColor"/><path d="M16 15h12M16 21h12M16 27h7" stroke="white" strokeWidth="2.5"/></>,
 Brain: <>{[0,1,2].map(i=><rect key={i} x={8+i*10} y={22-i*7} width="7" height={16+i*7} rx="3" fill="currentColor"/>)}</>,
 Mic: <><rect x="17" y="5" width="11" height="25" rx="6" fill="currentColor"/><path d="M11 24a11 11 0 0 0 22 0M22 35v7" fill="none" stroke="currentColor" strokeWidth="3"/></>,
 Compass: <><circle cx="22" cy="22" r="17" fill="currentColor" opacity=".18"/><path d="m28 10-2 16-16 8 8-17Z" fill="currentColor"/><circle cx="22" cy="22" r="3" fill="white"/></>,
 Sparkles: <><path d="m22 3 5 14 14 5-14 5-5 14-5-14-14-5 14-5Z" fill="currentColor"/><circle cx="36" cy="8" r="4" fill="currentColor" opacity=".4"/></>,
 UserRound: <><rect x="5" y="9" width="34" height="28" rx="5" fill="currentColor" opacity=".16"/><circle cx="16" cy="20" r="5" fill="currentColor"/><path d="M8 32a8 8 0 0 1 16 0M28 18h6M28 24h6" stroke="currentColor" strokeWidth="3" fill="none"/></>,
 LayoutDashboard: <>{[[5,5,15,19],[24,5,15,11],[5,28,15,11],[24,20,15,19]].map((v,i)=><rect key={i} x={v[0]} y={v[1]} width={v[2]} height={v[3]} rx="3" fill="currentColor" opacity={i===1||i===2?.4:1}/>)}</>,
 Briefcase: <><rect x="5" y="14" width="34" height="25" rx="5" fill="currentColor"/><path d="M15 14V7h14v7" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M5 25h34" stroke="white" strokeWidth="2"/><rect x="19" y="22" width="6" height="7" rx="1" fill="white"/></>
};
const mark=name=>function BrandMark({size=32}){return <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" className="brand-mark">{paths[name]}</svg>};
export const FileText=mark('FileText'), Brain=mark('Brain'), Mic=mark('Mic'), Compass=mark('Compass'), Sparkles=mark('Sparkles'), UserRound=mark('UserRound'), LayoutDashboard=mark('LayoutDashboard'), Briefcase=mark('Briefcase');
const glyph=(text,kind)=>function Glyph(){return <span aria-hidden="true" className={`glyph ${kind||''}`}>{text}</span>};
export const ArrowRight=glyph('↗','arrow'),X=glyph('×'),Menu=glyph('☰'),Check=glyph('✓');

export function ChevronDown(){return <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
