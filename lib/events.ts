/**
 * Free live workshop + in-person Setup Day: dates, prices and venue.
 *
 * Edit this file to publish new dates. Dates are ISO strings in SA time
 * (+02:00). Past dates are hidden automatically. Leave an array empty and
 * the page shows "next dates coming soon" with an interest form instead.
 *
 * ⚠️ Only list dates you've actually booked (venue confirmed). A listed date
 * with a seat count is an offer to the public (CPA s41 – no misleading
 * availability).
 */

export type EventDate = {
  /** Start time, e.g. "2027-01-19T19:00:00+02:00" */
  start: string;
  /** Seats left. Setup Day only – update by hand as payments come in. */
  seatsLeft?: number;
};

export const workshop = {
  title: "Free live workshop",
  durationMinutes: 75,
  /** e.g. "Google Meet" or "Zoom". The link is sent after registration. */
  platform: "Google Meet",
  dates: [
    // { start: "2027-01-19T19:00:00+02:00" },
  ] as EventDate[],
};

export const setupDay = {
  title: "WhatsApp Lead System Setup Day",
  /** Current price in rand. Founding cohorts R1 950; standard early-bird R3 450 / R3 950. */
  priceZar: 1950,
  /** Shown struck-through next to the price while the founding price applies. Set null to hide. */
  regularPriceZar: 3450 as number | null,
  priceNote: "Introductory price for our first groups. In return, we'd ask you for an honest review afterwards.",
  hours: "09:00 – 16:00",
  maxSeats: 10,
  /** Suburb only until booked; the exact address goes in the confirmation. */
  venueArea: "Cape Town (Northern Suburbs)",
  careMonthlyZar: 449,
  dates: [
    // { start: "2027-02-06T09:00:00+02:00", seatsLeft: 8 },
  ] as EventDate[],
};

/** Upcoming dates only, soonest first. */
export function upcoming(dates: EventDate[], now = new Date()) {
  return dates.filter((d) => new Date(d.start) > now).sort((a, b) => a.start.localeCompare(b.start));
}

const dateFmt = new Intl.DateTimeFormat("en-ZA", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Africa/Johannesburg",
});
const timeFmt = new Intl.DateTimeFormat("en-ZA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Africa/Johannesburg" });

export function formatEventDate(iso: string) {
  const d = new Date(iso);
  return `${dateFmt.format(d)} · ${timeFmt.format(d)}`;
}

export function formatRand(amount: number) {
  return `R${amount.toLocaleString("en-ZA").replace(/,/g, " ")}`;
}
