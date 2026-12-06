import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/site-config";
import { formatEventDate, formatRand, setupDay, upcoming, workshop } from "@/lib/events";

const FREE_COURSE = "/courses/get-1-lead-this-week";

// Next dates come from lib/events.ts; re-render hourly so past dates drop off.
export const revalidate = 3600;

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

const builtForSA = [
  { icon: Smartphone, title: "Works on your phone", text: "You don't need a laptop for any of it." },
  { icon: Wifi, title: "Easy on data", text: "The lessons are mostly text. Videos are optional, and you can keep your camera off in the live session." },
  { icon: MessageCircle, title: "WhatsApp first", text: "That's where your customers already are, voice notes and all." },
  { icon: ShieldCheck, title: "POPIA sorted", text: "We show you how to ask only for the details you need, and give you the privacy wording to use." },
];

export default function HomePage() {
  const nextWorkshop = upcoming(workshop.dates)[0];
  const nextSetupDay = upcoming(setupDay.dates).find((d) => d.seatsLeft !== 0);

  const steps = [
    {
      step: "1",
      icon: PlayCircle,
      badge: "Free · online · under an hour",
      title: "Get 1 Lead This Week",
      text: "Make a simple enquiry form, a reply that goes out on its own, and an alert on your phone when someone gets in touch. Do it in your own time.",
      cta: { href: FREE_COURSE, label: "Start the course" },
      variant: "outline" as const,
    },
    {
      step: "2",
      icon: CalendarDays,
      badge: `Free · on ${workshop.platform} · ${workshop.durationMinutes} minutes`,
      title: workshop.title,
      text: "We go through follow-up messages, quoting from a photo and asking for reviews. Bring your phone and your questions about your own business.",
      meta: nextWorkshop ? `Next one: ${formatEventDate(nextWorkshop.start)}` : "Next date to be announced",
      cta: { href: "/workshop", label: "Book a seat" },
      variant: "default" as const,
      featured: true,
    },
    {
      step: "3",
      icon: MapPin,
      badge: `In person · ${setupDay.venueArea}`,
      title: "Setup Day",
      text: "Ten people, one day. By the time you leave, it's all working on your phone and you've got a one-page website on your own .co.za address.",
      meta: `${formatRand(setupDay.priceZar)}, website included${nextSetupDay ? `. Next one: ${formatEventDate(nextSetupDay.start)}` : ""}`,
      cta: { href: "/setup-day", label: "Find out more" },
      variant: "outline" as const,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-14 sm:py-20">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            For tradespeople and small service businesses in South Africa
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Stop losing jobs in your WhatsApp.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            I run an appliance repair business in Cape Town. Customers used to message me while I was halfway through a
            repair, and by the time I answered they&apos;d found someone else. This is the simple setup I use now so that
            doesn&apos;t happen. You can learn it for free, or I&apos;ll set it up with you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-[#084b91] hover:bg-white/90">
              <Link href={FREE_COURSE}>
                Start the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/workshop">Join a free live workshop</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="container py-14" aria-labelledby="pain-heading">
        <h2 id="pain-heading" className="text-2xl font-bold sm:text-3xl">
          Where the jobs go
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {pain.map((p) => (
            <li key={p} className="rounded-xl border bg-white p-5 text-muted-foreground">
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-lg">
          None of this needs expensive software. It needs a few things set up properly on your phone.
        </p>
      </section>

      {/* The path */}
      <section className="bg-muted/60 py-14" aria-labelledby="path-heading">
        <div className="container">
          <h2 id="path-heading" className="text-2xl font-bold sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Start with the free course. If you&apos;d like some help, come to a live workshop. If you&apos;d rather I set it
            up with you, book a Setup Day.
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-3">
            {steps.map((s) => (
              <li
                key={s.step}
                className={`flex flex-col rounded-xl border bg-white p-6 ${s.featured ? "border-primary shadow-md ring-1 ring-primary" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
                    {s.step}
                  </span>
                  <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">{s.badge}</p>
                <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
                {s.meta && <p className="mt-4 text-sm font-medium">{s.meta}</p>}
                <Button asChild variant={s.variant} className="mt-4 w-full">
                  <Link href={s.cta.href}>
                    {s.cta.label} <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">
            After the Setup Day, I can host your website for {formatRand(setupDay.careMonthlyZar)} a month. That includes a
            20-minute call each month to look at how many enquiries came in. The first month is free and you can stop
            whenever you like.
          </p>
        </div>
      </section>

      {/* vs WhatsApp's AI */}
      <section className="container py-14" aria-labelledby="ai-heading">
        <h2 id="ai-heading" className="text-2xl font-bold sm:text-3xl">
          Doesn&apos;t WhatsApp do this now?
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          WhatsApp is adding an AI that can answer customers for you. It&apos;s useful, and we&apos;ll help you set it up.
          But answering a message isn&apos;t the same as getting the job.
        </p>
        <div className="mt-8 overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">WhatsApp&apos;s AI on its own compared with our setup</caption>
            <thead className="bg-muted/60 text-xs sm:text-sm">
              <tr>
                <th scope="col" className="p-3 font-semibold sm:p-4">
                  What you get
                </th>
                <th scope="col" className="w-20 p-3 text-center font-semibold sm:w-36 sm:p-4">
                  WhatsApp&apos;s AI on its own
                </th>
                <th scope="col" className="w-20 p-3 text-center font-semibold text-primary sm:w-36 sm:p-4">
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
                        <CheckCircle2 className="mx-auto h-5 w-5 text-primary" aria-label="Yes" />
                      ) : (
                        <X className="mx-auto h-5 w-5 text-muted-foreground" aria-label="No" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Who it's for + social proof */}
      <section className="border-t py-14" aria-labelledby="proof-heading">
        <div className="container">
          <h2 id="proof-heading" className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            <Users className="hidden h-7 w-7 shrink-0 text-primary sm:block" aria-hidden="true" />
            Who this is for
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            If customers WhatsApp you to book a job, this is for you. Plumbers, electricians, appliance repairers,
            hairdressers, car washes, gardeners, tutors. You don&apos;t need to be good with technology. If you can use
            WhatsApp, you can do this.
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
        </div>
      </section>

      {/* Built for SA */}
      <section className="border-t bg-[#f5f9ff] py-14" aria-labelledby="sa-heading">
        <div className="container">
          <h2 id="sa-heading" className="text-2xl font-bold sm:text-3xl">
            A few things we kept in mind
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
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-14 text-center" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="text-2xl font-bold sm:text-3xl">
          Start with the free course
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">It takes less than an hour and doesn&apos;t cost anything.</p>
        <Button asChild size="lg" className="mt-6">
          <Link href={FREE_COURSE}>
            Start the course <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  );
}
