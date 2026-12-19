# Future Forward site split: task list

**Status:** planning preview for sign-off. Nothing here goes to the live site until Dean signs it off.
**Last updated:** 11 December 2026
**Plan:** "Future Forward site plan" (Claude Doc, 11 Dec 2026). This file is the build list for that plan.

## What we're building

One app, two clearly separate sides, with a switch at the top of every page:

- **Future Forward Skills** (learning): everything the site does today: courses, free workshop, Setup Day, dashboard, checkout.
- **Future Forward Studio** (agency): websites, automation, software and marketing for small businesses. New pages under `/studio`.

For the preview there are **no subdomains**. Both sides live on the current address and a toggle in a bar above the header switches between them. At go-live Dean will move each side to its own subdomain or domain, so build it in a way that makes that move easy (see "Build rules").

"Future Forward", "Skills" and "Studio" are **working names**, not signed off. Keep every name in one config file so they can change in one place.

## Build rules

- Work on the branch `preview/future-forward-split`. Don't merge to `main` and don't run `npm run deploy`. For a shareable preview, use `npm run upload` (uploads a version without making it live) or `npm run preview` locally.
- Keep every existing Skills route as it is (`/`, `/courses`, `/workshop`, `/setup-day`, `/dashboard`, `/checkout`, auth). Studio lives only under `/studio`.
- Keep Studio self-contained: its own route group, layout, header and footer, so it can later be served from its own host by mapping a hostname to `/studio` in `middleware.ts`.
- Don't touch Payfast, order IDs (`MAI-` prefix), RLS policies or course content.
- Studio pages are `noindex` until launch.
- Voice: first person, plain short sentences, South African English, prices in rand (see `.agents/product-marketing.md`).
- No invented testimonials, results or client names (Consumer Protection Act s41). Use clearly marked `[placeholders]` instead.
- Mobile first: check every page at 360 px wide. Tap targets at least 44 px. Text contrast at least 4.5:1.

## Tasks for the preview

### Shared

- [x] **FF-01 Brand config.** Add `lib/brand.ts` with the parent name, each side's name, tagline, accent colour and base path (`skills: "/"`, `studio: "/studio"`). Read names from here everywhere instead of hard-coding "MAI Academy" in the logo, metadata and footer. Leave `lib/site-config.ts` legal placeholders as they are.
- [x] **FF-02 Side switcher bar.** A thin bar above the site header on every page (Skills and Studio). Left: "Future Forward" wordmark linking to `/hub`. Right: a two-option segmented toggle, "Skills" and "Studio", built as two links (not a JS-only switch), with `aria-current="page"` on the active side and visible focus. The active side comes from the URL (`/studio/*` is Studio, everything else is Skills). Skills links to `/`, Studio links to `/studio`. Fits on one line at 320 px.
- [x] **FF-03 Colours per side.** Shared black and grey base, Skills accent navy, Studio accent chocolate. Replace the current blue (`#0b63bf`) in `app/globals.css` and the `--lc-*` variables. Set the accent through a `data-side="skills|studio"` attribute on the layout wrapper so each side's buttons, links and focus rings follow its accent. Suggested starting values: navy `#1B2A41`, chocolate `#4A2C1F`, near-black `#141414`, greys from `#F4F4F2` to `#5A5A5A`. Check contrast for text on both accents.
- [x] **FF-04 Parent preview page `/hub`.** One screen: headline "Learn to use AI in your business, or let us build it for you", two equal cards with buttons "Learn it yourself" (to `/`) and "Have it done for you" (to `/studio`). Only linked from the wordmark in the switcher bar. `noindex`.

### Skills (current site)

- [x] **FF-05 Rebrand Skills.** Logo wordmark "Future Forward Skills" (from `lib/brand.ts`), page titles and footer. Keep all current copy, routes and the homepage story. Footer gets a "Need it built for you? Future Forward Studio" link.
- [x] **FF-06 Move Website care to Studio.** The R449 a month hosting and check-in now belongs to Studio. On the homepage and the Setup Day page, keep one sentence about it and link to `/studio/websites#care`. Keep the price, "first month free" and the link to the care terms (`docs/legal/lead-system-care-terms.md` / Terms page) unchanged.

### Studio (new)

- [x] **FF-07 Studio shell.** Route group `app/(studio)/studio/` with its own `layout.tsx`, header (Studio wordmark; nav: Websites, Automation, Work, How we work; button "Book a call") and footer (link back to Skills, legal details from `site-config`). Layout metadata sets `robots: { index: false, follow: false }`. Reuse the existing UI components.
- [x] **FF-08 Studio home `/studio`.** Headline "We build the website and the automations, so you can get on with the work." Short intro in Dean's voice (he runs an appliance repair business and built this for himself first). Four service cards: Websites, Automation, Software (marked "coming soon" or "ask us"), Marketing (same). A "How it works" strip in three steps (call, quote, build and hand over). Main button "Book a free 20-minute call".
- [x] **FF-09 Websites `/studio/websites`.** Headline "A website that brings in enquiries, on your own .co.za address." What's included, who it suits, and a `#care` section with the Website care plan moved from Skills. Price shown as "From R[ ]" from config, or "Quoted after a short call" when the config value is empty. Button "Book a call".
- [x] **FF-10 Automation `/studio/automation`.** Headline "Stop typing the same details into three places." Three or four everyday examples for service businesses (enquiry to spreadsheet and WhatsApp alert, quote follow-ups, invoice reminders, booking confirmations). Button "Book a call".
- [x] **FF-11 Work `/studio/work`.** One case study draft: Happy Home Appliance Repairs (Dean's own business). Problem, what was built, result. Every number is a `[placeholder]` for Dean to fill in. Button "Book a call".
- [x] **FF-12 How we work `/studio/how-we-work`.** The steps from first call to handover, what the client owns (domain, files), how payment works (Payfast, card or Instant EFT), and what happens after handover (Website care). Prices pending decision, same "From R[ ]" rule as FF-09.
- [x] **FF-13 Book a call `/studio/book-a-call`.** Form: name, email, WhatsApp number (SA format, normalised to `+27` with `normaliseSaPhone`), business name, "What do you need?" (checkboxes: website, automation, software, marketing, not sure yet), short message, "How did you hear about us?" (free course, paid course, workshop, Setup Day, Google, someone told me, other), and a privacy line linking to the Privacy Policy. Follow the `registerForEvent` pattern: zod schema in `lib/validation.ts`, server action, service-role insert. Add a migration for a new `studio_enquiries` table with RLS on and no policies (service role only), like `event_registrations`. Don't apply the migration to the production Supabase project; Dean will apply it. Success message: "Thanks. I'll WhatsApp you within one working day to set up the call." Add an optional `whatsappNumber` to `siteConfig` and show a "Rather WhatsApp us?" link only when it is filled in.

### Checks

- [x] **FF-14 Checks before handing over.** `npm run typecheck`, `npm run lint`, `npm test` and `npm run build:next` all pass. Click through every Skills and Studio page at 360 px and at desktop width. Toggle works with a keyboard. Skills checkout and login still work. List anything left as a `[placeholder]` in the handover note.

### Preview handover notes (11 Dec 2026)

Checks run: `npm run typecheck`, `npm run lint`, `npm test` (15 tests, including new brand/contrast and Studio form tests) and `npm run build:next` all pass. Every Skills and Studio page was opened at 320, 360 and 1280 px: no sideways scrolling, switcher fits on one line, toggle links are 44 px tall, keyboard Tab reaches the wordmark, Skills and Studio with a white focus outline, and Enter switches side. Login and signup render; checkout, dashboard and lesson pages redirect anonymous visitors to login as before. Not tested end to end: a real login, a real checkout and a saved Studio enquiry, because this container has no Supabase project (the form fails gracefully with "The form isn't open yet").

Placeholders left for Dean:
- `lib/studio.ts`: `websiteFromZar` R4 500, `automationFromZar` R2 500 (set 19 Dec 2026; null shows "Quoted after a short call").
- `lib/site-config.ts`: `whatsappNumber` (empty hides "Rather WhatsApp us?"), plus the existing legal placeholders (FF-L7).
- `/studio/websites`: number of pages, turnaround in working days, and confirm the "What's included" list.
- `/studio/work`: enquiries a month, reply time, before/after results, hours saved, the "what I built" list and a closing sentence.
- `/studio/how-we-work`: quote turnaround in working days, deposit terms, rounds of changes.
- Apply `supabase/migrations/20261211000000_studio_enquiries.sql` before the form can save anything.

## Later (after sign-off, not in the preview)

- [ ] **FF-L1 Go-live hosting.** Serve each side from its own subdomain or domain: map the Studio host to `/studio` in `middleware.ts`, update Supabase redirect URLs, Payfast return and notify URLs, and turn the switcher into plain cross-links.
- [ ] **FF-L2 Course-end cards.** "Rather have us build it?" card at the end of Automate & Save Hours, Get More Leads with AI, AI for WhatsApp Business and AI for Quotes & Proposals, linking to Book a call with the course filled in.
- [ ] **FF-L3 Dashboard panel.** "Stuck? We can set it up for you" after a learner finishes a course.
- [ ] **FF-L4 Marketing consent.** Separate, unticked "Send me news and offers" box at sign-up (POPIA s69). Only email Studio offers to people who ticked it.
- [ ] **FF-L5 Life AI Academy merge.** Fold anything useful from the AIA site into Skills, then point its address at Skills.
- [ ] **FF-L6 Software and Marketing pages** once there is work to show.
- [ ] **FF-L7 Legal details.** Fill in `lib/site-config.ts` (legal entity, registration number, address, Information Officer) for each side before anything is sold (ECTA s43, POPIA).

## Open decisions (Dean)

1. Parent name: Future Forward, once CIPC and the .co.za are checked.
2. Side names: Skills and Studio, or alternatives.
3. Which legal entity sells for each side (must match the Payfast merchant account).
4. Studio "from" prices, or quote only.
5. One learning price ladder, and what happens to the Life AI Academy site.
