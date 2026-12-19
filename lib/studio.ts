/**
 * Studio offer settings: "from" prices and the enquiry form options.
 *
 * "From" prices set by Dean on 19 Dec 2026. withAI is not VAT registered, so
 * these are the full price. If it registers for VAT, the shown price must
 * include VAT (CPA s23). Set a value to null and the page shows "Quoted after
 * a short call". Each "from" price must be honoured for the simplest version
 * of the job, as described on its page (CPA s23 and s41: no misleading prices):
 * website = one-page site on the client's own .co.za with an enquiry form;
 * automation = one automation, e.g. enquiry to spreadsheet with a WhatsApp alert.
 */
// No relative imports here: tests/studio.test.ts imports this file directly.
// Same output as formatRand in lib/events.ts.
const rand = (amount: number) => `R${amount.toLocaleString("en-ZA").replace(/,/g, " ")}`;

export const studioPricing = {
  /** Website build, from: a one-page site with an enquiry form. Website care (R449/month) is extra. */
  websiteFromZar: 4500 as number | null,
  /** Automation build, from: one automation, set up and handed over. */
  automationFromZar: 2500 as number | null,
};

export function fromPriceLabel(amount: number | null | undefined) {
  return typeof amount === "number" && amount > 0 ? `From ${rand(amount)}` : "Quoted after a short call";
}

export const STUDIO_NEEDS = [
  { value: "website", label: "A website" },
  { value: "automation", label: "Automation" },
  { value: "software", label: "Software" },
  { value: "marketing", label: "Marketing" },
  { value: "not_sure", label: "Not sure yet" },
] as const;
export type StudioNeed = (typeof STUDIO_NEEDS)[number]["value"];

export const HEARD_FROM = [
  { value: "free_course", label: "A free course" },
  { value: "paid_course", label: "A paid course" },
  { value: "workshop", label: "The live workshop" },
  { value: "setup_day", label: "A Setup Day" },
  { value: "google", label: "Google" },
  { value: "referral", label: "Someone told me" },
  { value: "other", label: "Other" },
] as const;
export type HeardFrom = (typeof HEARD_FROM)[number]["value"];

export type NavItem = { href: string; label: string; /** Small tag shown next to the link, e.g. "Coming soon". */ badge?: string };

export const STUDIO_NAV: NavItem[] = [
  { href: "/studio/websites", label: "Websites" },
  { href: "/studio/automation", label: "Automation" },
  { href: "/studio/ai-receptionist", label: "AI receptionist", badge: "Coming soon" },
  { href: "/studio/work", label: "Work" },
  { href: "/studio/how-we-work", label: "How we work" },
];

export const BOOK_A_CALL = "/studio/book-a-call";

/** Book a call link with a need ticked in advance, e.g. bookACallHref("website"). */
export function bookACallHref(need?: StudioNeed) {
  return need ? `${BOOK_A_CALL}?need=${need}` : BOOK_A_CALL;
}
