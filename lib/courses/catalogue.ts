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

import {
  Bot,
  BriefcaseBusiness,
  Calculator,
  Clock,
  FileText,
  GraduationCap,
  Inbox,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Package,
  Scissors,
  Sparkles,
  Star,
  Store,
  Users,
  Video,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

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
  icon: LucideIcon;
  /** Tile tint (Tailwind classes) shared by the path and its courses. */
  tint: string;
};

export const coursePaths: CoursePath[] = [
  {
    id: "enquiries",
    problem: "“Messages get missed when I'm on a job.”",
    title: "Never miss an enquiry",
    blurb: "Catch every WhatsApp, Facebook and form enquiry, reply in seconds and get told the moment someone asks.",
    audience: "business",
    icon: Inbox,
    tint: "bg-[#e3edf8] text-[#0b4f99]",
  },
  {
    id: "found",
    problem: "“People nearby can't find me.”",
    title: "Get found locally",
    blurb: "Show up on Google Maps and collect the real reviews that make strangers trust you.",
    audience: "business",
    icon: MapPin,
    tint: "bg-[#e4f1e6] text-[#166534]",
  },
  {
    id: "win-and-get-paid",
    problem: "“Quotes go quiet and invoices go unpaid.”",
    title: "Win the job and get paid",
    blurb: "Send clear quotes the same day, then follow up and chase payment without the awkwardness.",
    audience: "business",
    icon: Calculator,
    tint: "bg-[#fbf0d9] text-[#7a5300]",
  },
  {
    id: "time",
    problem: "“I spend my evenings on admin.”",
    title: "Get your evenings back",
    blurb: "Let simple automations do the copying, confirming and reminding for you.",
    audience: "business",
    icon: Clock,
    tint: "bg-[#efe6f6] text-[#5b2d86]",
  },
  {
    id: "your-trade",
    problem: "“I want it set up for my kind of business.”",
    title: "Made for your trade",
    blurb: "Everything above, already adapted to how your trade works, with your examples and your messages.",
    audience: "business",
    icon: Wrench,
    tint: "bg-[#f6e6df] text-[#8a3b1c]",
  },
  {
    id: "everyday",
    problem: "“I want AI to help me personally.”",
    title: "Everyday AI and extra income",
    blurb: "For you rather than your business: better messages, a stronger CV, a side income and AI on a tight data budget.",
    audience: "personal",
    icon: Sparkles,
    tint: "bg-[#e9ecef] text-[#36414d]",
  },
];

type CoursePlacement = {
  path: PathId;
  /** One line: who should take this course. Shown on cards and the course page. */
  bestFor: string;
  /** Small icon shown in the course tile. Falls back to the path icon. */
  icon?: LucideIcon;
};

export const coursePlacement: Record<string, CoursePlacement> = {
  "get-1-lead-this-week": { path: "enquiries", bestFor: "Start here. Any business that gets customers on WhatsApp and has never set up a lead form.", icon: Inbox },
  "get-more-leads-with-ai": { path: "enquiries", bestFor: "You've done the free course and want the full system, with follow-ups.", icon: Zap },
  "ai-for-whatsapp-business": { path: "enquiries", bestFor: "Most of your customers message you on WhatsApp and replies slip through.", icon: MessageCircle },

  "ai-for-google-business-profile": { path: "found", bestFor: "Local customers search “near me” and you're not showing up, or your profile is half done.", icon: MapPin },
  "ai-reviews-and-reputation": { path: "found", bestFor: "Happy customers never leave reviews, or a bad review is keeping you up at night.", icon: Star },

  "ai-for-quotes-and-proposals": { path: "win-and-get-paid", bestFor: "Quoting takes you hours, or you lose jobs to whoever quotes first.", icon: FileText },
  "ai-for-follow-ups-that-get-paid": { path: "win-and-get-paid", bestFor: "Quotes go unanswered and you hate chasing money you're owed.", icon: Calculator },

  "automate-and-save-hours": { path: "time", bestFor: "You already get enquiries and want the copy-paste admin done for you.", icon: Clock },

  "ai-for-plumbers-and-electricians": { path: "your-trade", bestFor: "Plumbers, electricians and other trades juggling emergencies, quotes and CoCs.", icon: Wrench },
  "ai-for-salons-and-beauticians": { path: "your-trade", bestFor: "Hair, nail and beauty businesses losing money to no-shows and quiet days.", icon: Scissors },
  "ai-for-tutors-and-education": { path: "your-trade", bestFor: "Tutors and small education businesses buried in parent admin.", icon: GraduationCap },
  "ai-for-spaza-shops-and-micro-businesses": { path: "your-trade", bestFor: "Spaza shops, home bakers and one-person businesses selling from a phone.", icon: Store },

  "ai-for-whatsapp-messages": { path: "everyday", bestFor: "Anyone who wants the right words for tricky WhatsApps, fast. Not a business course.", icon: MessagesSquare },
  "how-ai-works": { path: "everyday", bestFor: "Start here if you're new to AI, or you've tried it and weren't sure what to trust.", icon: Bot },
  "ai-for-your-cv-and-job-hunt": { path: "everyday", bestFor: "You're job hunting and want a CV that gets interviews.", icon: BriefcaseBusiness },
  "create-and-sell-digital-products-with-ai": { path: "everyday", bestFor: "You know something useful and want to sell it as a guide, checklist or template.", icon: Package },
};

export const FREE_START_SLUG = "get-1-lead-this-week";

/** The two free courses, in the order we recommend them. Both open to anyone with a free account. */
export const FREE_COURSE_SLUGS = ["get-1-lead-this-week", "how-ai-works"] as const;

export function iconFor(slug: string): LucideIcon {
  const placement = coursePlacement[slug];
  return placement?.icon ?? pathFor(slug)?.icon ?? Sparkles;
}

export function tintFor(slug: string) {
  return pathFor(slug)?.tint ?? "bg-secondary text-foreground";
}

/**
 * The three ways to learn, shown on the home page, /courses and the dashboard.
 * Live online and in person link to their own pages (dates in lib/events.ts).
 */
export type LearningFormat = {
  id: "own-pace" | "live-online" | "in-person";
  title: string;
  text: string;
  href: string;
  icon: LucideIcon;
};

export const learningFormats: LearningFormat[] = [
  {
    id: "own-pace",
    title: "Learn at your own pace",
    text: "Short online courses that each fix one problem. Buy once, start when you like, and your progress is saved.",
    href: "/courses#own-pace",
    icon: Clock,
  },
  {
    id: "live-online",
    title: "Live online training",
    text: "Learn with a group on a video call from your phone, and ask about your own business as we go.",
    href: "/workshop",
    icon: Video,
  },
  {
    id: "in-person",
    title: "In-person training",
    text: "Spend a day with us in Cape Town and leave with everything set up and working on your phone.",
    href: "/setup-day",
    icon: Users,
  },
];

/** The next paid course in the same path, in database order. Used at the end of a course. */
export function nextInPath<T extends { slug: string; is_free: boolean }>(slug: string, courses: T[]) {
  const path = coursePlacement[slug]?.path;
  if (!path) return undefined;
  const inPath = courses.filter((c) => coursePlacement[c.slug]?.path === path && !c.is_free);
  const i = inPath.findIndex((c) => c.slug === slug);
  return inPath.find((c, j) => j > i && c.slug !== slug);
}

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
