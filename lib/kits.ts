/**
 * Business kits (/kits): page copy for each ready-made SOP pack.
 *
 * Prices, titles and whether a kit is on sale live in the `kits` table
 * (supabase/migrations/20261213000000_business_kits.sql). This file holds
 * the words on the page, keyed by the same slug.
 *
 * CPA s41: list ONLY what is in the file a buyer downloads. If a section is
 * added or removed from a pack, update `inside` here before switching the
 * kit on. No relative imports, so tests/kits.test.ts can import it directly.
 */

export type KitCopy = {
  slug: string;
  /** Short name used on cards and in the menu. */
  shortName: string;
  /** One line under the title. */
  tagline: string;
  /** Who the kit is for, in a sentence. */
  forWho: string;
  /** What is in the download, one line each. Must match the file. */
  inside: string[];
  /** File format(s) as uploaded to storage. Must match the file. */
  format: string;
  /** Not-legal-advice line shown on the page, from the pack itself. */
  disclaimer: string;
  /** Studio service to suggest for help setting the kit up. */
  setupNeed: "automation" | "website" | "not_sure";
};

const DOCS_ONLY = "Documents only: no spreadsheets, apps or software are included.";

export const KITS: KitCopy[] = [
  {
    slug: "start-here",
    shortName: "Start here",
    tagline: "Register your business and get it online, step by step.",
    forWho: "Anyone starting a small business in South Africa who wants the admin done properly from day one.",
    inside: [
      "Part A: registering a company with CIPC, step by step (10 steps)",
      "Steps for when you take on staff (4 steps)",
      "VAT and turnover tax: when they apply to you",
      "Common registration mistakes to avoid",
      "Part B: getting online in 10 steps",
      "POPIA basics for marketing to customers",
      "A starter budget for the first months",
    ],
    format: "PDF guide",
    disclaimer: "General guidance, not legal or tax advice. Check your own situation with an accountant.",
    setupNeed: "website",
  },
  {
    slug: "short-let-host",
    shortName: "Short-let Host",
    tagline: "Run Airbnb and holiday-let units the same way every time.",
    forWho: "Owners and co-hosts running one or more short-let units who want guests, cleaners and owners handled consistently.",
    inside: [
      "14 SOPs: from setting up the unit and listing to pricing, bookings, check-in, turnover cleans and reviews",
      "Damage claims, maintenance and safety, and power and water outages",
      "Owner reporting for co-hosts",
      "Guest data and POPIA",
      "Turnover checklist, message templates and AI prompts",
    ],
    format: "PDF and editable Word document",
    disclaimer: "Not legal advice. Check house rules, municipal by-laws and your body corporate's rules for your unit.",
    setupNeed: "automation",
  },
  {
    slug: "cleaning",
    shortName: "Cleaning business",
    tagline: "Quote, clean, check and invoice the same way on every job.",
    forWho: "Home and office cleaning businesses with a small team who want every clean to meet the same standard.",
    inside: [
      "15 SOPs: from enquiry, quote and first walk-through to booking, keys and alarm codes",
      "Standard, deep, move-in and move-out, and office cleans",
      "Quality checks, breakages, complaints and re-cleans",
      "Products and chemical safety",
      "Hiring and inducting cleaners",
      "Invoicing, reviews and repeat bookings",
      "Standard-clean checklist, message templates and AI prompts",
    ],
    format: "PDF and editable Word document",
    disclaimer: "Not legal advice. Check employment matters with a labour practitioner.",
    setupNeed: "automation",
  },
  {
    slug: "home-baker",
    shortName: "Home baker and caterer",
    tagline: "Bake, cater and sell food safely, with orders and deposits under control.",
    forWho: "Home bakers, cake makers, meal-prep and small caterers, and market stall traders.",
    inside: [
      "14 SOPs, starting with getting a Certificate of Acceptability for your kitchen",
      "Kitchen cleaning, personal hygiene, and buying and storing ingredients",
      "Recipe costing and pricing steps",
      "Taking orders and deposits, allergens and labelling",
      "Production day, packing and delivery, and catering an event",
      "Complaints and suspected food poisoning, markets and stalls",
      "Daily food-safety checklist, message templates and AI prompts",
    ],
    format: "PDF and editable Word document",
    disclaimer:
      "Not legal advice. Your local Environmental Health office has the final word on your premises and temperatures.",
    setupNeed: "automation",
  },
  {
    slug: "tutor",
    shortName: "Tutor and tutoring centre",
    tagline: "Run lessons, parents and payments like a proper tutoring business.",
    forWho: "Private tutors and small tutoring centres, for in-person and online lessons.",
    inside: [
      "13 SOPs, from setting up and the first assessment to the parent agreement and consent",
      "Scheduling, attendance, planning and running lessons",
      "Monthly progress reports to parents",
      "Child safety steps for every tutor",
      "Invoicing, cancellations and make-up lessons",
      "Exam season, working with other tutors, reviews and referrals",
      "Before-every-lesson checklist, message templates and AI prompts",
    ],
    format: "PDF and editable Word document",
    disclaimer:
      "Not legal advice. Check your parent agreement and child-safety steps with an attorney or a child-protection organisation.",
    setupNeed: "automation",
  },
];

export const KIT_DOCS_ONLY_NOTE = DOCS_ONLY;

export function getKitCopy(slug: string): KitCopy | undefined {
  return KITS.find((k) => k.slug === slug);
}
