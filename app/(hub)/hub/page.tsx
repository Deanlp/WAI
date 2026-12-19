import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Blocks, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: brand.parent.name },
  description: "Learn to use AI in your business, or let us build it for you.",
  robots: { index: false, follow: false },
};

const cards = [
  {
    side: "skills" as const,
    icon: GraduationCap,
    text: "Short courses, a free live workshop and in-person Setup Days. You learn to set it up on your own phone.",
    cta: "Learn it yourself",
  },
  {
    side: "studio" as const,
    icon: Blocks,
    text: "I build your website and automations for you, show you how they work, and hand them over.",
    cta: "Have it done for you",
  },
];

export default function HubPage() {
  return (
    <div className="container flex flex-col justify-center py-12 sm:py-16">
      <p className="text-sm text-muted-foreground">{brand.parent.name}</p>
      <h1 className="mt-4 max-w-3xl text-[34px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl sm:tracking-[-0.03em]">
        Learn to use AI in your business, or let us build it for you
      </h1>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {cards.map((c) => {
          const b = brand[c.side];
          return (
            <li key={c.side} data-side={c.side} className="flex flex-col rounded-xl border border-t-4 border-t-primary bg-card p-6 sm:p-8">
              <c.icon className="h-7 w-7 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-medium">{b.name}</h2>
              <p className="mt-2 flex-1 text-muted-foreground">{c.text}</p>
              <Button asChild size="lg" className="mt-6 w-full sm:w-auto sm:self-start">
                <Link href={b.basePath}>
                  {c.cta} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
