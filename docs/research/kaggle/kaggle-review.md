---
type: research
area: MAI Academy / website
source: kaggle.com (Learn, course, lesson, competitions and home pages)
date: 2026-12-08
status: proposal
---

# MAI Academy: improvements based on Kaggle

## What was compared

| Kaggle page | MAI equivalent |
|---|---|
| `/learn` (catalogue of guides and courses) | `/courses` and the course grid on `/` |
| `/learn/python` (course overview) | `/courses/[courseSlug]` |
| `/code/colinmorris/hello-python` (lesson) | `/courses/[courseSlug]/lessons/[lessonSlug]` |
| `/competitions` (category tiles + sections) | No equivalent yet (catalogue grouping) |
| `/` (home hero, "Kaggle is for…") | `/` hero |

Kaggle is useful mostly for **how it organises a growing catalogue and moves a learner through a sequence**. Its look (left sidebar, grey/yellow palette, large illustrations) suits a multi-product data science platform. Copying it would hurt MAI's data-light, phone-first positioning. Adopt the patterns, not the styling.

## Priority summary

| # | Change | Why it matters | Effort | Priority |
|---|---|---|---|---|
| 1 | Group the catalogue into categories with filter chips | 16 courses in one flat grid is too much on a phone | M | **High** |
| 2 | Show 3–6 featured courses on the home page, not all 16 | The home page is currently a very long scroll on mobile | S | **High** |
| 3 | "Builds on / Next course" learning paths | Turns the free course into a route to paid courses | S–M | **High** |
| 4 | Compact syllabus rows and a "time to go" progress header | The syllabus is hidden below notices, and every lesson sits in its own card | S | **High** |
| 5 | In-lesson table of contents and a "Course step X of Y" switcher | Long text lessons are hard to navigate on a phone | M | Medium |
| 6 | Certificate of completion | Strong motivation to finish and easy to share on WhatsApp or LinkedIn | M | Medium |
| 7 | "MAI is for…" rotating hero linked to trade courses | Lets each trade see itself on the page and go to its course | S | Medium |
| 8 | Per-course icon tile (SVG) on cards | Visual scanning without heavy images | S | Medium |
| 9 | Progress bars on catalogue cards when logged in | Kaggle shows progress everywhere. MAI only shows "Continue". | S | Medium |
| 10 | Per-course discussion / community link | Kaggle has a Discussions tab on every course | S (link) – L (forum) | Low |
| 11 | Course search | Only needed once the catalogue passes about 25 courses. Chips come first. | M | Low |

S = under half a day, M = 1–2 days, L = a week or more.

---

## 1. Catalogue categories and filter chips (High)

**Kaggle:** `/competitions` opens with a row of category tiles: title, one-line description and icon ("Getting Started – Approachable ML fundamentals", "Featured – Premier challenges"). Below them are sections that each show four items and a **See all** link. `/learn` splits content into *Guides* and *Courses*, with a list/grid toggle.

**MAI today:** `app/(courses)/courses/page.tsx` renders all 16 courses in one grid, ordered by `order`. You can't tell at a glance which course is for a salon owner and which is for someone looking for a job.

**Proposal:** add a `category` column to `courses` and group the courses as below:

| Category | Courses |
|---|---|
| Start free | Get 1 Lead This Week, AI on a Data Budget, AI for Spaza Shops |
| Get more customers | Get More Leads, Google Business Profile, Reviews & Reputation, WhatsApp Business |
| Save time & get paid | Automate & Save Hours, Quotes & Proposals, Follow-ups that Get Paid |
| By trade | Salons, Plumbers & Electricians, Tutors, Spaza Shops |
| Personal & side income | CV & Job Hunt, Digital Products, WhatsApp Messages (Everyday) |

- Put a horizontally scrollable chip row at the top of `/courses` and keep the selected chip in the URL (`?c=by-trade`) so a filtered link can be shared on WhatsApp.
- Without a filter, show one section per category with up to 3 cards and a "See all" link.
- A course can sit in more than one group (Spaza Shops is both free and by trade). Use a `text[]` column or a join table instead of a single value.

**Files:** new migration, `supabase/seed.sql`, `lib/courses/queries.ts` (`CourseSummary`), `app/(courses)/courses/page.tsx`, a new `components/course/category-chips.tsx` (client component, URL state only).

## 2. Slim down the home page catalogue (High)

`app/(marketing)/page.tsx` renders **every** course under "Courses". On a 390 px phone that is 16 tall cards with two buttons each, before the visitor reaches social proof or "Built for SA". Kaggle's home and Learn pages show a few items and link to the rest.

**Proposal:** show the free course plus 2–5 featured paid courses (add `is_featured` or reuse `order`), then a "Browse all 16 courses →" link. It's quicker to do this right after #1, but it can ship on its own.

## 3. Learning paths: "Builds on" / "Next step" (High)

**Kaggle:** the course page sidebar lists **Builds on: Intro to Programming** and **Preparation for: Intro to ML, Pandas, SQL…**. Each course points to the next one.

**MAI today:** a learner who finishes *Get 1 Lead This Week* sees `MarkCompleteButton` and is sent back to the course page. Nothing suggests the paid next step. The dashboard's "Take it further" list is unordered.

**Proposal:**
- Add `prerequisite_slugs text[]` and `next_slugs text[]` to `courses`, or a `course_links` table.
- Course page sidebar: "Builds on" and "Good next step" links.
- **Last lesson of a course:** replace the plain completion state with a card that recommends the next course, with price and "Buy now". This is the most valuable sales moment on the site, and right now it shows nothing.
- Dashboard: order "Take it further" by the recommended path of the courses the learner has completed.

Suggested paths: *Get 1 Lead* → *Get More Leads* → *Follow-ups that Get Paid* → *Automate & Save Hours*. *AI on a Data Budget* → *WhatsApp Messages (Everyday)* → *WhatsApp Business*.

## 4. Course overview page (High)

**Kaggle** (`/learn/python`): title, one-line promise, **Begin Course** button, a progress bar with **"5 hours to go"**, then a compact numbered lesson table. On the right is a short fact column: *Hours to earn certificate*, *Cost*, *Instructor*.

**MAI today** (`app/(courses)/courses/[courseSlug]/page.tsx`): the header is good, but before the syllabus comes the `DataFriendlyNotice`, then the full `overview_html`, and only then "What's inside". Each lesson is a separate `Card`, which looks heavy and pushes the syllabus off the first screen on mobile.

**Proposal:**
- Move the syllabus above `overview_html`, or collapse the overview into an accordion ("About this course").
- Render lessons as numbered rows with dividers (number, title, summary, minutes, tick or lock) instead of a card per lesson.
- Under the CTA, show **"About 1 h 40 min to go"**, calculated from incomplete `duration_minutes`. This makes "finish it this week" feel doable.
- Add a fact list to the sidebar card: *Time*, *Cost* ("R699 once-off, lifetime access"), *You'll walk away with* (`outcome`), *Made by* (a named person with a photo builds trust, see risks below), *Works on* ("Any phone with WhatsApp").

## 5. Lesson page navigation (Medium)

**Kaggle lesson:** a header card shows **"Learn Tutorial · Python"** and **"Course step 1 of 7 ▾"** (a dropdown to jump to any lesson). The right column has a **Table of Contents** that highlights the current heading as you scroll. Each lesson ends with **"Your Turn"**, which leads to a hands-on exercise.

**MAI today:** desktop has a good sidebar. On mobile, `MobileLessonList` is an accordion above the content. Text-first lessons have no in-page navigation.

**Proposal:**
- Generate a ToC from the `<h2>` elements in `content_html` on the server (add `id`s while sanitising). Show it sticky on the right at `xl`, and as a collapsible "On this page" on mobile.
- On mobile, replace the accordion with a compact **"Lesson 2 of 6 ▾"** bar that opens the `Sheet` component (already in `components/ui/sheet.tsx`).
- Standardise a **"Your turn"** block at the end of every lesson, with a concrete task ("Send this message to 3 past customers today"). If you want stronger completion data, link it to the *Mark complete* button with a check-off ("I did it").

## 6. Certificate of completion (Medium)

Kaggle shows "Hours to earn certificate" on every course. Certificates are a proven reason to finish, and a learner who posts one on WhatsApp Status or LinkedIn gives MAI free marketing.

**Proposal:** a server-generated PDF or a shareable `/certificates/[id]` page, issued when `percent === 100`, with name, course, date and a verification ID.

> ⚠️ **Compliance:** call it a *Certificate of Completion*, not a qualification. MAI courses are not SAQA/NQF-accredited. Wording such as "certified" or "accredited" risks a misleading-representation complaint under the Consumer Protection Act, s41. Use the name from `profiles.full_name` only with the learner's consent to show it publicly (POPIA s11).

## 7. "MAI is for…" hero (Medium)

**Kaggle's** home hero rotates its audience: *"Kaggle is for Solution Seekers / Benchmark Climbers / AI Practitioners…"*.

The MAI hero speaks to everyone with one message ("Stop losing leads in your WhatsApp DMs"), and the trade-specific courses aren't visible from it. A light, CSS-only rotation such as *"MAI is for **plumbers** / **salons** / **tutors** / **spaza shops**"*, with each word linking to its trade course, would:
- let each visitor see their own trade in the first line,
- give the trade courses a route from the home page,
- cost almost no data (no JavaScript, no images). Respect `prefers-reduced-motion` and show a static list in that case.

Keep the free-course button as the main CTA. Don't add a "Trusted by" logo strip like Kaggle's until you have real, permissioned client logos (the same rule as `testimonials` in `lib/site-config.ts`).

## 8. Per-course icon tiles (Medium)

Kaggle's Learn cards each have a small soft-coloured square with a line icon (rocket, robot, globe), so the grid is easy to scan without photos. MAI cards are text only, and `cover_image_url` is unused.

**Proposal:** add an `icon` field (a lucide icon name) and a tint per category. Render a 40 px tile at the top right of `CourseCard`. This uses no image bytes and keeps the "no heavy images" promise on the home page.

## 9. Progress on catalogue cards (Medium)

When logged in, show a thin progress bar and "3 of 6 done" on `CourseCard` (the `/courses` page already fetches enrolments, so also fetch `user_progress`). This replaces the current all-or-nothing "Continue" button.

Also fix this on the card: for free courses, **"View course" and "Start free" both link to the same URL**. Keep one button, or point "Start free" straight at lesson 1 (or at signup with a redirect, as the course page already does).

## 10. Discussion / community per course (Low)

Kaggle has a **Discussions** tab on every course. The quick version for MAI is to use `siteConfig.communityUrl` (currently empty and hidden) and add an optional per-course `community_url`, shown as "Ask a question in the WhatsApp group" on the lesson page and the course page.

> ⚠️ A WhatsApp Community exposes members' phone numbers to each other. Say so before people join (POPIA openness, s18) and set group rules. A moderated on-site Q&A avoids this but is much more work. Leave it until volume justifies it.

## 11. Search (Low)

Kaggle has global search because it has millions of items. MAI has 16 courses, so category chips (#1) solve the findability problem. Revisit when the catalogue passes about 25 courses. A client-side filter over the course list is enough at that size, with no search service needed.

---

## Kaggle features not to copy

- **Left sidebar navigation.** Kaggle has 7+ product areas. MAI has two nav links, and a sidebar would take ~250 px of desktop width and add a drawer on mobile for no gain.
- **Large hero illustrations and image-led cards.** These conflict with the data-friendly promise on every page.
- **Cookie banner.** Only needed if you add non-essential cookies (analytics, ad pixels). If you add them, POPIA and the Information Regulator's guidance expect consent and a clear notice. Don't add a banner just to look like Kaggle.
- **Notebooks / runnable code, versions, runtime.** Not relevant to MAI's audience.

## Gaps found while comparing (not Kaggle-specific)

- **ECTA s43 details are still placeholders** in `lib/site-config.ts` (legal entity, registration number, address, emails, Information Officer). This has to be fixed before taking real payments, and it affects every page footer and the legal pages.
- **"lessons" vs "modules" wording:** free courses say *lessons* and paid courses say *modules*. Learners will read this as different content types. Pick one.
- **"Once-off" badge on every paid card** says nothing that the price line doesn't already say. Use the slot for the category or a "Most popular" tag (only if that's true).
- **No named instructor anywhere.** Kaggle names the instructor on every course and lesson. For a paid course from a new brand, a real name and face is one of the cheapest trust signals you can add.

## Suggested build order

1. #2 + #9 card fix + #4 syllabus reorder (quick wins, one PR)
2. #1 categories (migration + seed + chips)
3. #3 learning paths and the end-of-course upsell card
4. #5 lesson ToC and mobile step switcher
5. #6 certificate, #7 hero, #8 icon tiles

**Method note:** I used the clone-website skill's observation step (desktop and mobile full-page screenshots of the Kaggle pages above) for reference only. No Kaggle code, assets, text or branding were copied into the project.
