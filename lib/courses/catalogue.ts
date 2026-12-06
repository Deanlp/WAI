/**
 * How the course catalogue is positioned on the site.
 *
 * Courses live in the database; this file decides how they are grouped and
 * explained to visitors. Each path is named after the problem the visitor
 * has (not the tool we teach), in the order a service business meets them:
 * get found → catch the enquiry → win the job and get paid → save time.
 *
 * A course not listed here still shows on /courses under "More courses",
 * so adding a course to the database never hides it.
 */

export type PathId = "enquiries" | "found" | "win-and-get-paid" | "time" | "your-trade" | "everyday";

export type CoursePath = {
  id: PathId;
  /** The problem, in the customer's words. */
  problem: string;
  /** What the path gives them. */
  title: string;
  blurb: string;
  /** Business paths sit together; "everyday" is for the person, not the business. */
  audience: "business" | "personal";
};

export const coursePaths: CoursePath[] = [
  {
    id: "enquiries",
    problem: "“Messages get missed when I'm on a job.”",
    title: "Never miss an enquiry",
    blurb: "Catch every WhatsApp, Facebook and form enquiry, reply in seconds and get told the moment someone asks.",
    audience: "business",
  },
  {
    id: "found",
    problem: "“People nearby can't find me.”",
    title: "Get found locally",
    blurb: "Show up on Google Maps and collect the real reviews that make strangers trust you.",
    audience: "business",
  },
  {
    id: "win-and-get-paid",
    problem: "“Quotes go quiet and invoices go unpaid.”",
    title: "Win the job and get paid",
    blurb: "Send clear quotes the same day, then follow up and chase payment without the awkwardness.",
    audience: "business",
  },
  {
    id: "time",
    problem: "“I spend my evenings on admin.”",
    title: "Get your evenings back",
    blurb: "Let simple automations do the copying, confirming and reminding for you.",
    audience: "business",
  },
  {
    id: "your-trade",
    problem: "“I want it set up for my kind of business.”",
    title: "Made for your trade",
    blurb: "Everything above, already adapted to how your trade works, with your examples and your messages.",
    audience: "business",
  },
  {
    id: "everyday",
    problem: "“I want AI to help me personally.”",
    title: "Everyday AI and extra income",
    blurb: "For you rather than your business: better messages, a stronger CV, a side income and AI on a tight data budget.",
    audience: "personal",
  },
];

type CoursePlacement = {
  path: PathId;
  /** One line: who should take this course. Shown on cards and the course page. */
  bestFor: string;
};

export const coursePlacement: Record<string, CoursePlacement> = {
  "get-1-lead-this-week": { path: "enquiries", bestFor: "Start here. Any business that gets customers on WhatsApp and has never set up a lead form." },
  "get-more-leads-with-ai": { path: "enquiries", bestFor: "You've done the free course and want the full system, with follow-ups." },
  "ai-for-whatsapp-business": { path: "enquiries", bestFor: "Most of your customers message you on WhatsApp and replies slip through." },

  "ai-for-google-business-profile": { path: "found", bestFor: "Local customers search “near me” and you're not showing up, or your profile is half done." },
  "ai-reviews-and-reputation": { path: "found", bestFor: "Happy customers never leave reviews, or a bad review is keeping you up at night." },

  "ai-for-quotes-and-proposals": { path: "win-and-get-paid", bestFor: "Quoting takes you hours, or you lose jobs to whoever quotes first." },
  "ai-for-follow-ups-that-get-paid": { path: "win-and-get-paid", bestFor: "Quotes go unanswered and you hate chasing money you're owed." },

  "automate-and-save-hours": { path: "time", bestFor: "You already get enquiries and want the copy-paste admin done for you." },

  "ai-for-plumbers-and-electricians": { path: "your-trade", bestFor: "Plumbers, electricians and other trades juggling emergencies, quotes and CoCs." },
  "ai-for-salons-and-beauticians": { path: "your-trade", bestFor: "Hair, nail and beauty businesses losing money to no-shows and quiet days." },
  "ai-for-tutors-and-education": { path: "your-trade", bestFor: "Tutors and small education businesses buried in parent admin." },
  "ai-for-spaza-shops-and-micro-businesses": { path: "your-trade", bestFor: "Spaza shops, home bakers and one-person businesses selling from a phone." },

  "ai-for-whatsapp-messages": { path: "everyday", bestFor: "Anyone who wants the right words for tricky WhatsApps, fast. Not a business course." },
  "ai-on-a-data-budget": { path: "everyday", bestFor: "You're new to AI or careful with data. A free first step." },
  "ai-for-your-cv-and-job-hunt": { path: "everyday", bestFor: "You're job hunting and want a CV that gets interviews." },
  "create-and-sell-digital-products-with-ai": { path: "everyday", bestFor: "You know something useful and want to sell it as a guide, checklist or template." },
};

export const FREE_START_SLUG = "get-1-lead-this-week";

export function placementFor(slug: string) {
  return coursePlacement[slug];
}

export function pathFor(slug: string) {
  const placement = coursePlacement[slug];
  return placement ? coursePaths.find((p) => p.id === placement.path) : undefined;
}

/** Group courses by path, keeping database order inside each path. Unplaced courses go in `other`. */
export function groupCoursesByPath<T extends { slug: string }>(courses: T[]) {
  const groups = coursePaths.map((path) => ({
    path,
    courses: courses.filter((c) => coursePlacement[c.slug]?.path === path.id),
  }));
  const other = courses.filter((c) => !coursePlacement[c.slug]);
  return { groups: groups.filter((g) => g.courses.length > 0), other };
}
