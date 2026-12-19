# Product Marketing Context: withAI

**Document version:** v4
**Last updated:** 2026-12-19

## Brand architecture
withAI is one brand with two sides. The agency comes first everywhere (switcher, parent page, footers); learning is the do-it-yourself option and a feeder into the agency. Names, taglines and colours live in `lib/brand.ts`; brand rules in `docs/brand/BRAND-GUIDE.md`. "MAI Academy" and "Future Forward" were working names and are retired.

| Side | What it is | Role | Tagline |
|---|---|---|---|
| **withAI Studio** (`/studio`) | Websites, enquiry systems, automation, AI receptionist (coming soon), built and handed over | Main business | Websites and automation built for your business |
| **withAI Skills** (`/`) | Free course, free live workshop, in-person Setup Day, paid courses, business kits | Do-it-yourself option, feeds Studio | Learn to stop missing jobs on WhatsApp |

**Voice (both sides):** first person, from the owner (an appliance repairer in Cape Town). Plain, short sentences, concrete examples, few dashes, no slogans, no eyebrow labels above headings.

## withAI Studio (main business)
**One-liner:** We build the website and the automations, so you can get on with the work.
**What it does:** A website on the client's own .co.za address with an enquiry form that lands on their phone, every enquiry saved in one list, quote follow-ups, invoice reminders and booking confirmations. Built, checked and handed over on the client's phone; the client owns the domain and the files.
**Offer:** Free 20-minute call → written quote → deposit to start → build and check → handover → optional Website care (R449/month incl. a monthly check-in, first month free; terms in `docs/legal/lead-system-care-terms.md`). Software and marketing are "ask us"; the AI receptionist is "coming soon" with a waitlist. Ready-made business kits sit between Studio and Skills.
**Pricing (set 2026-12-19, `lib/studio.ts`):** Website from R4,500 (one-page site on their own .co.za with an enquiry form); Automation from R2,500 (one automation, set up and handed over); Website care R449/month extra. Exact price in a written quote after the call. Not VAT registered, so prices are final; if withAI registers, shown prices must include VAT (CPA s23). Honour each "from" price for the simplest version of the job (CPA s23, s41).
**Main CTA:** Book a free 20-minute call. Secondary: See what I built for my business.
**Positioning:** For owner-operated South African service businesses that lose enquiries while they're on the job, withAI Studio builds the website and the simple automations that catch and follow up every enquiry, then hands them over on your phone. Unlike a web designer who delivers a brochure site, or a software subscription you must set up yourself, it is built by someone who runs a service business and did it for his own first.
**Proof:** Happy Home Appliance Repairs (the owner's own business) case study at `/studio/work`; every number is still a `[placeholder]`.

## withAI Skills (do it yourself)
**One-liner:** Stop losing jobs in your WhatsApp.
**StoryBrand one-liner:** We help South African service businesses that lose customers in busy WhatsApp inboxes use free AI to reply, quote and get paid faster, so they win more work without working later.
**What it does:** Short, text-first, phone-friendly courses. Each one solves one business problem and ends with something working (a lead form, an auto-reply, a quote template, a follow-up sequence).
**Product category:** Practical AI courses for small businesses (online learning).
**Business model (v3, 2026-12-06):** Free online course → free live online workshop (75 min, fortnightly) → paid in-person Setup Day in Cape Town (R1,950 founding groups, then R3,450 / R3,950; one-page lead website included) → optional Website care, now sold under Studio. Paid online courses stay available but are no longer promoted on the homepage. No change-of-mind refunds on online courses; Setup Day seats can be cancelled up to 7 days before (CPA s17). Strategy: docs/strategy/council-review-2026-12.md.
**Hand-off to Studio:** every Skills footer carries "Need it built for you? withAI Studio"; the Studio enquiry form asks "How did you hear about us?" with free course, paid course, workshop and Setup Day options, so the feeder can be measured.

## Skills positioning statement
For owner-operated South African service businesses (plumbers, electricians, salons, car washes, tutors, repairers) who lose enquiries in WhatsApp while they're on the job,
withAI Skills is a set of short, practical AI courses
that leave you with a working system on your phone, not a certificate.
Unlike Udemy or YouTube (generic, video-heavy, dollar-priced, US examples) and free programmes like Digify Africa or Grow with Google (broad digital-literacy theory),
we teach one SA-specific problem per course, text-first for small data bundles, using free tools and once-off rand pricing.

## Target Customer
Primary: owner who also does the work, 0 to 5 staff, gets most customers via WhatsApp, word of mouth and local Facebook Groups. Trigger: a missed enquiry that went to a competitor, or a quiet month.
Secondary (separate shelf, "For you personally"): individuals wanting everyday AI help, a CV, or a side income.
Anti-persona: established businesses with a CRM and a marketing person; people wanting AI theory or coding.

## Offer Architecture (as now shown on the site, in lib/courses/catalogue.ts)
| Path (customer problem) | Courses |
|---|---|
| Never miss an enquiry ("Messages get missed when I'm on a job") | Get 1 Lead This Week (free, entry point), Get More Leads with AI, AI for WhatsApp Business |
| Get found locally ("People nearby can't find me") | AI for Google Business Profile, AI Reviews & Reputation |
| Win the job and get paid ("Quotes go quiet and invoices go unpaid") | AI for Quotes & Proposals, AI for Follow-ups that Get Paid |
| Get your evenings back ("I spend my evenings on admin") | Automate & Save Hours |
| Made for your trade | Plumbers & Electricians, Salons & Beauticians, Tutors & Education, Spaza Shops (free) |
| For you personally: Everyday AI and extra income | Write Better WhatsApp Messages with AI, AI on a Data Budget (free), CV & Job Hunt, Create & Sell Digital Products |

## Competitive Map (Skills)
| | withAI Skills | Udemy / Coursera | Digify Africa / Grow with Google | DIY (ChatGPT + YouTube) |
|---|---|---|---|---|
| Best for | SA service owner who wants one problem fixed this week | Learners wanting depth on a tool | Building general digital literacy | Confident self-starters |
| Approach | One problem, one working build, text-first | Long video courses | Free, broad modules | Trial and error |
| Tradeoff | Narrow scope, no live support | Data-heavy, generic, USD | Free but not job-specific | Free but slow, no structure |
| They win when | — | Buyer wants certificates or depth | Price is the only factor | Buyer has time and data |

## Messaging (SB7, Skills; Studio uses the same hero, villain and stakes)
- Hero wants: more paid jobs without working later.
- Villain: the busy-day blind spot, messages that arrive while you're on a job.
- External problem: missed enquiries, slow quotes, unpaid invoices. Internal: feeling permanently behind. Philosophical: you shouldn't need a marketing budget or an IT person to look professional.
- Guide: empathy ("You're good at the work") + authority (working build in every course; real testimonials once available).
- Plan: 1. Start free. 2. Pick the problem that costs you most. 3. Build it on your phone. Agreement: once-off, lifetime access, no subscription, try the free course first.
- Direct CTA: Start the free course. Transitional CTA: Find the right course for you.
- Stakes: every missed message is a customer who booked whoever replied first.
- Success: enquiry already answered and logged when you finish the job; reviews and payments arrive without chasing.

## Words
Use: enquiry, job, quote, get paid, on your phone, data, once-off, rand, WhatsApp.
Avoid: "leverage", "AI-powered solutions", "funnel" (on the site), "platform", "transform your business".

## Proof Points
None yet for clients or learners; the owner's own business is the only case study (Studio). testimonials in lib/site-config.ts is empty by design (CPA s41: no fabricated reviews). Highest-priority marketing gap.

## Gaps and Risks
- No social proof. The guide section relies on specificity only. Collect 3 written-permission testimonials from free-course finishers.
- No refunds offered, so the plan section has no money-back promise. The free course does that job; watch for checkout drop-off.
- Renamed "AI for WhatsApp Messages (Everyday)" to "Write Better WhatsApp Messages with AI" (2026-12-04) so it no longer reads like the WhatsApp Business course. Slug unchanged.
- Overlap: Get More Leads with AI and AI for WhatsApp Business cover similar ground. Either differentiate the descriptions harder or bundle them.
- The personal-path courses dilute the business brand. Keep them on their own shelf, or move them to a separate sub-brand later.
- "From" prices must stay honourable: if a client asks for exactly the simplest version, they pay R4,500 or R2,500. Keep the one-page and one-automation scope clear on the pages and in quotes.
- Order IDs still use the `MAI-` prefix and the Cloudflare Worker is still named `mai-academy` (both technical; customers see the order ID on Payfast receipts). Changing the prefix needs a database migration.
- Check "withAI" with CIPC (name and trademark) and secure the domain before launch.

## Goals
**Primary conversion (Studio):** a booked 20-minute call (Studio enquiry form).
**Secondary conversion (Skills):** free course sign-up, then workshop or Setup Day.

## Learnings
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| 2026-12-19 | Brand is withAI; the agency (Studio) is the main business, learning (Skills) is secondary | Owner decision | All surfaces | active |
| 2026-12-06 | Homepage sells one path (free course → free workshop → Setup Day), not the catalogue | Council review | Homepage, nav | active |
| 2026-12-06 | Copy must sound like the owner talking; avoid AI-style slogans and dash-heavy lines | Owner feedback | All copy | active |
| 2026-12-04 | No change-of-mind refunds; never promise a money-back guarantee in copy | Owner decision | All copy, checkout, terms | active |

## Changelog
- v4 (2026-12-19) — Renamed to withAI (Studio and Skills); agency-first brand architecture; Studio offer, CTA and conversion added; Website care moved to Studio.
- v3 (2026-12-06) — New offer ladder (workshop, Setup Day, Care plan); homepage and nav moved to it; first-person voice.
- v2 (2026-12-04) — Dropped the refund promise (owner decision); renamed the everyday WhatsApp course.
- v1 (2026-12-04) — Initial context. Repositioned catalogue from flat 16-course grid to problem-led paths; homepage rewritten on SB7.
