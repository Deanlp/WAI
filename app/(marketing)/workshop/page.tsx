import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, MessageCircle, Smartphone, Video } from "lucide-react";
import { EventRegistrationForm } from "@/components/events/event-registration-form";
import { formatEventDate, upcoming, workshop } from "@/lib/events";

export const metadata: Metadata = {
  title: "Free live workshop: Catch Every WhatsApp Lead",
  description:
    "A free 75-minute live online workshop for South African service businesses. Build your WhatsApp follow-ups, quotes and review requests with us – on your phone.",
};

// Dates come from lib/events.ts; re-render so past dates drop off.
export const revalidate = 3600;

const youllBuild = [
  { title: "Follow-ups that book the job", text: "Ready-to-send messages for 24 hours, 3 days and 7 days after an enquiry." },
  { title: "Quotes from a photo", text: "Ask for a photo and model number, then let AI draft your quote – you check it before it goes." },
  { title: "Google reviews on autopilot", text: "Your review link and a message that goes out when a job is done." },
  { title: "Your AI Rules", text: "What WhatsApp's built-in AI may answer – and what it must never answer." },
];

export default function WorkshopPage() {
  const dates = upcoming(workshop.dates);
  const options = dates.map((d) => ({ value: d.start, label: formatEventDate(d.start) }));

  return (
    <>
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-12 sm:py-16">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            Free · Live online · {workshop.durationMinutes} minutes
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{workshop.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            Turn WhatsApp enquiries into booked jobs. We build your follow-ups, quotes and review requests together, live – and
            you can ask about <em>your</em> business.
          </p>
        </div>
      </section>

      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          <section aria-labelledby="build-h">
            <h2 id="build-h" className="text-2xl font-bold">
              What you&apos;ll build
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {youllBuild.map((b) => (
                <li key={b.title} className="rounded-xl border p-5">
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="who-h">
            <h2 id="who-h" className="text-2xl font-bold">
              Who it&apos;s for
            </h2>
            <p className="mt-3 text-muted-foreground">
              Owner-run service businesses that get bookings on WhatsApp: plumbers, electricians, appliance repairers, salons,
              mobile car washes, gardeners and tutors. No tech skills needed.
            </p>
            <p className="mt-3 text-muted-foreground">
              Haven&apos;t done the free course yet? That&apos;s fine – but{" "}
              <Link href="/courses/get-1-lead-this-week" className="font-medium text-primary underline">
                Get 1 Lead This Week
              </Link>{" "}
              (under an hour) gets you more out of the workshop.
            </p>
          </section>

          <section aria-labelledby="how-h">
            <h2 id="how-h" className="text-2xl font-bold">
              How it works
            </h2>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <Video className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                Live on {workshop.platform}. We WhatsApp and email you the link after you register, plus a reminder on the day.
                </span>
              </li>
              <li className="flex gap-3">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                Join on your phone. Camera optional – keep it off to save data.
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                {workshop.durationMinutes} minutes, including time for your questions.
                </span>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                At the end, we&apos;ll tell you about our in-person{" "}
                <Link href="/setup-day" className="font-medium text-primary underline">
                  Setup Day
                </Link>
                . No pressure – the workshop is useful on its own.
                </span>
              </li>
            </ul>
          </section>
        </div>

        <aside aria-labelledby="register-h" className="h-fit rounded-xl border bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 id="register-h" className="flex items-center gap-2 text-xl font-bold">
            <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
            {dates.length > 0 ? "Book your free seat" : "Next dates coming soon"}
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            {dates.length > 0
              ? "Pick a date – it takes 30 seconds."
              : "Leave your details and we'll WhatsApp you as soon as the next date is set."}
          </p>
          <EventRegistrationForm
            eventType="workshop"
            dateOptions={options}
            submitLabel={dates.length > 0 ? "Book my free seat" : "Tell me the next date"}
            successTitle={dates.length > 0 ? "You're booked!" : "You're on the list"}
            successText={
              dates.length > 0
                ? "We'll WhatsApp and email you the joining link, plus a reminder on the day. See you there."
                : "We'll WhatsApp you as soon as the next workshop date is set."
            }
          />
        </aside>
      </div>
    </>
  );
}
