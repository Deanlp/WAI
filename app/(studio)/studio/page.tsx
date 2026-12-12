import Link from "next/link";
import { ArrowRight, Bot, Code2, FileText, Globe, Megaphone, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StudioCta, h1Class, h2Class } from "@/components/studio/sections";
import { bookACallHref } from "@/lib/studio";

const services = [
  {
    icon: Globe,
    title: "Websites",
    text: "A simple website on your own .co.za address, with an enquiry form that lands on your phone.",
    href: "/studio/websites",
    cta: "See websites",
  },
  {
    icon: Bot,
    title: "Automation",
    text: "Enquiries, quotes, invoices and bookings that move along without you retyping them.",
    href: "/studio/automation",
    cta: "See automation",
  },
  {
    icon: Smartphone,
    title: "AI receptionist",
    text: "Answers your business calls when you can't, takes the job details and books it into your calendar.",
    href: "/studio/ai-receptionist",
    cta: "Join the waitlist",
    badge: "Coming soon",
  },
  {
    icon: Code2,
    title: "Software",
    text: "Small tools built around how your business actually works.",
    href: bookACallHref("software"),
    cta: "Ask us",
    badge: "Ask us",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    text: "Help getting found locally and asking happy customers for reviews.",
    href: bookACallHref("marketing"),
    cta: "Ask us",
    badge: "Ask us",
  },
  {
    icon: FileText,
    title: "Ready-made kits",
    text: "Step-by-step procedures, checklists and message templates for your type of business, to do it yourself.",
    href: "/kits",
    cta: "See the kits",
  },
];

const steps = [
  {
    title: "A free call",
    text: "Twenty minutes on the phone or a video call. You tell me what's slowing you down. I tell you honestly if I can help.",
  },
  {
    title: "A written quote",
    text: "I send you what I'll build, what it costs in rand, and when it'll be ready. Nothing starts until you say yes.",
  },
  {
    title: "Build and hand over",
    text: "I build it, show you how it works on your phone, and hand over the logins. The domain and the files are yours.",
  },
];

export default function StudioHomePage() {
  return (
    <>
      <section className="container pb-16 pt-12 sm:pt-16">
        <p className="text-sm text-muted-foreground">For small service businesses in South Africa</p>
        <h1 className={h1Class}>We build the website and the automations, so you can get on with the work.</h1>
        <div className="mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            I run an appliance repair business in Cape Town. Customers used to message me while I was halfway through a
            repair, and by the time I answered they&apos;d found someone else.
          </p>
          <p>
            So I built a website and some simple automations for my own business first. Now I build the same kind of thing
            for other small businesses.
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={bookACallHref()}>
              Book a free 20-minute call <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/studio/work">See what I built for my business</Link>
          </Button>
        </div>
      </section>

      <section className="border-t" aria-labelledby="services-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="services-heading" className={h2Class}>
            What we build
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.title} className="flex flex-col rounded-xl border bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <s.icon className="h-6 w-6 text-primary" strokeWidth={1.75} aria-hidden="true" />
                  {s.badge && <Badge variant="secondary">{s.badge}</Badge>}
                </div>
                <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
                <Button asChild variant="outline" className="mt-5 h-11 w-full sm:w-auto sm:self-start">
                  <Link href={s.href}>
                    {s.cta}
                    <span className="sr-only">: {s.title}</span> <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="how-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="how-heading" className={h2Class}>
            How it works
          </h2>
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border bg-card p-6">
                <span className="font-mono text-sm text-subtle tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href="/studio/how-we-work" className="font-medium text-primary underline underline-offset-2">
              More about how we work
            </Link>
          </p>
        </div>
      </section>

      <StudioCta ctaLabel="Book a free 20-minute call" />
    </>
  );
}
