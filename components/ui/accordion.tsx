"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "rounded-[20px] bg-white overflow-hidden transition-shadow duration-300 data-[state=open]:shadow-[0_8px_24px_rgba(3,4,5,0.05)]",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-4 px-6 py-6 md:px-8 md:py-7 text-left text-[18px] md:text-[22px] font-medium leading-[1.4] tracking-[-0.3px] text-[#030405] cursor-pointer",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f4f4] text-[#030405] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[state=open]:bg-[#030405] group-data-[state=open]:text-white">
        <Plus className="h-[18px] w-[18px] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[state=open]:rotate-[135deg]" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="group/content overflow-hidden text-[16px] md:text-[18px] leading-[1.5] text-[#030405]/60 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up"
    {...props}
  >
    <div
      className={cn(
        "px-6 pb-6 md:px-8 md:pb-7 pt-0 max-w-[920px] transition-[opacity,transform] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[state=open]/content:translate-y-0 group-data-[state=open]/content:opacity-100 group-data-[state=open]/content:delay-100 group-data-[state=open]/content:duration-500 group-data-[state=closed]/content:-translate-y-2 group-data-[state=closed]/content:opacity-0 group-data-[state=closed]/content:duration-300",
        className
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;
