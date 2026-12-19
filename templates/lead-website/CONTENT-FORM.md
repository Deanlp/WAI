---
type: template
area: MAI Academy
tags: [setup-day, lead-website, client-onboarding]
---

# Lead Website: pre-day content form

Send this to every Setup Day attendee **7 days before the day**. Build it as a Tally form, with one question per field below. If the content isn't in before the day, the site isn't finished on the day. Say that in the booking confirmation.

> **POPIA note for the attendee:** the details below are about *your business*. Don't send customers' personal details, ID numbers, or photos of customers' faces or homes without their permission.

## 1. Business basics
| Field | Example | Placeholder |
|---|---|---|
| Business name (as customers know it) | Sparkle Wash | `BUSINESS_NAME` |
| Legal name and registration number, or "Name t/a Business" | Sparkle Wash (Pty) Ltd, 2019/123456/07 | `LEGAL_NAME` |
| What you do, in 2–4 words | Mobile car wash | `SERVICE` |
| Main suburb / town | Durbanville | `MAIN_AREA` |
| Up to 6 areas you cover | Durbanville, Bellville, Kraaifontein… | `AREA_1`–`AREA_6`, `AREAS_SHORT` |
| Physical address to show, or "area only" | Durbanville, Cape Town | `PHYSICAL_ADDRESS_OR_AREA` |
| WhatsApp number | 082 123 4567 | `WHATSAPP_NUMBER` (as 27821234567), `PHONE_DISPLAY`, `PHONE_INTERNATIONAL` (+27821234567) |
| Business email | hello@sparklewash.co.za | `EMAIL`, `PRIVACY_EMAIL` |
| Opening hours | Mon–Fri 08:00–17:00, Sat 08:00–13:00 | `OPENING_HOURS_TEXT`, `OPENING_HOURS_SCHEMA` (Mo-Fr 08:00-17:00, Sa 08:00-13:00) |
| How fast you reply | within 2 working hours | `RESPONSE_TIME` |

## 2. Your offer (from Lesson 1 of the free course)
| Field | Example | Placeholder |
|---|---|---|
| Your one main offer | R250 basic wash at your home or office | `OFFER` |
| Headline: the customer's problem + your fix | Car needs a wash? We come to you. | `HEADLINE` |
| One-line promise | Book on WhatsApp, we wash, you pay after. | `ONE_LINE_PROMISE` |
| 3 trust points (only true ones) | 8 years' experience · Eco-friendly products · Fully insured | `TRUST_1`–`TRUST_3` |
| What you'd like customers to type when they WhatsApp you | Hi, I'd like a quote for… | `WHATSAPP_PREFILL_URLENCODED` |

## 3. Services (3 to 6)
For each one: name, one sentence, and a price **only if it's fixed**.
`SERVICE_n_NAME`, `SERVICE_n_TEXT`, `SERVICE_n_PRICE_OR_DELETE`, plus `SERVICES_INTRO` (one sentence) and `STEP_3_TITLE` / `STEP_3_TEXT` (what happens on the day of the job).

## 4. Photos (upload)
- [ ] Logo (square if possible) → `images/logo.webp`
- [ ] One strong photo of you or your team at work → `images/hero.webp`
- [ ] Up to 3 photos of real work (before/after is best), each with a one-line caption → `images/work-1..3.webp`
- [ ] Phone photos are fine. No stock photos of other people's work.

## 5. Reviews
- [ ] Your Google review link (from your Google Business Profile → "Ask for reviews") → `GOOGLE_REVIEWS_URL`
- [ ] Up to 3 real Google reviews you'd like shown, copied word for word, with first name and suburb only → `REVIEW_n_*`

## 6. Questions customers always ask (3)
`FAQ_1..3_Q` / `_A`, plus your guarantee in one sentence → `GUARANTEE_TEXT`.
Keep these consistent with your AI Rules card (no repair prices, no diagnoses).

## 7. Domain
- [ ] Domain you'd like (e.g. `sparklewash.co.za`). We'll check it's available and register it **in your name**. → `DOMAIN`
- [ ] Already own a domain? Tell us where it's registered.

## 8. Accent colour
- [ ] Your main brand colour (van, logo, shirts), or a photo of it. We'll match it.

---

## Builder's checklist (MAI, on the day)
- [ ] Every `{{…}}` replaced. Search the file for `{{` and confirm there are none left.
- [ ] Unused optional sections deleted (photos, reviews)
- [ ] `--accent` / `--accent-dark` set
- [ ] Images resized to WebP, each under 150 KB
- [ ] Tally form embedded and tested: a submission reaches the owner's notification
- [ ] WhatsApp buttons open the right number with the prefilled message
- [ ] Privacy notice names the correct email; legal name shown in the footer
- [ ] Domain registered in the client's name; DNS pointed; SSL active
- [ ] Site added to Care monitoring (if the client joins Care)
- [ ] Owner has opened the live site on their own phone ✅
