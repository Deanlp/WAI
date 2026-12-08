import { formatEventDate, formatRand, setupDay, upcoming, workshop } from "@/lib/events";
import { formatZAR } from "@/lib/utils";

/** One short fact per way to learn: cheapest paid course, next live date, next in-person date. */
export function formatMeta(courses: { is_free: boolean; price_zar: number }[] = []) {
  const paid = courses.filter((c) => !c.is_free).map((c) => c.price_zar);
  const from = paid.length ? Math.min(...paid) : null;
  const nextLive = upcoming(workshop.dates)[0];
  const nextDay = upcoming(setupDay.dates).find((d) => d.seatsLeft !== 0);
  const shortDate = (iso: string) => formatEventDate(iso).split(" · ")[0];
  return {
    "own-pace": from ? `From ${formatZAR(from)}, pay once` : "Pay once, keep for life",
    "live-online": nextLive ? `Next: ${shortDate(nextLive.start)}` : `Free · ${workshop.durationMinutes} min · dates soon`,
    "in-person": nextDay ? `${formatRand(setupDay.priceZar)} · next: ${shortDate(nextDay.start)}` : `${formatRand(setupDay.priceZar)} · ${setupDay.venueArea.split(" (")[0]}`,
  } as const;
}
