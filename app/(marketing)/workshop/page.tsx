import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, MessageCircle, Smartphone, Video } from "lucide-react";
import { EventRegistrationForm } from "@/components/events/event-registration-form";
import { formatEventDate, upcoming, workshop } from "@/lib/events";

export const metadata: Metadata = {
  title: "Free live workshop: follow-ups, quotes and reviews",
  description:
    "A free 75-minute online workshop for small service businesses. We set up your follow-up messages, quoting from a photo and Google review requests, and you can ask about your own business.",
};

// Dates come from lib/events.ts; re-render so past dates drop off.
export const revalidate = 3600;

const youllBuild = [
  { title: "Following up", text: "Messages for the day after a quote, three days after, and a week after. Plenty of customers only reply to the second or third one." },
  { title: "Quoting from a photo", text: "Ask the customer for a photo and the model number, then have AI draft the quote. You check it before it goes out." },
  { title: "Google reviews", text: "Find your review link and write a short message to send when a job's done." },
  { title: "WhatsApp's AI", text: "If you've got it, we'll go through what it should answer for you and what it shouldn't." },
];

export default function WorkshopPage() {
  const dates = upcoming(workshop.dates);
  const options = dates.map((d) => ({ value: d.start, label: formatEventDate(d.start) }));

  return (
    <>
      <section>
        <div className="container pb-4 pt-12 sm:pt-16">
          <p className="text-sm text-muted-foreground">
            <Link href="/courses" className="underline-offset-4 hover:underline">
              Learn
            </Link>{" "}
            / Live online training · Free · on {workshop.platform} · {workshop.durationMinutes} minutes
          </p>
          <h1 className="mt-4 max-w-3xl text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em]">
            Turn more WhatsApp enquiries into booked jobs
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A free live workshop. We set up your follow-up messages, a way to quote from a photo and your Google review
            request, and you can ask about your own business as we go.
          </p>
        </div>
      </section>

      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          <section aria-labelledby="build-h">
            <h2 id="build-h" className="text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
              What we&apos;ll cover
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {youllBuild.map((b) => (
                <li key={b.title} className="rounded-xl border bg-card p-5">
                  <h3 className="font-medium">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="who-h">
            <h2 id="who-h" className="text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
              Who should come
            </h2>
            <p className="mt-3 text-muted-foreground">
              Anyone who gets bookings on WhatsApp: plumbers, electricians, repairers, hairdressers, car washes, gardeners,
              tutors. You don&apos;t need any tech experience.
            </p>
            <p className="mt-3 text-muted-foreground">
              If you haven&apos;t done the free course, you&apos;re still welcome. It helps to do{" "}
              <Link href="/courses/get-1-lead-this-week" className="font-medium text-primary underline">
                Get 1 Lead This Week
              </Link>{" "}
              first if you can, though. It takes less than an hour.
            </p>
          </section>

          <section aria-labelledby="how-h">
            <h2 id="how-h" className="text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
              What to expect
            </h2>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <Video className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                It&apos;s on {workshop.platform}. Once you register, I&apos;ll send you the link on WhatsApp and email, and a
                reminder on the day.
                </span>
              </li>
              <li className="flex gap-3">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                You can join from your phone. Leave your camera off if you&apos;re watching your data.
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                It runs for {workshop.durationMinutes} minutes, with time for questions.
                </span>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                At the end I&apos;ll tell you about the in-person{" "}
                <Link href="/setup-day" className="font-medium text-primary underline">
                  Setup Day
                </Link>
                , for anyone who wants help setting everything up. You don&apos;t have to book it.
                </span>
              </li>
            </ul>
          </section>
        </div>

        <aside aria-labelledby="register-h" className="h-fit rounded-xl border bg-card p-6 shadow-[0_8px_24px_rgba(31,27,22,0.06)] lg:sticky lg:top-24">
          <h2 id="register-h" className="flex items-center gap-2 text-xl font-medium">
            <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
            {dates.length > 0 ? "Book a seat" : "No dates yet"}
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            {dates.length > 0
              ? "Choose a date and fill in your details."
              : "Leave your details and I'll WhatsApp you when the next date is set."}
          </p>
          <EventRegistrationForm
            eventType="workshop"
            dateOptions={options}
            submitLabel={dates.length > 0 ? "Book my seat" : "Let me know"}
            successTitle={dates.length > 0 ? "You're booked" : "Thanks, I'll be in touch"}
            successText={
              dates.length > 0
                ? "I'll send you the link on WhatsApp and email, and a reminder on the day."
                : "I'll WhatsApp you as soon as there's a date."
            }
          />
        </aside>
      </div>
    </>
  );
}
