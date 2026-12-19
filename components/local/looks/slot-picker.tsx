"use client";

import { useState } from "react";
import { PreviewButton } from "@/components/local/preview-button";

type Day = { key: string; weekday: string; day: string; month: string; hours: string };

/** Pick a service, a day and a part of the day. Kept on the page only; nothing is booked. */
export function SlotPicker({ services, days }: { services: string[]; days: Day[] }) {
  const [service, setService] = useState(services[0] ?? "");
  const [day, setDay] = useState(0);
  const [part, setPart] = useState<"Morning" | "Afternoon">("Morning");
  const picked = days[day];
  return (
    <section className="lk-slot lk-stack" id="book" aria-labelledby="book-h">
      <h2 id="book-h" className="lk-h2">
        Ask for a time
      </h2>
      {services.length > 1 && (
        <label className="lk-stack-sm">
          <span className="lk-label">Service</span>
          <select className="lk-input" value={service} onChange={(e) => setService(e.target.value)}>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      )}
      {days.length > 0 && (
        <fieldset>
          <legend className="lk-label mb-2">Day</legend>
          <div className="grid grid-cols-5 gap-1.5">
            {days.map((d, i) => (
              <button key={d.key} type="button" className="lk-day" aria-pressed={i === day} onClick={() => setDay(i)}>
                <span className="block">{d.weekday}</span>
                <span className="block text-base font-bold">{d.day}</span>
                <span className="sr-only">{d.month}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className="lk-label mb-2">Time of day</legend>
        <div className="lk-chips">
          {(["Morning", "Afternoon"] as const).map((p) => (
            <button key={p} type="button" className="lk-chip" aria-pressed={p === part} onClick={() => setPart(p)}>
              {p}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="lk-summary">
        <span>
          <strong>{service}</strong>
          <br />
          {picked ? `${picked.weekday} ${picked.day} ${picked.month}, ${part.toLowerCase()}` : part}
        </span>
        <PreviewButton className="lk-btn lk-btn-primary lk-pillbtn" label="Request this time">
          Request this time
        </PreviewButton>
      </div>
      <p className="lk-note">You ask for a time and the business confirms on WhatsApp. A booking calendar could plug in here later.</p>
    </section>
  );
}
