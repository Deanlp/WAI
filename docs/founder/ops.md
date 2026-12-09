# Operations

How the Setup Morning and Care actually run, for one trainer who also runs a repair business. Costs marked *estimate* are in `numbers.json`; replace them with quotes.

## The cycle

**Before (per group, from 14 days out)**
1. Free workshop (fortnightly, Tuesday 19:00, Google Meet). Close with the next two Setup Morning dates.
2. Booking via Payfast on `/setup-day`. *Customer sees.*
3. Phone check by WhatsApp within 24 hours of booking: model and age, free storage (need 2 GB), WhatsApp Business installed or not, which number customers use, who else answers that number. If the phone can't do it: offer a refund or a loan-phone plan. *Customer sees.*
4. Pre-day content form (D-7): business name, trade, area served, 3–6 photos, Google review link, prices they are happy to publish (or none), the words they'd use to greet a customer. *Customer sees.*
5. D-2: build the one-page site from the template with their content, so the morning is for the phone, not the site.
6. D-1: WhatsApp reminder with venue pin, parking, "charge your phone, bring your charger, know your Google and Apple passwords". *Customer sees.*

**The morning (08:30–12:30, max 8)**

| time | block | everyone leaves this block with |
| --- | --- | --- |
| 08:30 | Coffee, phones on chargers, Wi-Fi tested | a working connection |
| 08:45 | Your enquiry form (Google Form + Sheet) | a form link that logs to their own sheet |
| 09:30 | Notification: new enquiry pings the phone | a test enquiry that pinged |
| 10:00 | Break | |
| 10:15 | WhatsApp Business: greeting, away message, quick replies in their words, AI Rules card ("never quote, never diagnose") | a tested auto-reply |
| 11:00 | Follow-up and review-request quick replies; the Sunday 10-minute routine | three saved messages |
| 11:30 | Site goes live: check their pre-built page, add the WhatsApp button and form | a live link |
| 12:00 | Full test: a stranger's phone sends an enquiry end to end; sign-off checklist | a ticked checklist, guarantee met |
| 12:30 | Done. Book the 30-day call | a date |

**After**
- D+1: thank-you WhatsApp with their links, checklist and the call date. *Customer sees.*
- D+7: one-line check: "how many enquiries came through the form this week?"
- D+30: 20-minute call: enquiry count, one fix, written testimonial request with POPIA consent and CPA-safe wording (their real words, their real numbers). *Customer sees.*
- Care clients: an automated monthly test enquiry through their form; a short report of last month's enquiry count.

**Write this down before selling (board condition):** the whole chain uses the free WhatsApp Business app, Google Forms/Sheets and Apps Script or a form-notification add-on. No WhatsApp API, no per-message fees, no monthly cost to the client. If Meta's Business Agent becomes available to a client, it slots in at step "auto-reply" under the same AI Rules card. Confirm each step on an older Android in the dry run.

## Suppliers

| need | options | price | how to confirm |
| --- | --- | --- | --- |
| Venue, Saturday morning, 8–10 people, Wi-Fi, plugs | Bellville/Durbanville: church halls, co-working spaces, hotel meeting rooms, your SMEG or trade supplier's training room | estimate R1,500–R2,500 per morning | three quotes; ask about Wi-Fi speed and plug count |
| Mobile data backup | a portable LTE router with prepaid data | estimate R1,200 device + R300 data | Vodacom, MTN or Telkom store |
| Payments | Payfast (already integrated) | check the published fee on payfast.io | Payfast pricing page |
| Domains | a ZACR-accredited registrar (e.g. the one you already use) | estimate R100–R150 a year | registrar's price list |
| Print | local print shop, A4 workbook, 12 pages | estimate R40–R60 a copy | quote for 50 copies |

## People

One person: you. Hours a month at plan (2 groups): 2 × 4.5 h mornings, 2 × 1.5 h workshops, ~4 h pre-builds, ~3 h phone checks and admin, ~5 h 30-day calls = **~24–30 hours**. That is the line the CFO prices at R400/hour.
When to get help: from the third group a month, or 40+ Care clients. A part-time assistant (pre-builds, phone checks) at the hourly rate you agree; payroll costs (UIF, SDL if you pass the threshold, COIDA) go to your accountant.

## Routines (one page each, to write in `content/` later)

1. **Phone check** (script, 5 questions, pass/fail).
2. **Morning run sheet** (above), with the fallback: a phone that fails by 11:00 gets a one-to-one 30-minute follow-up visit within 7 days, or a full refund under the guarantee.
3. **Complaint**: reply same day, fix within 48 hours, refund if the guarantee applies, log it.
4. **Monthly Care test**: send a test enquiry to every client form on the 1st; anything that doesn't arrive is fixed before the client notices.
5. **Weekly**: Monday, update seats left in `lib/events.ts`; post one proof item.

## Tools

Already in place: the Next.js site, Supabase, Payfast. Add only: Google Workspace (one seat), a shared Google Sheet as the client register, a calendar booking link for 30-day calls (Google Calendar appointment schedules). Nothing else until 20 clients.

## Licences, permits, insurance (confirm each; not legal advice)

- [ ] **ECTA s43** disclosure filled in `lib/site-config.ts` (entity, registration number, address, contacts). Required before taking money.
- [ ] **POPIA**: Information Officer registered with the Information Regulator; an operator agreement (s20–21) for Care, because MAI processes the clients' leads; a privacy notice template on every client site.
- [ ] **CPA**: the guarantee written in the Terms exactly as advertised; Setup Morning cancellation terms; no "valued at" claims; testimonials only with written consent.
- [ ] **Direct marketing (POPIA s69)**: unticked opt-in on workshop registration.
- [ ] **Tax**: income goes through which entity? If it is the repair company, check its trading description and VAT position with your accountant; if separate, register it.
- [ ] **Insurance**: public liability for the venue (many halls require proof) and professional indemnity for advice. Get a broker quote.
- [ ] **Venue**: the hall's own booking terms and capacity.

## Risk register

| risk | likely | how bad | plan |
| --- | --- | --- | --- |
| Fewer than 4 bookings for a date | high | medium | Run it anyway for the founding group; never cancel the first one. Day-60 rule decides the rest. |
| A phone can't run it | medium | high (guarantee, reputation) | Phone check before booking; fallback visit; refund. |
| Venue Wi-Fi fails | medium | high | Own LTE router; everything works on mobile data. |
| Meta or Google changes a feature | medium | medium | Care's monthly test catches it; update the workbook; tell clients first. |
| Client's form breaks silently | medium | high | Monthly test enquiry (Care); D+7 check for everyone. |
| Founder sick or a repair emergency on a Saturday | low | high | Move the date with 7 days' notice in the Terms; full refund option. |
| POPIA complaint about a client's leads | low | high | Operator clause, privacy notice on every site, minimal data in forms. |
| Bad review from the first group | low | high | The guarantee; same-day complaint routine. |
| Repair business suffers from the time taken | medium | high | Cap at 2 mornings a month until Care pays for help. |
| Nobody gives a testimonial | medium | high | Ask in writing at the 30-day call with their real enquiry count; make it part of the founding-price deal. |
