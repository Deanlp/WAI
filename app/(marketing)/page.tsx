import Link from "next/link";
import { ArrowRight, Check, Clock, MessageCircle, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadPhone } from "@/components/marketing/lead-phone";
import { getCourses, type CourseSummary } from "@/lib/courses/queries";
import { FREE_START_SLUG, groupCoursesByPath } from "@/lib/courses/catalogue";
import { siteConfig, testimonials } from "@/lib/site-config";
import { formatZAR } from "@/lib/utils";

const FREE_COURSE = `/courses/${FREE_START_SLUG}`;

// StoryBrand: the plan. Three steps, each one a small, safe action.
const plan = [
  {
    title: "Start free",
    text: "Take Get 1 Lead This Week. In under an hour you'll have a lead form that tells you the moment someone enquires.",
  },
  {
    title: "Pick the problem that costs you most",
    text: "Missed messages, no Google presence, slow quotes or unpaid invoices. Each has one short course.",
  },
  {
    title: "Build it on your phone",
    text: "Every course ends with something working: a form, an auto-reply, a quote template, a follow-up that runs itself.",
  },
];

const guidePoints = [
  "Every course ends with something working, not a certificate",
  "Uses free tools: ChatGPT, Copilot or Gemini, Tally, Make.com, WhatsApp Business",
  "Written in plain English with SA examples, prices in rand",
  "Text-first, so it works on a phone and a small data bundle",
];

const builtForSA = [
  { icon: MessageCircle, title: "WhatsApp-first", text: "Real SA examples: WhatsApp Status, local Facebook Groups and Google Business Profile." },
  { icon: Wifi, title: "Data-conscious", text: "Text-first lessons, no autoplay video, small pages. Learn on a phone with limited data." },
  { icon: Clock, title: "Between jobs", text: "Short lessons you can finish in spare moments. Your progress is saved." },
  { icon: ShieldCheck, title: "POPIA-aware", text: "We show you how to collect only what you need, and we do the same with your data." },
];

const h2 = "text-[28px] font-medium leading-tight tracking-[-0.01em] sm:text-4xl";

export default async function HomePage() {
  let courses: CourseSummary[] = [];
  try {
    courses = await getCourses();
  } catch {
    // Database not reachable – page still renders without the course paths.
  }

  const { groups } = groupCoursesByPath(courses);
  const businessPaths = groups.filter((g) => g.path.audience === "business");
  const personalPath = groups.find((g) => g.path.audience === "personal");
  const paid = courses.filter((c) => !c.is_free).map((c) => c.price_zar);
  const priceFrom = paid.length ? Math.min(...paid) : null;

  return (
    <>
      {/* 1. Hero – the customer's desire, one Direct CTA, one Transitional CTA */}
      <section className="container grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-sm text-muted-foreground">For South African service businesses that get customers on WhatsApp</p>
          <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em] lg:text-[64px]">
            Turn more WhatsApp messages into paid jobs
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Short, plain-language courses that show you how to use free AI to reply faster, quote faster and get paid
            faster. On your phone, between jobs, on a data budget.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#paths">Find the right course for you</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-subtle">Free course · 30–60 minutes · No code, no software to buy</p>
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[20px] border bg-secondary sm:h-[540px] lg:h-[min(640px,calc(100svh-12rem))] lg:min-h-[520px]">
          <LeadPhone className="absolute inset-x-0 top-10 sm:top-12" />
        </div>
      </section>

      {/* 2. The problem – external, internal, philosophical */}
      <section className="border-t" aria-labelledby="problem-heading">
        <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="problem-heading" className={h2}>
            You&apos;re good at the work. It&apos;s everything around the work that slips.
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:pt-2">
            <p>
              An enquiry comes in while you&apos;re under a sink or with a client. By the time you reply that evening,
              they&apos;ve booked someone else. The quote you meant to send is still in your head, and the invoice from
              last month still isn&apos;t paid.
            </p>
            <p>
              It leaves you feeling permanently behind, answering WhatsApps at 10pm and wondering how many customers you
              never even saw. You shouldn&apos;t need a marketing budget or an IT person to run your business like a
              professional.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The guide – empathy and authority (no invented proof; see site-config testimonials) */}
      <section className="border-t bg-secondary/50" aria-labelledby="guide-heading">
        <div className="container py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <h2 id="guide-heading" className={h2}>
                We built {siteConfig.name} for exactly that gap
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                No theory and no generic &ldquo;AI for business&rdquo; videos. Each course solves one problem a South
                African service business actually has, using free tools already on your phone.
              </p>
            </div>
            <ul className="divide-y border-y">
              {guidePoints.map((item) => (
                <li key={item} className="grid grid-cols-[18px_1fr] gap-x-3 py-5 text-lg">
                  <Check className="mt-[5px] h-[18px] w-[18px] text-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {testimonials.length > 0 && (
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.name}>
                  <figure className="h-full rounded-xl border bg-card p-6">
                    <blockquote className="text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-4 text-sm text-muted-foreground">
                      {t.name}, {t.business}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 4. The plan – three steps, plus the agreement plan */}
      <section className="border-t" aria-labelledby="plan-heading">
        <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="plan-heading" className={h2}>
              How it works
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Paid courses are once-off{priceFrom ? `, from ${formatZAR(priceFrom)}` : ""}. No subscription, lifetime
              access, and a full refund within {siteConfig.refundWindowDays} days if it&apos;s not for you.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ol className="divide-y border-y">
            {plan.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[32px_1fr] gap-x-4 py-6">
                <span className="pt-[3px] font-mono text-sm text-subtle tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. The offer – organised by the problem the visitor has */}
      {businessPaths.length > 0 && (
        <section id="paths" className="scroll-mt-20 border-t bg-secondary/50" aria-labelledby="paths-heading">
          <div className="container py-20 sm:py-24">
            <h2 id="paths-heading" className={h2}>
              What&apos;s costing you customers right now?
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">Pick the one that hurts most. Each path has one or two short courses.</p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {businessPaths.map(({ path, courses: list }) => (
                <li key={path.id}>
                  <Link
                    href={`/courses#${path.id}`}
                    className="flex h-full flex-col rounded-xl border bg-card p-6 transition-colors hover:border-foreground/30"
                  >
                    <span className="text-sm text-muted-foreground">{path.problem}</span>
                    <span className="mt-3 text-xl font-medium leading-snug">{path.title}</span>
                    <span className="mt-2 text-muted-foreground">{path.blurb}</span>
                    <span className="mt-4 text-sm text-subtle">{list.map((c) => c.title).join(" · ")}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary">
                      See courses <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {personalPath && (
              <p className="mt-10 text-muted-foreground">
                Looking for AI help for yourself rather than a business, like a CV, a side income or everyday messages?{" "}
                <Link href={`/courses#${personalPath.path.id}`} className="font-medium text-primary underline underline-offset-4">
                  See {personalPath.path.title}
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      )}

      {/* 6 & 7. Stakes and success */}
      <section className="border-t" aria-labelledby="success-heading">
        <div className="container grid gap-6 py-20 sm:py-24 md:grid-cols-2">
          <div className="rounded-xl border p-6 sm:p-8">
            <h2 className="text-xl font-medium">If nothing changes</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Every missed message is a customer who booked whoever replied first. Every quote you don&apos;t follow up is
              work you already did for free.
            </p>
          </div>
          <div className="rounded-xl border border-primary/30 bg-secondary/50 p-6 sm:p-8">
            <h2 id="success-heading" className="text-xl font-medium">
              After a few short courses
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              You finish a job, check your phone and the enquiry is already answered, logged and waiting for a quote that
              takes five minutes. Customers find you on Google, reviews come in on their own and invoices get paid
              without you chasing.
            </p>
          </div>
        </div>
      </section>

      {/* Built for SA – the differentiators */}
      <section className="border-t" aria-labelledby="sa-heading">
        <div className="container py-20 sm:py-24">
          <h2 id="sa-heading" className={h2}>
            Built for how South Africans actually work
          </h2>
          <ul className="mt-10 grid gap-x-16 sm:grid-cols-2">
            {builtForSA.map((f) => (
              <li key={f.title} className="grid grid-cols-[18px_1fr] gap-x-3 border-t py-6">
                <f.icon className="mt-[3px] h-[18px] w-[18px] text-subtle" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-medium">{f.title}</h3>
                  <p className="mt-1 text-muted-foreground">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-subtle">Prices in rand. Pay securely with Payfast: card, Instant EFT and more.</p>
        </div>
      </section>

      {/* Final Direct CTA, repeated */}
      <section className="border-t bg-secondary/50" aria-labelledby="cta-heading">
        <div className="container py-20 text-center sm:py-24">
          <h2 id="cta-heading" className={h2}>
            Get your first lead system working this week
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Free, under an hour, on your phone.</p>
          <Button asChild size="lg" className="mt-8">
            <Link href={FREE_COURSE}>
              Start the free course <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
