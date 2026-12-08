---
type: research
area: MAI Academy / website
source: kaggle.com (Learn, course, lesson, competitions and home pages)
compared_against: main @ c36af84 ("Merge main into the new-offer branch")
date: 2026-12-08
status: partly implemented (2026-12-08)
---

# MAI Academy: improvements based on Kaggle

> **Baseline:** this review is against `main` as of commit `c36af84`. That version has the new offer (free course → free workshop → Setup Day), the first-person homepage and the course catalogue grouped by problem (`lib/courses/catalogue.ts`). An earlier draft of this file reviewed an older branch. Every recommendation below has been checked against `main`.

## Implementation status (2026-12-08)

Built on branch `ccr-60afaaf9-v4dhm9`, together with the new site structure (two free courses, then learn at your own pace, live online training and in-person training):

| # | Item | Status |
|---|---|---|
| 1 | End-of-course next step | Done: `components/course/course-finish.tsx` |
| 2 | Dashboard follows the funnel | Done: both free courses always listed, "Suggested next" (one path at a time), "Keep learning" tiles |
| 3 | Course overview page | Done: begin button, time to go, compact lesson list, fact column, overview moved below |
| 4 | Lesson navigation | Done: "Lesson X of Y ▾" switcher, "On this page" list. "Your turn" styling not done. |
| 5 | Event cards, calendar file | Not done (waiting on the live online decision) |
| 6 | Workshop question box | Not done |
| 7 | Course card fixes | Done: one action, progress bar, path icon, "once-off" next to the price |
| 8 | Path tiles on /courses | Done |
| 9 | Named owner | Not done: needs the name and photo you want to show |

## What was compared

| Kaggle page | MAI equivalent on `main` |
|---|---|
| `/learn` (catalogue) | `/courses` (grouped by problem path) |
| `/learn/python` (course overview) | `/courses/[courseSlug]` |
| `/code/colinmorris/hello-python` (lesson) | `/courses/[courseSlug]/lessons/[lessonSlug]` |
| `/competitions` (category tiles, dated items) | `/courses` path nav, `/workshop`, `/setup-day` |
| `/` (home) | `/` |

Kaggle is useful as a reference for **how it moves a learner through a sequence and how it presents dated events**. Its look (left sidebar, large illustrations) suits a big multi-product platform. It doesn't fit MAI's phone-first, data-light positioning.

## Already done on `main` (no action needed)

| Kaggle pattern | Where `main` already has it |
|---|---|
| Category grouping of the catalogue | `coursePaths` in `lib/courses/catalogue.ts`, with "For your business" and "For you personally" shelves |
| Short "who it's for" line on each item | `bestFor` on cards and the course page |
| Category in the breadcrumb | Course page breadcrumb includes the path |
| Home page that doesn't list the whole catalogue | The home page now shows the three-step offer, not 16 cards |
| A clear next step after the entry course | Lesson 6 of the free course points to `/workshop` and `/setup-day` |

## Priority summary

The strategy on `main` (`docs/strategy/council-review-2026-12.md`) says the free course feeds the free workshop, and the workshop feeds the Setup Day. Recommendations are ranked by how much they help **that** path. Paid online courses come second.

| # | Change | Why it matters for the new offer | Effort | Priority |
|---|---|---|---|---|
| 1 | End-of-course card that offers the workshop / Setup Day (not just "Course complete 🎉") | The finish moment is your best chance to convert, and right now it's only a toast and a link back to the course page | S | **High** |
| 2 | Dashboard: replace "Take it further" (a list of every paid course with Buy buttons) with the next workshop date and the Setup Day | The dashboard currently pushes the 13 paid courses the strategy has moved away from | S | **High** |
| 3 | Course page: compact syllabus near the top, "time to go", fact column | The free course is the funnel entry. Its overview page should get people into lesson 1 quickly. | S | **High** |
| 4 | Lesson page: "On this page" contents, a "Lesson 2 of 6 ▾" switcher on mobile, a standard "Your turn" block | Keeps people moving through text lessons on a phone | M | Medium |
| 5 | Event cards like Kaggle's competition cards: status chip, seats left, add to calendar | Workshop attendance is the weak link in the funnel numbers | S–M | Medium |
| 6 | Per-lesson "Ask this at the workshop" question box | Kaggle's Discussions tab, but feeding the workshop instead of a forum | M | Medium |
| 7 | Course cards: fix duplicate buttons, add progress bars, drop the "Once-off" badge | Small fixes that are still on `main` | S | Medium |
| 8 | `/courses`: path tiles with an icon and the problem quote, instead of a plain row of text links | Makes the paths easy to scan, like Kaggle's category tiles | S | Low |
| 9 | Named owner (name + photo) on course, workshop and Setup Day pages | The home page now says "I run an appliance repair business" but never gives a name | S | Low (but cheap) |

S = under half a day, M = 1–2 days.

---

## 1. End-of-course next step (High)

**Kaggle:** every course page lists **"Preparation for: …"**, so finishing a course always points somewhere.

**`main` today:** when the last lesson is marked complete, `components/lesson/mark-complete-button.tsx` shows a "Course complete – well done! 🎉" toast and a link back to the course page. The workshop invitation exists only inside the lesson 6 HTML, so a learner who scrolls straight to *Mark as complete* misses it.

**Proposal:** when `nextHref` is null, have `MarkCompleteButton` (or the lesson page) render a completion card:
- **Free course:** "Your form is live. Next: the free workshop on *{next date from `lib/events.ts`}*." Add a **Book a seat** button and a secondary link to the Setup Day.
- **Paid course:** "Next in *{path title}*: *{next course in the same path}*". The path order already exists in `coursePlacement`, so no schema change is needed.

## 2. Dashboard follows the funnel (High)

**`main` today:** `app/(dashboard)/dashboard/page.tsx` → "Take it further" lists every paid course the learner doesn't own, each with **Buy for R…**. The home page and the header no longer promote paid courses, so the dashboard is now the one place that does, and it does it the most.

**Proposal:** replace that section with:
1. **Next free workshop:** date, "Book a seat" (or "You're booked" if the email matches an `event_registrations` row).
2. **Setup Day:** next date and seats left, plus a link.
3. Optionally, **one** paid course: the next one in the path of the course the learner just finished, not all 13.

## 3. Course overview page (High)

**Kaggle** (`/learn/python`): title, one-line promise, **Begin Course**, a progress bar with **"5 hours to go"**, then a compact numbered lesson table. A short fact column on the right shows *Hours*, *Cost* and *Instructor*.

**`main` today** (`app/(courses)/courses/[courseSlug]/page.tsx`): the header with "Best for" is good. After it come `DataFriendlyNotice`, then the full `overview_html`, and only then "What's inside", with each lesson in its own `Card`. On a phone the syllabus is several screens down.

**Proposal:**
- Move "What's inside" above `overview_html`, or collapse the overview into an "About this course" accordion.
- Show lessons as numbered rows with dividers (number, title, summary, minutes, tick or lock).
- Under the CTA, show **"About 40 min to go"**, calculated from the `duration_minutes` of lessons not yet done.
- Sidebar facts: *Time*, *Cost*, *You'll finish with* (`outcome`), *Made by* (see #9), *Works on* ("Any phone with WhatsApp").

## 4. Lesson page navigation (Medium)

**Kaggle lesson:** a header card shows **"Course step 1 of 7 ▾"** (a dropdown to jump to any lesson). A sticky **Table of Contents** on the right highlights the current heading. Each lesson ends with **"Your Turn"**.

**Proposal:**
- Build an "On this page" list from the `<h2>`/`<h3>` elements in `content_html` on the server. Show it sticky at `xl` and collapsible on mobile.
- On mobile, replace the `MobileLessonList` accordion with a compact **"Lesson 2 of 6 ▾"** bar that opens the existing `Sheet` component.
- The lessons already use `ul.checklist`. Style the last checklist as a visible **"Your turn"** block so the action steps stand out from the reading.

## 5. Event presentation (Medium)

**Kaggle `/competitions`:** every item shows its status at a glance ("16h ago", "15d to go", number of teams).

**`main` today:** the home page shows "Next one: {date}". `/workshop` and `/setup-day` have a date dropdown in the registration form.

**Proposal:**
- Above each form, list the upcoming dates as small cards with a status chip ("This Tuesday", "In 9 days") and, for the Setup Day, **"{n} of 10 seats left"** (`seatsLeft` already exists in `lib/events.ts`).
- After registering, offer **Add to calendar**. An `.ics` download is enough, with no Google API. Calendar reminders help with the 35–50% attendance rate the council review flags.

## 6. Questions that feed the workshop (Medium)

**Kaggle:** every course has a **Discussions** tab.

A forum is too much for MAI right now, and a WhatsApp group shares members' phone numbers with each other (POPIA). A better fit: add an **"Ask this at the next workshop"** box at the end of each free-course lesson. It saves the question against the user (a new table, or a column on `event_registrations`), and the answer is "bring it to the workshop". This gives people a reason to register, and you know the questions in advance.

> ⚠️ Mention in the privacy policy that questions may be discussed (without names) in the live workshop.

## 7. Course card fixes (Medium)

Still present in `components/course/course-card.tsx` on `main`:
- For free courses, **"View course" and "Start free" link to the same URL.** Point "Start free" at lesson 1, or at signup with a redirect, as the course page already does.
- **"Once-off" badge** on every paid card repeats the price. Replace it with the path name, or remove it.
- **No progress shown.** `/courses` already loads enrolments. Also load `user_progress` and show a thin bar with "3 of 6 done".
- **"lessons" vs "modules"**: free courses say lessons and paid courses say modules. Pick one.

## 8. Path tiles on `/courses` (Low)

**Kaggle:** category tiles show a title, a one-line description and an icon.

**`main` today:** the path nav is a row of small underlined text links. Turn them into a horizontally scrollable row of tiles that show the `problem` quote ("Messages get missed when I'm on a job") and a lucide icon. The customer's own words are the strongest copy on the page, and right now they only appear inside each section.

## 9. Name the person (Low, but cheap)

Kaggle names the instructor on every course and lesson. The `main` home page is now written in the first person ("I run an appliance repair business in Cape Town…") but never says **who** "I" is. A name and a small photo on the course sidebar, `/workshop` and `/setup-day` is the cheapest trust signal available to a brand with no testimonials yet.

---

## Kaggle features not to copy

- **Certificates.** I suggested these in the earlier draft. Dropped: the positioning on `main` is explicitly *"a working system on your phone, not a certificate"*.
- **Left sidebar navigation.** MAI has three nav items.
- **Large illustrations and image-led cards.** These conflict with the data-friendly promise.
- **Global search.** 16 courses in 6 paths don't need it.
- **Cookie banner.** Only needed if you add non-essential cookies (analytics or ad pixels), and then POPIA consent applies.

## Still open on `main` (not Kaggle-specific)

- **ECTA s43 details are still placeholders** in `lib/site-config.ts` (legal entity, registration number, address, emails, Information Officer). These must be filled in before taking real payments or Setup Day bookings.
- **`/courses` is reachable only from the footer.** That fits the strategy, but check that paid-course buyers who arrive from old links or ads still find "My courses" via the dashboard.

## Suggested build order

1. #1 completion card + #2 dashboard (one PR, both use `lib/events.ts`)
2. #3 course page reorder + #7 card fixes
3. #5 event cards and calendar file
4. #4 lesson navigation, #6 question box
5. #8, #9

**Method note:** I used the clone-website skill's observation step (desktop and mobile full-page screenshots of the Kaggle pages above) for reference only. No Kaggle code, assets, text or branding were copied.
