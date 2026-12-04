import Link from "next/link";
import { ArrowRight, Check, Clock, MessageCircle, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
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

const builtForSA = [
  { icon: MessageCircle, title: "WhatsApp-first", text: "Real SA examples: WhatsApp Status, local Facebook Groups and Google Business Profile." },
  { icon: Wifi, title: "Data-conscious", text: "Text-first lessons, no autoplay video, small pages. Learn on a phone with limited data." },
  { icon: Clock, title: "Between jobs", text: "Short lessons you can finish in spare moments. Your progress is saved." },
  { icon: ShieldCheck, title: "POPIA-aware", text: "We show you how to collect only what you need, and we do the same with your data." },
];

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
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-14 sm:py-20">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            For South African service businesses that get customers on WhatsApp
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Turn more WhatsApp messages into paid jobs.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            Short, plain-language courses that show you how to use free AI to reply faster, quote faster and get paid
            faster. On your phone, between jobs, on a data budget.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-[#084b91] hover:bg-white/90">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="#paths">Find the right course for you</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/80">Free course takes 30 to 60 minutes. No code, no software to buy.</p>
        </div>
      </section>

      {/* 2. The problem – external, internal, philosophical */}
      <section className="container py-14" aria-labelledby="problem-heading">
        <h2 id="problem-heading" className="max-w-2xl text-2xl font-bold sm:text-3xl">
          You&apos;re good at the work. It&apos;s everything around the work that slips.
        </h2>
        <div className="mt-6 grid max-w-4xl gap-6 text-lg text-muted-foreground md:grid-cols-2">
          <p>
            An enquiry comes in while you&apos;re under a sink or with a client. By the time you reply that evening,
            they&apos;ve booked someone else. The quote you meant to send is still in your head, and the invoice from last
            month still isn&apos;t paid.
          </p>
          <p>
            It leaves you feeling permanently behind, answering WhatsApps at 10pm and wondering how many customers you
            never even saw. You shouldn&apos;t need a marketing budget or an IT person to run your business like a
            professional.
          </p>
        </div>
      </section>

      {/* 3. The guide – empathy and authority (no invented proof; see site-config testimonials) */}
      <section className="border-y bg-muted/60 py-14" aria-labelledby="guide-heading">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="guide-heading" className="text-2xl font-bold sm:text-3xl">
              We built {siteConfig.name} for exactly that gap
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              No theory and no generic &ldquo;AI for business&rdquo; videos. Each course solves one problem a South
              African service business actually has, using free tools you already have on your phone.
            </p>
          </div>
          <ul className="space-y-3 text-lg">
            {[
              "Every course ends with something working, not a certificate",
              "Uses free tools: ChatGPT, Copilot or Gemini, Tally, Make.com, WhatsApp Business",
              "Written in plain English with SA examples, prices in rand",
              "Text-first, so it works on a phone and a small data bundle",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        {testimonials.length > 0 && (
          <ul className="container mt-10 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="h-full rounded-xl border bg-white p-5">
                  <blockquote className="text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {t.name}, {t.business}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 4. The plan – three steps, plus the agreement plan */}
      <section className="container py-14" aria-labelledby="plan-heading">
        <h2 id="plan-heading" className="text-2xl font-bold sm:text-3xl">
          How it works
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {plan.map((step, i) => (
            <li key={step.title} className="rounded-xl border p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-muted-foreground">
          Paid courses are once-off{priceFrom ? `, from ${formatZAR(priceFrom)}` : ""}. No subscription, lifetime access,
          and a full refund within {siteConfig.refundWindowDays} days if it&apos;s not for you.
        </p>
      </section>

      {/* 5. The offer – organised by the problem the visitor has */}
      {businessPaths.length > 0 && (
        <section id="paths" className="scroll-mt-20 bg-muted/60 py-14" aria-labelledby="paths-heading">
          <div className="container">
            <h2 id="paths-heading" className="text-2xl font-bold sm:text-3xl">
              What&apos;s costing you customers right now?
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Pick the one that hurts most. Each path has one or two short courses.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {businessPaths.map(({ path, courses: list }) => (
                <li key={path.id}>
                  <Link
                    href={`/courses#${path.id}`}
                    className="flex h-full flex-col rounded-xl border bg-white p-5 transition-colors hover:border-primary"
                  >
                    <span className="text-sm font-medium text-primary">{path.problem}</span>
                    <span className="mt-2 text-lg font-semibold">{path.title}</span>
                    <span className="mt-1 text-muted-foreground">{path.blurb}</span>
                    <span className="mt-4 text-sm text-muted-foreground">
                      {list.map((c) => c.title).join(" · ")}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 font-medium text-primary">
                      See courses <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {personalPath && (
              <p className="mt-8 text-muted-foreground">
                Looking for AI help for yourself rather than a business, like a CV, a side income or everyday messages?{" "}
                <Link href={`/courses#${personalPath.path.id}`} className="font-medium text-primary underline">
                  See {personalPath.path.title}
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      )}

      {/* 6 & 7. Stakes and success */}
      <section className="container py-14" aria-labelledby="success-heading">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6">
            <h2 className="text-lg font-semibold">If nothing changes</h2>
            <p className="mt-2 text-muted-foreground">
              Every missed message is a customer who booked whoever replied first. Every quote you don&apos;t follow up is
              work you already did for free.
            </p>
          </div>
          <div className="rounded-xl border-2 border-primary/30 bg-[#f5f9ff] p-6">
            <h2 id="success-heading" className="text-lg font-semibold">
              After a few short courses
            </h2>
            <p className="mt-2 text-muted-foreground">
              You finish a job, check your phone and the enquiry is already answered, logged and waiting for a quote that
              takes five minutes. Customers find you on Google, reviews come in on their own and invoices get paid
              without you chasing.
            </p>
          </div>
        </div>
      </section>

      {/* Built for SA – the differentiators */}
      <section className="border-t bg-[#f5f9ff] py-14" aria-labelledby="sa-heading">
        <div className="container">
          <h2 id="sa-heading" className="text-2xl font-bold sm:text-3xl">
            Built for how South Africans actually work
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {builtForSA.map((f) => (
              <li key={f.title} className="rounded-xl border bg-white p-5">
                <f.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted-foreground">Prices in rand. Pay securely with Payfast: card, Instant EFT and more.</p>
        </div>
      </section>

      {/* Final Direct CTA, repeated */}
      <section className="container py-14 text-center" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="text-2xl font-bold sm:text-3xl">
          Get your first lead system working this week
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">Free, under an hour, on your phone.</p>
        <Button asChild size="lg" className="mt-6">
          <Link href={FREE_COURSE}>
            Start the free course <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  );
}
