import React from 'react';
import { cn } from '@/lib/utils';

type FeatureType = {
 title: string;
 icon: React.ComponentType<{ size?: number }>;
 description: string;
};
type FeatureCardProps = React.ComponentProps<'article'> & { feature: FeatureType };
const squares = [[7, 2], [8, 4], [9, 1], [10, 5], [8, 6]];

export function FeatureCard({ feature, className, ...props }: FeatureCardProps) {
 return <article className={cn('innovation-card', className)} {...props}>
  <div className="innovation-pattern" aria-hidden="true"><GridPattern/></div>
  <div className="innovation-icon"><feature.icon size={28}/></div>
  <h3>{feature.title}</h3><p>{feature.description}</p>
 </article>;
}

function GridPattern() {
 const patternId = React.useId();
 return <svg aria-hidden="true" className="innovation-grid-pattern">
  <defs><pattern id={patternId} width={20} height={20} patternUnits="userSpaceOnUse" x="-12" y="4"><path d="M.5 20V.5H20" fill="none"/></pattern></defs>
  <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`}/>
  <svg x="-12" y="4" overflow="visible">{squares.map(([x,y],i)=><rect key={i} strokeWidth={0} width={21} height={21} x={x*20} y={y*20}/>)}</svg>
 </svg>;
}
