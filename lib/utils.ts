import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a whole-rand amount for display: 0 → "Free", 699 → "R699", 2500 → "R2 500". */
export function formatZAR(amount: number, { freeLabel = "Free" }: { freeLabel?: string } = {}) {
  if (amount === 0) return freeLabel;
  // SA convention: space as thousands separator, "R" prefix with no space.
  const grouped = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `R${grouped}`;
}

export function percent(done: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}

export function minutesLabel(minutes: number | null | undefined) {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
