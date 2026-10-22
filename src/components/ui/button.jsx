import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const buttonVariants = cva('button', { variants: { variant: { default: 'button-primary', outline: 'button-outline', ghost: 'button-ghost' }, size: { default: '', sm: 'button-sm' } }, defaultVariants: { variant: 'default', size: 'default' } });
export const Button = React.forwardRef(({ className, variant, size, asChild = false, onPointerMove, onPointerLeave, ...props }, ref) => { const Comp = asChild ? Slot : 'button'; return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} onPointerMove={event=>{if(event.pointerType==='mouse'){const r=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--cursor-x',`${event.clientX-r.left}px`);event.currentTarget.style.setProperty('--cursor-y',`${event.clientY-r.top}px`);}onPointerMove?.(event)}} onPointerLeave={event=>{event.currentTarget.style.removeProperty('--cursor-x');event.currentTarget.style.removeProperty('--cursor-y');onPointerLeave?.(event)}} {...props}/>; });
Button.displayName = 'Button';
