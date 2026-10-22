import * as React from 'react';
import * as Primitive from '@radix-ui/react-accordion';
import { cn } from '../../lib/utils';

export const Accordion = Primitive.Root;
export const AccordionItem = React.forwardRef(({className,...props},ref)=><Primitive.Item ref={ref} className={cn('faq-item',className)} {...props}/>);
export const AccordionTrigger = React.forwardRef(({children,className,...props},ref)=><Primitive.Header><Primitive.Trigger ref={ref} className={cn('faq-trigger',className)} {...props}>{children}<span className="faq-plus" aria-hidden="true">+</span></Primitive.Trigger></Primitive.Header>);
export const AccordionContent = React.forwardRef(({children,className,...props},ref)=><Primitive.Content ref={ref} className={cn('faq-answer',className)} {...props}><div>{children}</div></Primitive.Content>);
AccordionItem.displayName='AccordionItem';AccordionTrigger.displayName='AccordionTrigger';AccordionContent.displayName='AccordionContent';
