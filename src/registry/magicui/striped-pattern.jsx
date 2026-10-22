import { useId } from 'react';
import { cn } from '@/lib/utils';

// Adapted from Magic UI's SVG striped pattern for JSX and brand-gradient strokes.
// https://magicui.design/r/striped-pattern.json
export function StripedPattern({direction='left',className,width=12,height=12,colors=['currentColor'],...props}){
 const id=useId(),w=Number(width),h=Number(height);
 return <svg aria-hidden="true" focusable="false" className={cn('striped-pattern',className)} xmlns="http://www.w3.org/2000/svg" {...props}>
  <defs>
   <pattern id={`${id}-stripes`} width={w} height={h} patternUnits="userSpaceOnUse">
    {[-w,0,w].map(offset=><line key={offset} x1={offset} y1={direction==='left'?h:0} x2={offset+w} y2={direction==='left'?0:h} stroke="white" strokeWidth=".7"/>)}
   </pattern>
   <mask id={`${id}-mask`} x="0" y="0" width="100%" height="100%" maskUnits="userSpaceOnUse"><rect width="100%" height="100%" fill={`url(#${id}-stripes)`}/></mask>
   <linearGradient id={`${id}-palette`} x1="0%" y1="0%" x2="100%" y2="20%">{colors.map((color,i)=><stop key={i} offset={`${colors.length===1?0:i/(colors.length-1)*100}%`} stopColor={color}/>)}</linearGradient>
  </defs>
  <rect width="100%" height="100%" fill={`url(#${id}-palette)`} mask={`url(#${id}-mask)`}/>
 </svg>;
}
