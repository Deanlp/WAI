/**
 * Studio offer settings: "from" prices and the enquiry form options.
 *
 * ⚠️ Prices are an open decision (Dean). Leave a value null and the page shows
 * "Quoted after a short call". Fill in a number (rand, incl. VAT if
 * registered) and it shows "From R…". Only show a "from" price you will honour
 * for the simplest version of the job (CPA s23 and s41: no misleading prices).
 */
// No relative imports here: tests/studio.test.ts imports this file directly.
// Same output as formatRand in lib/events.ts.
const rand = (amount: number) => `R${amount.toLocaleString("en-ZA").replace(/,/g, " ")}`;

export const studioPricing = {
  /** [placeholder] Website build, from. e.g. 4500 */
  websiteFromZar: null as number | null,
  /** [placeholder] Automation build, from. e.g. 2500 */
  automationFromZar: null as number | null,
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
