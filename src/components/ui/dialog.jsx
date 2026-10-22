import React from 'react';
import * as Primitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
export const Root=Primitive.Root, Portal=Primitive.Portal, Close=Primitive.Close, Title=Primitive.Title, Description=Primitive.Description;
export const Overlay=React.forwardRef(({className,...props},ref)=><Primitive.Overlay ref={ref} className={cn('dialog-overlay',className)} {...props}/>);
export const Content=React.forwardRef(({className,...props},ref)=><Primitive.Content ref={ref} className={cn('dialog',className)} {...props}/>);
Overlay.displayName='DialogOverlay';Content.displayName='DialogContent';
