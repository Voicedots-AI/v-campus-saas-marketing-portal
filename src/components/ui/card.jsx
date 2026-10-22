import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';
export const Card = React.forwardRef(({className,asChild=false,...props},ref)=>{const Comp=asChild?Slot:'div';return <Comp ref={ref} className={cn('card',className)} {...props}/>});
Card.displayName='Card';
