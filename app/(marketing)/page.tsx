import Link from "next/link";
import { ArrowRight, Clock, MessageCircle, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course/course-card";
import { LeadPhone } from "@/components/marketing/lead-phone";
import { getCourses, type CourseSummary } from "@/lib/courses/queries";
import { testimonials } from "@/lib/site-config";

const FREE_COURSE = "/courses/get-1-lead-this-week";

const steps = [
  { title: "Pick one offer", text: "Like a R250 basic car wash or a free geyser check quote. Specific offers get a yes." },
  { title: "Build a free form", text: "A mobile-friendly Tally form that asks only for name, WhatsApp number and enquiry." },
  { title: "Let AI write the reply", text: "Use free AI (Copilot, ChatGPT or Gemini) to write a friendly confirmation message." },
  { title: "Never miss a lead", text: "Make.com emails you the moment someone enquires, even while you're on a job." },
];

const builtForSA = [
  { icon: Clock, title: "Learn at your own pace", text: "Short, text-first lessons you can finish on your phone in spare moments. Your progress is saved." },
  { icon: Wifi, title: "Data-conscious", text: "Small pages, no autoplay videos, no heavy images. Videos are optional extras." },
  { icon: MessageCircle, title: "WhatsApp-first", text: "Real SA examples: WhatsApp Status, local Facebook Groups and Google Business Profile." },
  { icon: ShieldCheck, title: "POPIA-aware", text: "We show you how to collect only what you need, and we do the same with your data." },
];

const h2 = "text-[28px] font-medium leading-tight tracking-[-0.01em] sm:text-4xl";

export default async function HomePage() {
  let courses: CourseSummary[] = [];
  try {
    courses = await getCourses();
  } catch {
    // Database not reachable – page still renders without the course list.
  }

  return (
    <>
      {/* Hero */}
      <section className="container grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-sm text-muted-foreground">
            Free course · 30–60 minutes · No code, no cost
          </p>
          <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em] lg:text-[64px]">
            Stop losing leads in your WhatsApp DMs
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Short lessons that show South African small business owners how to catch every enquiry with free AI and simple
            automation. In plain language, on your phone.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={FREE_COURSE}>
                Get 1 Lead This Week, free <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/courses">See all courses</Link>
            </Button>
          </div>
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[20px] border bg-secondary sm:h-[540px] lg:h-[min(640px,calc(100svh-12rem))] lg:min-h-[520px]">
          <LeadPhone className="absolute inset-x-0 top-10 sm:top-12" />
        </div>
      </section>

      {/* How the free course works */}
      <section className="border-t" aria-labelledby="how-heading">
        <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="how-heading" className={h2}>
              Your first lead system in under an hour
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              The free course walks you through four small steps. No software to buy, no coding, no tech jargon.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ol className="divide-y border-y">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[32px_1fr] gap-x-4 py-6">
                <span className="pt-[3px] font-mono text-sm text-subtle tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.text}</p>
                  {i === steps.length - 1 && (
                    <span className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-2 py-1 font-mono text-[11px] leading-none text-primary-foreground" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      New enquiry · 14:32
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Courses */}
      {courses.length > 0 && (
        <section className="border-t bg-secondary/50" aria-labelledby="courses-heading">
          <div className="container py-20 sm:py-24">
            <h2 id="courses-heading" className={h2}>
              Courses
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">Start free. Level up when you&apos;re ready. Once-off prices, no subscriptions.</p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Who it's for + social proof – only real testimonials (see lib/site-config.ts) */}
      <section className="border-t" aria-labelledby="proof-heading">
        <div className="container py-20 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 id="proof-heading" className={h2}>
              Made for the businesses that keep South Africa running
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground lg:pt-2">
              Plumbers, salons, mobile car washes, tutors, gardeners, electricians and appliance repairers. If customers
              message you to book, this is for you.
            </p>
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

      {/* Built for SA */}
      <section className="border-t" aria-labelledby="sa-heading">
        <div className="container py-20 sm:py-24">
          <h2 id="sa-heading" className={h2}>
            Built for South Africa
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
    </>
  );
}
