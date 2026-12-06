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
  "Enquiries come in while you're on a job – and by the time you reply, they've booked someone else.",
  "You send a quote, hear nothing, and never follow up.",
  "Happy customers never leave a Google review because you forget to ask.",
];

const comparison = [
  { label: "Replies to messages", ai: true, us: true },
  { label: "Every enquiry captured and sent to you – even mid-job", ai: false, us: true },
  { label: "Follow-ups that turn quotes into booked jobs", ai: false, us: true },
  { label: "Rules so the AI never quotes the wrong price", ai: false, us: true },
  { label: "A one-page website on your own .co.za", ai: false, us: true },
  { label: "Set up with you, on your phone, in one day", ai: false, us: true },
];

const builtForSA = [
  { icon: Smartphone, title: "Phone-first", text: "Everything works on your phone. No laptop needed." },
  { icon: Wifi, title: "Data-conscious", text: "Text-first lessons, no autoplay videos. Camera optional in the workshop." },
  { icon: MessageCircle, title: "WhatsApp-first", text: "Built around how South African customers actually book: WhatsApp and voice notes." },
  { icon: ShieldCheck, title: "POPIA-aware", text: "Collect only what you need, with the right privacy wording – done for you." },
];

export default function HomePage() {
  const nextWorkshop = upcoming(workshop.dates)[0];
  const nextSetupDay = upcoming(setupDay.dates).find((d) => d.seatsLeft !== 0);

  const steps = [
    {
      step: "1",
      icon: PlayCircle,
      badge: "Free · Online · Under an hour",
      title: "Get 1 Lead This Week",
      text: "A short online course. Build a free lead form, an AI reply and an instant alert – so you never miss an enquiry again.",
      cta: { href: FREE_COURSE, label: "Start the free course" },
      variant: "outline" as const,
    },
    {
      step: "2",
      icon: CalendarDays,
      badge: `Free · Live online · ${workshop.durationMinutes} min`,
      title: workshop.title,
      text: "Join us live and build your follow-ups, quotes from a photo and Google review requests – and ask about your business.",
      meta: nextWorkshop ? `Next: ${formatEventDate(nextWorkshop.start)}` : "Next date coming soon",
      cta: { href: "/workshop", label: "Book a free seat" },
      variant: "default" as const,
      featured: true,
    },
    {
      step: "3",
      icon: MapPin,
      badge: `In person · ${setupDay.venueArea}`,
      title: "Setup Day",
      text: "One day, max 10 people. We set up your full WhatsApp lead system on your phone and build your one-page website – live before you leave.",
      meta: `${formatRand(setupDay.priceZar)}, website included${nextSetupDay ? ` · Next: ${formatEventDate(nextSetupDay.start)}` : ""}`,
      cta: { href: "/setup-day", label: "See the Setup Day" },
      variant: "outline" as const,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-14 sm:py-20">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            For South African service businesses that get bookings on WhatsApp
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Stop losing customers in your WhatsApp.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            Start free, learn live, then we set it up with you in a day – website included.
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
              <Link href="/workshop">Book the free live workshop</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="container py-14" aria-labelledby="pain-heading">
        <h2 id="pain-heading" className="text-2xl font-bold sm:text-3xl">
          Sound familiar?
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {pain.map((p) => (
            <li key={p} className="rounded-xl border bg-white p-5 text-muted-foreground">
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-lg">
          Every missed message is a missed job. We fix that – in three simple steps.
        </p>
      </section>

      {/* The path */}
      <section className="bg-muted/60 py-14" aria-labelledby="path-heading">
        <div className="container">
          <h2 id="path-heading" className="text-2xl font-bold sm:text-3xl">
            Three steps. Start free.
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Do as much yourself as you like, then let us set the rest up with you.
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
            After your Setup Day: <strong className="text-foreground">Lead System Care</strong> keeps your website running, with
            a 20-minute check-in every month – first month free, then {formatRand(setupDay.careMonthlyZar)}/month. Optional,
            cancel any time.
          </p>
        </div>
      </section>

      {/* vs WhatsApp's AI */}
      <section className="container py-14" aria-labelledby="ai-heading">
        <h2 id="ai-heading" className="text-2xl font-bold sm:text-3xl">
          WhatsApp has AI built in now. Why do I need this?
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          WhatsApp&apos;s AI can reply to customers. Replying isn&apos;t the same as winning the job.
        </p>
        <div className="mt-8 overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">WhatsApp&apos;s built-in AI compared with the MAI lead system</caption>
            <thead className="bg-muted/60 text-xs sm:text-sm">
              <tr>
                <th scope="col" className="p-3 font-semibold sm:p-4">
                  What you get
                </th>
                <th scope="col" className="w-20 p-3 text-center font-semibold sm:w-36 sm:p-4">
                  WhatsApp AI alone
                </th>
                <th scope="col" className="w-20 p-3 text-center font-semibold text-primary sm:w-36 sm:p-4">
                  With MAI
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
            Made for the businesses that keep South Africa running
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Plumbers, electricians, appliance repairers, salons, mobile car washes, gardeners and tutors – if customers
            WhatsApp you to book, this is for you.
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
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-14 text-center" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="text-2xl font-bold sm:text-3xl">
          Catch your next lead this week.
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
