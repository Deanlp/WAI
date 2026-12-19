/**
 * "Pinelands Local": the suburb directory and micro site test section (/local).
 *
 * ⚠️ TEST AND REVIEW ONLY. "Pinelands Local" is a WORKING NAME. Plan prices are
 * draft estimates, not researched or signed off. Every fictional business is
 * marked as a sample. The real business here (Happy Appliances) uses only facts
 * from its own website. Exquisite Styling's page is held back on the branch
 * feature/micro-sites-exquisite until the salon gives written permission; a
 * client's page must never be merged to main without it.
 *
 * Moving to its own domain later: every link in the section is built with
 * localPath(), so the only change is LOCAL.basePath (to "") plus a host rule in
 * middleware.ts that maps the new domain to these routes.
 *
 * No path-alias imports in this file: the unit tests import it directly.
 */

export const LOCAL = {
  name: "Pinelands Local",
  areaLine: "Pinelands and Thornton",
  basePath: "/local",
  /** Date the real businesses' details were copied from their own websites. */
  copiedOn: "12 Dec 2026",
  /** Brand ink. White text on it is 15.9:1. Must match [data-side="local"] in app/globals.css. */
  accent: "#14213D",
} as const;

/** Builds a link inside the section, so the base path can change in one place. */
export function localPath(path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `${LOCAL.basePath}/${clean}` : LOCAL.basePath || "/";
}

// ---------------------------------------------------------------------------
// Colours (design guide). Category skins are a dark and light pair each.
// ---------------------------------------------------------------------------

export const COLOURS = {
  brandInk: "#14213D",
  protea: "#B23A48",
  sun: "#F2C14E",
  page: "#FBFAF7",
  mist: "#EEF1F4",
  white: "#FFFFFF",
  ink: "#1C1F23",
  muted: "#555B63",
  fieldBorder: "#767C84",
  success: "#1A7F4B",
  error: "#B3261E",
  star: "#A35F00",
  focus: "#1F6FEB",
} as const;

export type SkinKey = "trade" | "beauty" | "learning" | "pets" | "food";
export type SkinIcon = "wrench" | "scissors" | "book" | "paw" | "utensils";

export const SKINS: Record<SkinKey, { label: string; dark: string; light: string; icon: SkinIcon }> = {
  trade: { label: "Trades", dark: "#0B4F6C", light: "#14769B", icon: "wrench" },
  beauty: { label: "Beauty", dark: "#6B2747", light: "#A64D72", icon: "scissors" },
  learning: { label: "Learning", dark: "#2F5D2A", light: "#437A35", icon: "book" },
  pets: { label: "Pets", dark: "#6E3B14", light: "#9A5420", icon: "paw" },
  food: { label: "Food", dark: "#8C2318", light: "#B5382A", icon: "utensils" },
};

// ---------------------------------------------------------------------------
// Places and categories
// ---------------------------------------------------------------------------

export const SUBURBS = [
  { value: "pinelands", label: "Pinelands" },
  { value: "thornton", label: "Thornton" },
] as const;
export type SuburbKey = (typeof SUBURBS)[number]["value"];

export const CATEGORIES = [
  { slug: "plumbing", name: "Plumbers", skin: "trade", blurb: "Leaks, geysers and blocked drains." },
  { slug: "appliance-repair", name: "Appliance repairs", skin: "trade", blurb: "Ovens, washing machines, fridges and more." },
  { slug: "hair-beauty", name: "Hair and beauty", skin: "beauty", blurb: "Cuts, colour and treatments." },
  { slug: "tutoring", name: "Tutors", skin: "learning", blurb: "Extra lessons at home or online." },
  { slug: "pets", name: "Pet care", skin: "pets", blurb: "Walking, sitting and grooming." },
  { slug: "home-food", name: "Home bakers and food", skin: "food", blurb: "Cakes, meals and treats made to order." },
] as const satisfies readonly { slug: string; name: string; skin: SkinKey; blurb: string }[];
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

// ---------------------------------------------------------------------------
// Plans (DRAFT ESTIMATES to test with owners, not final prices)
// ---------------------------------------------------------------------------

export type PlanKey = "listing" | "starter" | "pro" | "plus";

export const PLANS: {
  key: PlanKey;
  name: string;
  monthly: string;
  setup: string;
  summary: string;
  features: string[];
}[] = [
  {
    key: "listing",
    name: "Directory listing",
    monthly: "R0",
    setup: "No setup fee",
    summary: "A short profile in the directory.",
    features: ["Name, category and area", "WhatsApp and Call buttons", "Opening hours"],
  },
  {
    key: "starter",
    name: "Starter",
    monthly: "R149 a month",
    setup: "R490 setup, waived for founding members",
    summary: "Your own one-page site, built for you.",
    features: ["One-page site with your services and prices", "Up to 6 photos", "Google review buttons", "15 minutes of changes a month"],
  },
  {
    key: "pro",
    name: "Pro",
    monthly: "R299 a month",
    setup: "R990 setup, waived for founding members",
    summary: "Everything in Starter, plus enquiries and your own domain.",
    features: ["Enquiry form sent to your WhatsApp or email", "Your own web address", "Up to 15 photos", "30 minutes of changes a month"],
  },
  {
    key: "plus",
    name: "Plus",
    monthly: "R549 a month",
    setup: "R1,490 setup",
    summary: "Everything in Pro, plus more pages and review help.",
    features: ["Help replying to Google reviews", "3 extra service pages", "Up to 30 photos", "60 minutes of changes a month"],
  },
];

export const PLAN_TERMS =
  "Month to month. Cancel with 20 business days' notice. The first 20 businesses get their setup fee waived and their monthly price locked for 12 months.";

export const PRICING_FAQ = [
  {
    q: "Is there a contract?",
    a: "No. Plans run month to month and you can cancel with 20 business days' notice.",
  },
  {
    q: "Do I need my own website or domain?",
    a: "No. Starter sites live on the directory's address. On Pro and Plus you can use your own web address if you have one.",
  },
  {
    q: "Who writes the words and takes the photos?",
    a: "You send us your details and photos, we write the page and you approve it before it goes live.",
  },
  {
    q: "Will this get me more customers?",
    a: "We can't promise a number of enquiries or a Google ranking. We make it easy for people who find you to contact you, and we show you how many did.",
  },
];

// ---------------------------------------------------------------------------
// Businesses
// ---------------------------------------------------------------------------

/**
 * sample: a fictional business made up to show the template.
 * own: Dean's own business (Happy Appliances).
 * client: a real client's business, shown with details from its own website.
 */
export type BusinessKind = "sample" | "own" | "client";

export type Business = {
  slug: string;
  name: string;
  kind: BusinessKind;
  plan: PlanKey;
  category: CategorySlug;
  /** Pinelands/Thornton suburbs it serves, for the directory filter. Empty when it serves wider Cape Town. */
  suburbs: SuburbKey[];
  /** Area served, in words, shown on the page. */
  areaText: string;
  /** One-line summary for listing cards. */
  summary: string;
  /** The hero promise. Real businesses: only wording from their own site. */
  heroLine: string;
  heroSub: string;
  trust: string[];
  services: { name: string; detail?: string; price?: string }[];
  servicesNote?: string;
  about: string[];
  photoCaptions: string[];
  rating?: { value: number; count: number; label: string };
  reviews: { name: string; area?: string; rating: number; text: string; source: string }[];
  /** Mon to Sun, in that order. */
  hours: [string, string, string, string, string, string, string];
  hoursNote?: string;
  mapQuery?: string;
  faq: { q: string; a: string }[];
  /** Shown as text only. Buttons in the preview never dial or message anyone. */
  phoneDisplay: string;
  footer: { legalName: string; registration: string; address: string; email?: string; extra?: string };
  /** Where the details came from, shown on the page for real businesses. */
  sourceNote?: string;
};

const SAMPLE_PHONE = "021 000 0000";
const SAMPLE_FOOTER = {
  registration: "Sample only, no registration number",
  address: "Home-based, sample address",
};

export const BUSINESSES: Business[] = [
  {
    slug: "bluegum-plumbing",
    name: "Bluegum Plumbing",
    kind: "sample",
    plan: "pro",
    category: "plumbing",
    suburbs: ["pinelands", "thornton"],
    areaText: "Pinelands, Thornton, Maitland Garden Village and Mowbray",
    summary: "Leaks, geysers and blocked drains, same day where possible.",
    heroLine: "Leaks, geysers and blocked drains sorted the same day in Pinelands and Thornton.",
    heroSub: "A small, local plumbing team. Send a photo on WhatsApp and get a price before we come out.",
    trust: ["Sample: 4.9 from 38 Google reviews", "Sample: registered plumber", "Mon to Sat"],
    services: [
      { name: "Leak detection", detail: "Find and fix hidden leaks in walls and floors.", price: "from R650 call-out" },
      { name: "Geyser replacement", detail: "Burst or old geysers replaced.", price: "quoted on site" },
      { name: "Blocked drains", detail: "Kitchens, bathrooms and outside drains.", price: "from R750" },
      { name: "Bathroom renovations", detail: "New fittings, showers and toilets.", price: "quoted on site" },
    ],
    about: [
      "Sample text. Bluegum Plumbing is a made-up business used to show what a micro site looks like.",
      "A real owner's page would say who runs it, how long they've been working and any registration numbers.",
    ],
    photoCaptions: ["A replaced geyser in a roof space", "A new bathroom basin and mixer", "Our van outside a job"],
    rating: { value: 4.9, count: 38, label: "Sample figures, not real reviews" },
    reviews: [
      { name: "Thandi", area: "Pinelands", rating: 5, text: "Came out the same afternoon and fixed the leak under the sink. Clear price before starting.", source: "Sample review" },
      { name: "Mark", area: "Thornton", rating: 5, text: "Replaced our geyser quickly and left the roof space clean.", source: "Sample review" },
    ],
    hours: ["07:30 to 17:00", "07:30 to 17:00", "07:30 to 17:00", "07:30 to 17:00", "07:30 to 17:00", "08:00 to 12:00", "Closed"],
    hoursNote: "Emergencies any time.",
    mapQuery: "Pinelands, Cape Town",
    faq: [
      { q: "Do you charge a call-out fee?", a: "Sample answer. Yes, R650, which covers finding the problem. We quote before any work starts." },
      { q: "Which areas do you cover?", a: "Sample answer. Pinelands, Thornton, Maitland Garden Village and Mowbray." },
      { q: "Do you work after hours?", a: "Sample answer. Yes, for emergencies like burst pipes and geysers." },
      { q: "How long is the work covered?", a: "Sample answer. A real owner would say how long their workmanship is covered, in their own words." },
    ],
    phoneDisplay: SAMPLE_PHONE,
    footer: { legalName: "Bluegum Plumbing (sample business)", ...SAMPLE_FOOTER },
  },
  {
    slug: "thatch-and-comb",
    name: "Thatch & Comb Hair Studio",
    kind: "sample",
    plan: "starter",
    category: "hair-beauty",
    suburbs: ["thornton"],
    areaText: "Thornton and nearby suburbs",
    summary: "Cuts, colour and treatments for the whole family.",
    heroLine: "Cuts and colour that last, in Thornton.",
    heroSub: "A friendly neighbourhood salon. Book on WhatsApp and we'll confirm your time.",
    trust: ["Sample: 4.9 from 64 Google reviews", "Tue to Sat", "Kids welcome"],
    services: [
      { name: "Wash, cut and blow-dry", price: "from R380" },
      { name: "Colour", detail: "Roots, full colour and highlights.", price: "from R650" },
      { name: "Kids' cuts", detail: "Under 12.", price: "from R180" },
      { name: "Treatments", detail: "Repair and smoothing.", price: "from R450" },
    ],
    about: [
      "Sample text. Thatch & Comb is a made-up salon used to show the beauty look.",
      "A real owner's page would say who does the hair, their training and the products they use.",
    ],
    photoCaptions: ["A finished balayage", "The salon chairs", "A kids' cut"],
    rating: { value: 4.9, count: 64, label: "Sample figures, not real reviews" },
    reviews: [
      { name: "Aisha", area: "Thornton", rating: 5, text: "Lovely colour and they listened to what I wanted.", source: "Sample review" },
      { name: "Nicole", area: "Pinelands", rating: 5, text: "Easy to book on WhatsApp and my daughter loved her cut.", source: "Sample review" },
    ],
    hours: ["Closed", "09:00 to 18:00", "09:00 to 18:00", "09:00 to 18:00", "09:00 to 18:00", "08:00 to 14:00", "Closed"],
    mapQuery: "Thornton, Cape Town",
    faq: [
      { q: "Do I need to book ahead?", a: "Sample answer. Yes, ideally a few days ahead, especially for colour." },
      { q: "Do you take walk-ins?", a: "Sample answer. If there's a gap. Send a WhatsApp first to check." },
      { q: "What if I need to cancel?", a: "Sample answer. Please let us know a day before so someone else can have the slot." },
    ],
    phoneDisplay: SAMPLE_PHONE,
    footer: { legalName: "Thatch & Comb Hair Studio (sample business)", ...SAMPLE_FOOTER },
  },
  {
    slug: "square-root-tutoring",
    name: "Square Root Maths Tutoring",
    kind: "sample",
    plan: "pro",
    category: "tutoring",
    suburbs: ["pinelands", "thornton"],
    areaText: "Pinelands and Thornton, or online anywhere",
    summary: "Maths help for primary and high school, at home or online.",
    heroLine: "Maths help for Grades 4 to 12, at home or online.",
    heroSub: "One-on-one lessons that follow the school syllabus. First chat is free.",
    trust: ["Sample: 4.9 from 21 Google reviews", "CAPS and IEB", "Online too"],
    services: [
      { name: "Primary school maths", detail: "Grades 4 to 7.", price: "R250 an hour" },
      { name: "High school maths", detail: "Grades 8 to 12, CAPS and IEB.", price: "R320 an hour" },
      { name: "Exam blocks", detail: "4 lessons before exams.", price: "R1,150" },
      { name: "Online lessons", detail: "Same lessons on a video call.", price: "same price" },
    ],
    about: [
      "Sample text. Square Root is a made-up tutor used to show the learning look.",
      "A real tutor's page would give their qualifications and how long they've been teaching.",
    ],
    photoCaptions: ["Worked examples on a whiteboard", "A lesson at the kitchen table", "Notes for an exam block"],
    rating: { value: 4.9, count: 21, label: "Sample figures, not real reviews" },
    reviews: [
      { name: "Priya", area: "Pinelands", rating: 5, text: "My son's marks went up a level and he stopped dreading maths.", source: "Sample review" },
    ],
    hours: ["14:00 to 19:00", "14:00 to 19:00", "14:00 to 19:00", "14:00 to 19:00", "Closed", "09:00 to 12:00", "Closed"],
    mapQuery: "Pinelands, Cape Town",
    faq: [
      { q: "Which grades and syllabuses?", a: "Sample answer. Grades 4 to 12, CAPS and IEB." },
      { q: "How long is a lesson?", a: "Sample answer. An hour, or 90 minutes before exams." },
      { q: "Online or in person?", a: "Sample answer. Either. Online lessons cost the same." },
      { q: "How do I pay?", a: "Sample answer. By EFT at the start of each month." },
    ],
    phoneDisplay: SAMPLE_PHONE,
    footer: { legalName: "Square Root Maths Tutoring (sample business)", ...SAMPLE_FOOTER },
  },
  {
    slug: "crumb-and-co",
    name: "Crumb & Co Home Bakery",
    kind: "sample",
    plan: "starter",
    category: "home-food",
    suburbs: ["pinelands"],
    areaText: "Collect in Pinelands",
    summary: "Birthday cakes and bakes made to order.",
    heroLine: "Birthday cakes made to order, collect in Pinelands.",
    heroSub: "Order a week ahead on WhatsApp. Tell us the date, size and theme.",
    trust: ["Sample business", "Order 7 days ahead", "Collect only"],
    services: [
      { name: "Birthday cakes", detail: "Serves 12 to 20.", price: "from R450" },
      { name: "Cupcakes", detail: "Box of 12.", price: "from R220" },
      { name: "Rusks and biscuits", detail: "Weekly batches.", price: "from R95" },
    ],
    about: ["Sample text. Crumb & Co is a made-up home bakery used to show the food look."],
    photoCaptions: ["A two-tier birthday cake", "A box of cupcakes", "Buttermilk rusks"],
    reviews: [],
    hours: ["Closed", "Closed", "09:00 to 16:00", "09:00 to 16:00", "09:00 to 16:00", "08:00 to 12:00", "Closed"],
    hoursNote: "Collection times by arrangement.",
    faq: [
      { q: "How far ahead must I order?", a: "Sample answer. At least 7 days for cakes, 3 days for everything else." },
      { q: "Do you cater for allergies?", a: "Sample answer. We bake in a home kitchen that uses nuts, wheat, eggs and dairy, so we can't promise anything is free of them." },
      { q: "Do you deliver?", a: "Sample answer. No, collection in Pinelands only." },
    ],
    phoneDisplay: SAMPLE_PHONE,
    footer: { legalName: "Crumb & Co Home Bakery (sample business)", ...SAMPLE_FOOTER },
  },
  {
    slug: "two-paws-dog-walking",
    name: "Two Paws Dog Walking",
    kind: "sample",
    plan: "listing",
    category: "pets",
    suburbs: ["pinelands", "thornton"],
    areaText: "Pinelands and Thornton",
    summary: "Weekday dog walks in small groups.",
    heroLine: "Weekday walks for dogs in Pinelands and Thornton.",
    heroSub: "Free directory listing: a short profile with contact buttons and hours.",
    trust: ["Sample business", "Free listing"],
    services: [],
    about: ["Sample text. Two Paws is a made-up business used to show a free directory listing."],
    photoCaptions: [],
    reviews: [],
    hours: ["07:00 to 16:00", "07:00 to 16:00", "07:00 to 16:00", "07:00 to 16:00", "07:00 to 16:00", "Closed", "Closed"],
    faq: [],
    phoneDisplay: SAMPLE_PHONE,
    footer: { legalName: "Two Paws Dog Walking (sample business)", ...SAMPLE_FOOTER },
  },
  {
    slug: "happy-appliances",
    name: "Happy Appliances",
    kind: "own",
    plan: "pro",
    category: "appliance-repair",
    suburbs: [],
    areaText: "Greater Cape Town. Send your suburb when you book and we'll confirm we can get to you.",
    summary: "Appliance repairs and cleaning across Cape Town. Authorised by Smeg South Africa.",
    heroLine: "Appliance repairs across Cape Town, authorised by Smeg South Africa.",
    heroSub: "Ovens, washing machines, tumble dryers, dishwashers and fridges. Out of warranty, we repair all major brands.",
    trust: ["4.5 from 166 Google reviews", "Authorised by Smeg South Africa", "Mon to Fri, 8am to 5pm"],
    services: [
      { name: "Oven, stove and hob repairs", price: "R700 call-out fee" },
      { name: "Washing machine and tumble dryer repairs", price: "R700 call-out fee" },
      { name: "Dishwasher repairs", price: "R700 call-out fee" },
      { name: "Fridge and freezer repairs", price: "R700 call-out fee" },
      { name: "Oven deep clean", detail: "1.5 to 2 hours.", price: "from R1,690" },
      { name: "Dishwasher service", detail: "Filter, sump, spray arms and descaling.", price: "from R850" },
      { name: "Washing machine service", detail: "Door seal, drum, pump filter and checks.", price: "from R850" },
      { name: "Tumble dryer service", detail: "Lint trap, housing, condenser and vent.", price: "from R990" },
    ],
    servicesNote:
      "The call-out fee covers coming to you and finding the fault, and is charged separately from the repair. Cleaning and service visits have no call-out fee. Parts are extra and quoted before fitting.",
    about: [
      "Happy Appliances is Happy Home Appliance Repairs (Pty) Ltd, founded in 2023 and authorised by Smeg South Africa since 2024.",
      "Out of warranty, we repair all other major brands, including Bosch, Defy, LG, Samsung, Siemens, Whirlpool, Hisense, AEG and Electrolux. For Smeg, we log warranty claims for you and manage the repair.",
    ],
    photoCaptions: ["A technician repairing an oven", "A serviced washing machine", "A cleaned dishwasher filter"],
    rating: { value: 4.5, count: 166, label: "Google reviews, as shown on the Google profile on 4 Dec 2026" },
    reviews: [
      {
        name: "Carol",
        rating: 5,
        text: "I was kept upto date about the whole process of getting my stove top burner fixed. The technicians were helpful and pleasant. I had no problems with anyone I dealt with at Happy Appliances.  I would thoroughly recommend them.",
        source: "Google review",
      },
      {
        name: "Jared",
        rating: 5,
        text: "Another great experience from Happy Appliances. Definitely my go to for my SMEG oven repairs. Thanks for the great service.",
        source: "Google review",
      },
    ],
    hours: ["08:00 to 17:00", "08:00 to 17:00", "08:00 to 17:00", "08:00 to 17:00", "08:00 to 17:00", "Closed", "Closed"],
    mapQuery: "Cape Town",
    faq: [
      {
        q: "How much does a call-out cost?",
        a: "R700. It covers a technician coming to you and finding the fault, and is charged separately from the repair. Cleaning and service visits have no call-out fee.",
      },
      { q: "Which areas do you serve?", a: "We serve greater Cape Town. Send us your suburb when you book and we'll confirm we can get to you." },
      {
        q: "How do I book a repair?",
        a: "Call us or send us a WhatsApp message. Tell us which appliance is giving trouble, the brand, and your suburb, and we'll confirm a time with you.",
      },
      {
        q: "Do you repair other brands?",
        a: "Yes, once the appliance is out of its manufacturer's warranty. Smeg is the exception: as a company authorised by Smeg South Africa, we log Smeg warranty claims for you and manage the repair.",
      },
    ],
    phoneDisplay: "021 690 8192",
    footer: {
      legalName: "Happy Home Appliance Repairs (Pty) Ltd, trading as Happy Appliances",
      registration: "Registration number to be added",
      address: "Cape Town, Western Cape",
      email: "info@happyappliances.co.za",
    },
    sourceNote: `Details from Happy Appliances' own website data, ${LOCAL.copiedOn}.`,
  },
];

export function getBusiness(slug: string) {
  return BUSINESSES.find((b) => b.slug === slug);
}

const PLAN_RANK: Record<PlanKey, number> = { plus: 0, pro: 1, starter: 2, listing: 3 };

/** Paid plans first (they have full sites), then free listings; A to Z within each. */
export function listBusinesses(opts: { category?: string; suburb?: string } = {}) {
  return BUSINESSES.filter((b) => !opts.category || b.category === opts.category)
    .filter((b) => !opts.suburb || b.suburbs.length === 0 || b.suburbs.includes(opts.suburb as SuburbKey))
    .sort((a, b) => PLAN_RANK[a.plan] - PLAN_RANK[b.plan] || a.name.localeCompare(b.name));
}

export function skinFor(b: Business) {
  const cat = getCategory(b.category);
  return SKINS[(cat?.skin ?? "trade") as SkinKey];
}

/** Which sections a business's page shows, by plan. */
export function sectionsFor(b: Business) {
  const full = b.plan !== "listing";
  return {
    services: full && b.services.length > 0,
    about: true,
    gallery: full && b.photoCaptions.length > 0,
    reviews: full,
    enquiry: b.plan === "pro" || b.plan === "plus",
    faq: b.faq.length > 0,
  };
}

export const BADGE: Record<BusinessKind, string> = {
  sample: "Sample, fictional business",
  own: "Real business: Happy Appliances",
  client: "Real business: preview needs the owner's permission",
};

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/** Index into DAYS (Monday = 0) for a date, in South African time. */
export function todayIndex(date = new Date()): number {
  const name = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Africa/Johannesburg" }).format(date);
  return Math.max(0, DAYS.indexOf(name as (typeof DAYS)[number]));
}

// ---------------------------------------------------------------------------
// Looks under review (13 Dec 2026). Each business page can be shown in any of
// these, picked with the switcher bar; "matched" gives each business the look
// meant for its kind. The choice is kept in a cookie, or set with ?look=.
// ---------------------------------------------------------------------------

export const LOOKS = [
  { key: "trust", letter: "A", label: "Trust first", forWhat: "trades" },
  { key: "menu", letter: "B", label: "Menu and book", forWhat: "salons and tutors" },
  { key: "story", letter: "C", label: "Neighbour story", forWhat: "home food and pets" },
  { key: "card", letter: "D", label: "Free listing card", forWhat: "free listings" },
  { key: "original", letter: "", label: "Original", forWhat: "the first version" },
] as const;
export type LookKey = (typeof LOOKS)[number]["key"];
export type LookChoice = LookKey | "matched";
/** Remembers the review pick across business pages. Not httpOnly: the page
 * writes it in the browser, so switching never depends on a redirect. (The
 * first version used an httpOnly "pl_look" cookie, which is now ignored.) */
export const LOOK_COOKIE = "pl_review_look";
export const LOOK_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

/** A review bar link: the business page itself with ?look=, so one tap is one page load. */
export function lookHref(slug: string, choice: LookChoice): string {
  return `${localPath(`b/${slug}`)}?look=${choice}`;
}

export function parseLookChoice(value?: string | null): LookChoice {
  return LOOKS.some((l) => l.key === value) ? (value as LookKey) : "matched";
}

/** The look meant for a business's kind: free listings get the card. */
export function matchedLook(b: Business): Exclude<LookKey, "original"> {
  if (b.plan === "listing") return "card";
  const skin = getCategory(b.category)?.skin;
  if (skin === "trade") return "trust";
  if (skin === "beauty" || skin === "learning") return "menu";
  return "story";
}

export function resolveLook(b: Business, choice: LookChoice): LookKey {
  return choice === "matched" ? matchedLook(b) : choice;
}

/** Only a path inside the section may be sent back to (no other sites). */
export function safeBackPath(value?: string | null): string {
  const base = LOCAL.basePath || "/";
  if (!value || !value.startsWith("/") || /\\|\/\/|:|%2f|%5c/i.test(value)) return localPath();
  if (value !== base && !value.startsWith(`${base}/`)) return localPath();
  return value;
}

/** Today's hours line, in South African time. */
export function hoursToday(b: Business, date = new Date()): string {
  return b.hours[todayIndex(date)] ?? "Closed";
}

/** The next open days after today, for a slot picker: weekday, day of month and hours. */
export function nextOpenDays(b: Business, count: number, date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Africa/Johannesburg" });
  const out: { key: string; weekday: string; day: string; month: string; hours: string }[] = [];
  for (let i = 1; i <= 14 && out.length < count; i++) {
    const d = new Date(date.getTime() + i * 86_400_000);
    const hours = b.hours[todayIndex(d)];
    if (!hours || hours === "Closed") continue;
    const parts = Object.fromEntries(fmt.formatToParts(d).map((p) => [p.type, p.value]));
    out.push({ key: `${parts.day}-${parts.month}`, weekday: parts.weekday, day: parts.day, month: parts.month, hours });
  }
  return out;
}

/** Other businesses to show under a free card: same category first, then the rest. */
export function nearbyBusinesses(b: Business, count = 2) {
  const others = listBusinesses().filter((o) => o.slug !== b.slug);
  const same = others.filter((o) => o.category === b.category);
  return [...same, ...others.filter((o) => o.category !== b.category)].slice(0, count);
}

/** Words the design guide bans from business copy (overclaiming, CPA s41). */
export const BANNED_WORDS = ["best", "number one", "cheapest", "guaranteed", "verified"];

// ---------------------------------------------------------------------------
// Founding-member interest form (/local/join). Values must match the CHECKs in
// supabase/migrations/20261214000000_local_interest.sql (tests check this).
// ---------------------------------------------------------------------------

export const INTEREST_CATEGORIES = [
  { value: "trade", label: "Trades and repairs" },
  { value: "beauty", label: "Hair and beauty" },
  { value: "learning", label: "Tutoring and lessons" },
  { value: "pets", label: "Pet care" },
  { value: "food", label: "Food and baking" },
  { value: "other", label: "Something else" },
] as const;

export const INTEREST_SUBURBS = [
  { value: "pinelands", label: "Pinelands" },
  { value: "thornton", label: "Thornton" },
  { value: "other", label: "Somewhere else" },
] as const;

export const INTEREST_PLANS = [
  { value: "not_sure", label: "Not sure yet" },
  { value: "listing", label: "Free directory listing" },
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "plus", label: "Plus" },
] as const;
