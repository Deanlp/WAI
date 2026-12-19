import Link from "next/link";
import { ArrowRight, Check, MessageCircle, ShieldCheck, Smartphone, Wifi, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadPhone } from "@/components/marketing/lead-phone";
import { FREE_START_SLUG } from "@/lib/courses/catalogue";
import { testimonials } from "@/lib/site-config";
import { formatEventDate, formatRand, setupDay, upcoming, workshop } from "@/lib/events";

const FREE_COURSE = `/courses/${FREE_START_SLUG}`;

// Next dates come from lib/events.ts; re-render hourly so past dates drop off.
export const revalidate = 3600;

const h2 = "text-[28px] font-medium leading-tight tracking-[-0.01em] sm:text-4xl";

const pain = [
  "A customer messages at 10am. You see it at 4pm. By then they've booked someone else.",
  "You send a quote and hear nothing back. You mean to follow up, but the week gets away from you.",
  "The job went well and the customer was happy. Nobody asked for a review, so nobody else knows.",
];

const comparison = [
  { label: "Answers customer messages", ai: true, us: true },
  { label: "Every enquiry lands on your phone, even when you're busy", ai: false, us: true },
  { label: "Follow-up messages after you send a quote", ai: false, us: true },
  { label: "Limits on what the AI may say about prices", ai: false, us: true },
  { label: "A one-page website on your own .co.za address", ai: false, us: true },
  { label: "Someone to set it all up with you", ai: false, us: true },
];

const keptInMind = [
  { icon: Smartphone, title: "Works on your phone", text: "You don't need a laptop for any of it." },
  { icon: Wifi, title: "Easy on data", text: "The lessons are mostly text. Videos are optional, and you can keep your camera off in the live workshop." },
  { icon: MessageCircle, title: "WhatsApp first", text: "That's where your customers already are, voice notes and all." },
  { icon: ShieldCheck, title: "POPIA sorted", text: "We show you how to ask only for the details you need, and give you the privacy wording to use." },
];

export default function HomePage() {
  const nextWorkshop = upcoming(workshop.dates)[0];
  const nextSetupDay = upcoming(setupDay.dates).find((d) => d.seatsLeft !== 0);

  const steps = [
    {
      badge: "Free · online · under an hour",
      title: "Get 1 Lead This Week",
      text: "Make a simple enquiry form, a reply that goes out on its own, and an alert on your phone when someone gets in touch. Do it in your own time.",
      cta: { href: FREE_COURSE, label: "Start the course" },
      featured: false,
    },
    {
      badge: `Free · on ${workshop.platform} · ${workshop.durationMinutes} minutes`,
      title: workshop.title,
      text: "We go through follow-up messages, quoting from a photo and asking for reviews. Bring your phone and your questions about your own business.",
      meta: nextWorkshop ? `Next one: ${formatEventDate(nextWorkshop.start)}` : "Next date to be announced",
      cta: { href: "/workshop", label: "Book a seat" },
      featured: true,
    },
    {
      badge: `In person · ${setupDay.venueArea}`,
      title: "Setup Day",
      text: "Ten people, one day. By the time you leave, it's all working on your phone and you've got a one-page website on your own .co.za address.",
      meta: `${formatRand(setupDay.priceZar)}, website included${nextSetupDay ? `. Next one: ${formatEventDate(nextSetupDay.start)}` : ""}`,
      cta: { href: "/setup-day", label: "Find out more" },
      featured: false,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="container grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-sm text-muted-foreground">For tradespeople and small service businesses in South Africa</p>
          <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em] lg:text-[64px]">
            Stop losing jobs in your WhatsApp
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I run an appliance repair business in Cape Town. Customers used to message me while I was halfway through a
            repair, and by the time I answered they&apos;d found someone else. This is the simple setup I use now so that
            doesn&apos;t happen. You can learn it for free, or I&apos;ll set it up with you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/workshop">Join a free live workshop</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-subtle">The free course takes less than an hour. No software to buy.</p>
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[20px] border bg-secondary sm:h-[540px] lg:h-[min(640px,calc(100svh-12rem))] lg:min-h-[520px]">
          <LeadPhone className="absolute inset-x-0 top-10 sm:top-12" />
        </div>
      </section>

      {/* Where the jobs go */}
      <section className="border-t" aria-labelledby="problem-heading">
        <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="problem-heading" className={h2}>
              Where the jobs go
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              None of this needs expensive software. It needs a few things set up properly on your phone.
            </p>
          </div>
          <ul className="divide-y border-y">
            {pain.map((p) => (
              <li key={p} className="py-5 text-lg leading-relaxed">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t bg-secondary/50" aria-labelledby="path-heading">
        <div className="container py-20 sm:py-24">
          <h2 id="path-heading" className={h2}>
            How it works
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Start with the free course. If you&apos;d like some help, come to a live workshop. If you&apos;d rather I set it
            up with you, book a Setup Day.
          </p>
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex flex-col rounded-xl border bg-card p-6 ${s.featured ? "border-primary/40 shadow-[0_8px_24px_rgba(31,27,22,0.08)]" : ""}`}
              >
                <span className="font-mono text-sm text-subtle tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="mt-3 text-sm text-muted-foreground">{s.badge}</span>
                <h3 className="mt-1 text-xl font-medium leading-snug">{s.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
                {s.meta && <p className="mt-4 text-sm text-subtle">{s.meta}</p>}
                <Button asChild variant={s.featured ? "default" : "outline"} className="mt-5 w-full">
                  <Link href={s.cta.href}>
                    {s.cta.label} <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-muted-foreground">
            After the Setup Day, I can host and look after your website for {formatRand(setupDay.careMonthlyZar)} a month, and
            the first month is free. See{" "}
            <Link href="/studio/websites#care" className="font-medium text-primary underline underline-offset-2">
              Website care
            </Link>{" "}
            and the{" "}
            <Link href="/terms" className="font-medium text-primary underline underline-offset-2">
              terms
            </Link>
            .
          </p>
        </div>
      </section>

      {/* WhatsApp's AI */}
      <section className="border-t" aria-labelledby="ai-heading">
        <div className="container py-20 sm:py-24">
          <h2 id="ai-heading" className={h2}>
            Doesn&apos;t WhatsApp do this now?
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            WhatsApp is adding an AI that can answer customers for you. It&apos;s useful, and we&apos;ll help you set it up.
            But answering a message isn&apos;t the same as getting the job.
          </p>
          <div className="mt-10 overflow-hidden rounded-xl border bg-card">
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="sr-only">WhatsApp&apos;s AI on its own compared with our setup</caption>
              <thead className="bg-secondary/60 text-xs text-muted-foreground sm:text-sm">
                <tr>
                  <th scope="col" className="p-3 font-medium sm:p-4">
                    What you get
                  </th>
                  <th scope="col" className="w-20 p-3 text-center font-medium sm:w-40 sm:p-4">
                    WhatsApp&apos;s AI on its own
                  </th>
                  <th scope="col" className="w-20 p-3 text-center font-medium text-primary sm:w-40 sm:p-4">
                    With our setup
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-t">
                    <th scope="row" className="p-3 font-normal sm:p-4">
                      {row.label}
                    </th>
                    {[row.ai, row.us].map((yes, i) => (
                      <td key={i} className="p-3 text-center sm:p-4">
                        {yes ? (
                          <Check className="mx-auto h-[18px] w-[18px] text-primary" strokeWidth={1.75} aria-label="Yes" />
                        ) : (
                          <X className="mx-auto h-[18px] w-[18px] text-subtle" strokeWidth={1.5} aria-label="No" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="border-t bg-secondary/50" aria-labelledby="who-heading">
        <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="who-heading" className={h2}>
            Who this is for
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:pt-2">
            <p>
              If customers WhatsApp you to book a job, this is for you. Plumbers, electricians, appliance repairers,
              hairdressers, car washes, gardeners, tutors.
            </p>
            <p>You don&apos;t need to be good with technology. If you can use WhatsApp, you can do this.</p>
          </div>
          {testimonials.length > 0 && (
            <ul className="grid gap-6 md:grid-cols-3 lg:col-span-2">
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

      {/* A few things we kept in mind */}
      <section className="border-t" aria-labelledby="sa-heading">
        <div className="container py-20 sm:py-24">
          <h2 id="sa-heading" className={h2}>
            A few things we kept in mind
          </h2>
          <ul className="mt-10 grid gap-x-16 sm:grid-cols-2">
            {keptInMind.map((f) => (
              <li key={f.title} className="grid grid-cols-[18px_1fr] gap-x-3 border-t py-6">
                <f.icon className="mt-[3px] h-[18px] w-[18px] text-subtle" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-medium">{f.title}</h3>
                  <p className="mt-1 text-muted-foreground">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-subtle">Prices in rand. Pay by card or Instant EFT through Payfast.</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t bg-secondary/50" aria-labelledby="cta-heading">
        <div className="container py-20 text-center sm:py-24">
          <h2 id="cta-heading" className={h2}>
            Start with the free course
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">It takes less than an hour and doesn&apos;t cost anything.</p>
          <Button asChild size="lg" className="mt-8">
            <Link href={FREE_COURSE}>
              Start the course <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
