"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/** Collapsible lesson list for small screens. Children = the server-rendered LessonNavList. */
export function MobileLessonList({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Accordion type="single" collapsible className="rounded-lg border px-3 lg:hidden">
      <AccordionItem value="lessons" className="border-b-0">
        <AccordionTrigger>{label}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
