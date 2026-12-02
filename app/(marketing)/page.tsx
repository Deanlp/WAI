import Link from "next/link";
import { ArrowRight, BatteryCharging, Bell, ClipboardList, MessageCircle, ShieldCheck, Smartphone, Sparkles, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CourseCard } from "@/components/course/course-card";
import { getCourses, type CourseSummary } from "@/lib/courses/queries";
import { testimonials } from "@/lib/site-config";

const FREE_COURSE = "/courses/get-1-lead-this-week";

const steps = [
  { icon: ClipboardList, title: "Pick one offer", text: "Like a R250 basic car wash or a free geyser check quote. Specific offers get a yes." },
  { icon: Smartphone, title: "Build a free form", text: "A mobile-friendly Tally form that asks only for name, WhatsApp number and enquiry." },
  { icon: Sparkles, title: "Let AI write it", text: "Use free AI (Copilot, ChatGPT or Gemini) to write a friendly confirmation message." },
  { icon: Bell, title: "Never miss a lead", text: "Make.com emails you the moment someone enquires – even while you're on a job." },
];

const builtForSA = [
  { icon: BatteryCharging, title: "Load-shedding friendly", text: "Text-first lessons you can finish on your phone, by torchlight if need be. Your progress is saved." },
  { icon: Wifi, title: "Data-conscious", text: "Small pages, no autoplay videos, no heavy images. Videos are optional extras." },
  { icon: MessageCircle, title: "WhatsApp-first", text: "Real SA examples: WhatsApp Status, local Facebook Groups and Google Business Profile." },
  { icon: ShieldCheck, title: "POPIA-aware", text: "We show you how to collect only what you need, and we do the same with your data." },
];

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
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-14 sm:py-20">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">Free course · 30 – 60 minutes · No code, no cost</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Stop losing leads in your WhatsApp DMs.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            MAI Academy teaches South African small business owners to use free AI and simple automation to capture every
            enquiry – in plain language, on your phone, at your own pace.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-[#084b91] hover:bg-white/90">
              <Link href={FREE_COURSE}>
                Get 1 Lead This Week – free <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/courses">See all courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How the free course works */}
      <section className="container py-14" aria-labelledby="how-heading">
        <h2 id="how-heading" className="text-2xl font-bold sm:text-3xl">
          Your first lead system in under an hour
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          The free course walks you through four small steps. No software to buy, no coding, no tech jargon.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Card className="h-full">
                <CardHeader>
                  <s.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  <CardTitle>
                    <span className="text-muted-foreground">{i + 1}.</span> {s.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{s.text}</CardContent>
              </Card>
            </li>
          ))}
        </ol>
        <Button asChild size="lg" className="mt-8">
          <Link href={FREE_COURSE}>
            Start the free course <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>

      {/* Courses */}
      {courses.length > 0 && (
        <section className="bg-muted/60 py-14" aria-labelledby="courses-heading">
          <div className="container">
            <h2 id="courses-heading" className="text-2xl font-bold sm:text-3xl">
              Courses
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Start free. Level up when you&apos;re ready. Once-off prices, no subscriptions.</p>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Social proof – only real testimonials (see lib/site-config.ts) */}
      <section className="container py-14" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="text-2xl font-bold sm:text-3xl">
          Made for the businesses that keep South Africa running
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Plumbers, salons, mobile car washes, tutors, gardeners, electricians and appliance repairers – if customers message
          you to book, this is for you.
        </p>
        {testimonials.length > 0 && (
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="h-full rounded-xl border p-5">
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

      {/* Built for SA */}
      <section className="border-t bg-[#f5f9ff] py-14" aria-labelledby="sa-heading">
        <div className="container">
          <h2 id="sa-heading" className="text-2xl font-bold sm:text-3xl">
            Built for South Africa 🇿🇦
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
          <p className="mt-8 text-muted-foreground">Prices in rand. Pay securely with Payfast – card, Instant EFT and more.</p>
        </div>
      </section>
    </>
  );
}
