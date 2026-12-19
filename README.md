# withAI

The website for withAI, which builds websites, enquiry systems and automations for small South African service businesses (**withAI Studio**, `/studio`, the main business) and teaches owners who'd rather do it themselves (**withAI Skills**, `/`: mobile-first, text-first and data-friendly courses, workshops and Setup Days). Brand rules: [`docs/brand/BRAND-GUIDE.md`](docs/brand/BRAND-GUIDE.md); names and colours: `lib/brand.ts`; marketing context: `.agents/product-marketing.md`.

> **Old names in technical places.** The project was called MAI Academy. The Cloudflare Worker is still named `mai-academy` (`wrangler.jsonc`) and order IDs still start with `MAI-` (a database check enforces it). Both are left as they are on purpose: renaming the Worker creates a new one, and changing the prefix needs a migration.

The app is built with Next.js 15 (App Router), Supabase (Auth, Postgres with RLS, Storage) and Payfast hosted checkout, and deployed to **Cloudflare Workers** via [OpenNext](https://opennext.js.org/cloudflare).

> **Why Next.js 15, not 14?** The Cloudflare adapter (`@opennextjs/cloudflare`) only supports Next.js ≥ 15.5. The older `next-on-pages` adapter that supported 14 is deprecated, and it forces the Edge runtime, which breaks the Payfast MD5 signature code.

withAI Skills courses (seeded by `supabase/seed.sql`):

| Course | Slug | Price | Lessons |
|---|---|---|---|
| Get 1 Lead This Week | `get-1-lead-this-week` | Free | 5 |
| Get More Leads with AI | `get-more-leads-with-ai` | R699 | 6 |
| Automate & Save Hours | `automate-and-save-hours` | R999 | 6 |
| AI for WhatsApp Business | `ai-for-whatsapp-business` | R699 | 6 |
| AI for Quotes & Proposals | `ai-for-quotes-and-proposals` | R799 | 6 |
| AI for Google Business Profile | `ai-for-google-business-profile` | R499 | 5 |
| AI Reviews & Reputation | `ai-reviews-and-reputation` | R499 | 4 |
| AI for Follow-ups that Get Paid | `ai-for-follow-ups-that-get-paid` | R549 | 5 |
| AI for Salons & Beauticians | `ai-for-salons-and-beauticians` | R549 | 5 |
| AI for Plumbers & Electricians | `ai-for-plumbers-and-electricians` | R599 | 5 |
| AI for Tutors & Education | `ai-for-tutors-and-education` | R499 | 5 |
| AI on a Data Budget | `ai-on-a-data-budget` | Free | 5 |
| AI for Your CV & Job Hunt | `ai-for-your-cv-and-job-hunt` | R449 | 5 |
| Create & Sell Digital Products with AI | `create-and-sell-digital-products-with-ai` | R699 | 5 |
| Write Better WhatsApp Messages with AI | `ai-for-whatsapp-messages` | R399 | 6 |
| AI for Spaza Shops & Micro Businesses | `ai-for-spaza-shops-and-micro-businesses` | Free | 4 |

---

## 1. Setup (about 20 minutes)

### 1.1 Supabase
1. Create a project at [supabase.com](https://supabase.com). If you have a choice, pick a region close to SA and note it for your privacy policy (POPIA s72 cross-border transfers).
2. Open **SQL Editor** and run, in order:
   - `supabase/migrations/20261202000000_init_schema.sql` (tables, RLS, triggers, storage bucket)
   - `supabase/seed.sql` (all 16 courses and 83 lessons with their full content)
3. Go to **Authentication → URL Configuration**:
   - Site URL: `https://your-domain.co.za`
   - Redirect URLs: `https://your-domain.co.za/auth/callback**` and `http://localhost:3000/auth/callback**`
4. Optional, but better on phones: under **Authentication → Email Templates**, switch the links to the token-hash flow (see `app/auth/confirm/route.ts`). With this flow, a user can sign up on one device and confirm on another.
5. Under **Authentication → SMTP**, set up custom SMTP (for example Resend or Brevo) before launch. Supabase's built-in email is rate-limited to a handful of emails per hour.

### 1.2 Environment (local development)
```bash
cp .env.example .env.local
```
Fill in the Supabase URL, anon key, service-role key and the Payfast values. The sandbox values are already filled in.

### 1.3 Install, upload blueprints, run
```bash
npm install
```
```bash
node --env-file=.env.local scripts/upload-blueprints.mjs
```
```bash
npm run dev
```
The blueprints go to `course-assets/blueprints/` in Storage. If they haven't been uploaded yet, the download route serves the bundled copies.

### 1.4 Before going live: fill in `lib/site-config.ts`
Fill in the legal entity, registration number, address, Information Officer and email addresses. ECTA s43 and POPIA require these, and the footer, Terms and Privacy Policy pull from this file.

---

## 2. Deploy to Cloudflare Workers

### 2.1 First deploy from your machine
```bash
npx wrangler login
```
Create a `.env` file with the **build-time** values. They are baked into the JavaScript bundle at build, so they must be correct *before* you build:
```bash
NEXT_PUBLIC_APP_URL=https://your-domain.co.za
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
Add the **runtime secrets** (each command prompts for the value):
```bash
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
```
```bash
npx wrangler secret put PAYFAST_MERCHANT_KEY
```
```bash
npx wrangler secret put PAYFAST_PASSPHRASE
```
Then build and deploy:
```bash
npm run deploy
```
In the dashboard (**Workers & Pages → mai-academy → Settings → Variables and Secrets**), add the plain variables `PAYFAST_MERCHANT_ID` and `PAYFAST_URL`, plus the three `NEXT_PUBLIC_*` values again. `wrangler.jsonc` has `keep_vars: true`, so later deploys won't wipe them.

### 2.2 Custom domain
Go to **Workers & Pages → mai-academy → Settings → Domains & Routes → Add → Custom domain** and enter `your-domain.co.za`. The domain's DNS must be on Cloudflare.

### 2.3 Automatic deploys from GitHub (optional)
Go to **Workers & Pages → mai-academy → Settings → Build** and connect the repo:
- Build command: `npm run build` (runs the OpenNext Cloudflare build; `npx opennextjs-cloudflare build` is equivalent)
- Deploy command: `npx opennextjs-cloudflare deploy`
- **Build variables:** the three `NEXT_PUBLIC_*` values (runtime variables are *not* visible during the build).

### 2.4 Cloudflare settings that break this app ⚠️
| Setting | Where | Do this | Why |
|---|---|---|---|
| WAF / Bot Fight Mode / Super Bot Fight Mode | Security | Add a **WAF custom rule → Skip** for `URI Path equals /api/payfast/notify` | Otherwise Payfast's server-to-server notification gets a challenge page, and **customers pay but never get access** |
| Rocket Loader | Speed → Optimization | **Off** | Rewrites script tags and breaks React hydration |
| Email Address Obfuscation | Scrape Shield | Off (or accept that `mailto:` links get rewritten) | Can cause hydration mismatches |
| Cache rules | Caching | Don't add "Cache Everything" | Pages are per-user. Caching them would show one learner's dashboard to another |
| SSL/TLS mode | SSL/TLS | Full (strict) | |

### 2.5 Preview in the Workers runtime locally
```bash
cp .dev.vars.example .dev.vars
```
```bash
npm run preview
```
`npm run dev` (plain Next.js) is still the fastest way to develop day to day.

---

## 3. How payments work
```
Buy now → /checkout/[slug] → server action creates a PENDING order (MAI-YYYYMMDD-XXXX)
       → signed form POSTs to Payfast → customer pays
       → Payfast POSTs the ITN to /api/payfast/notify
            ✓ signature  ✓ Payfast IP  ✓ merchant_id  ✓ amount  ✓ /eng/query/validate
            → order = paid, enrollment = active (idempotent)
       → customer returns to /checkout/success?order=… (polls until the ITN has landed)
```
- The return URL is **never** treated as proof of payment. Only a verified ITN grants access.
- The price is always read from the database and never comes from the browser.
- Every ITN payload is stored in `orders.raw_payload` for audit.
- The Payfast source-IP check uses `CF-Connecting-IP` on Cloudflare, Payfast's published IP ranges, and live DNS-over-HTTPS lookups of Payfast's hostnames (`node:dns` isn't fully available on Workers).
- Payfast only processes ZAR, so no `currency` field is sent. Payfast doesn't support one, and an unknown field would break the signature.

### Demo payments (no money, for testing interest and the flow)
Set the runtime variable `PAYMENT_MODE=demo` (Cloudflare: **Settings → Variables and Secrets**, type *Text*). `SUPABASE_SERVICE_ROLE_KEY` is still required, because orders are written server-side. Payfast settings are not needed.

```
Buy now → /checkout/[slug] → pending order (MAI-YYYYMMDD-XXXX), exactly as live
       → /checkout/demo-pay?order=…  "Confirm your order" (no card details)
       → Complete order → same fulfilment code as a verified ITN → order = paid, enrolment = active
       → /checkout/success?order=…
```
- Orders and enrolments look like real ones, so you can count interest per course from `orders`. Demo rows have `orders.raw_payload->>'demo' = 'true'` and `enrollments.payment_reference` starting with `DEMO-`.
- ⚠️ While demo mode is on, anyone can unlock the paid courses for free. Delete `PAYMENT_MODE` (or set it to `payfast`) before going live, and decide whether to keep or cancel the demo enrolments.
- `/checkout/demo-pay` returns 404 when demo mode is off.

### Testing payments locally
Payfast cannot reach `localhost`, so there are two options:

**A. Simulated ITN (fastest)**
1. In `.env.local`, set `PAYFAST_ITN_SKIP_REMOTE_CHECKS=true`. This only works in development.
2. Click **Buy now** and note the order number. You can close the Payfast sandbox tab.
3. Send a simulated ITN:
   ```bash
   node --env-file=.env.local scripts/mock-itn.mjs MAI-20261202-1234 699.00
   ```
4. Open `/checkout/success?order=MAI-20261202-1234`. You are now enrolled.

**B. Real sandbox ITN**
Run a tunnel such as ngrok, set `PAYFAST_NOTIFY_URL=https://<tunnel>/api/payfast/notify`, then pay in the sandbox with its test wallet.

---

### Business kits (/kits)

Ready-made SOP packs sold as digital downloads on the Skills side. Same PayFast checkout, ITN and demo mode as courses; an order now holds a course **or** a kit (`orders_one_product_chk`).

Before a kit can be bought:

1. Apply `supabase/migrations/20261213000000_business_kits.sql` (adds `kits`, `kit_purchases`, `orders.kit_id`; seeds five kits **off sale** at estimate prices).
2. Upload each kit's file to the private `course-assets` bucket at the `file_path` in the `kits` table (e.g. `kits/tutor.zip`).
3. Check the kit's page copy in `lib/kits.ts` lists exactly what is in that file (CPA s41).
4. Set the final price, then `update public.kits set on_sale = true where slug = '...'`.
5. Have the Terms "Business kits" section and section 5 checked (marked `LAWYER CHECK` in `app/(marketing)/terms/page.tsx`).

Buyers download from Dashboard → My kits via `/api/kits/<slug>/download`, which checks `kit_purchases` and redirects to a 5-minute signed URL.

## 4. Access control
| Who | Course pages | Free lessons | Paid lessons | Progress / orders |
|---|---|---|---|---|
| Visitor | ✓ (outline + lesson 1 summary) | → /login | → /login | – |
| Logged in | ✓ | ✓ (auto-enrolled on first visit) | → /checkout | own rows only |
| Enrolled | ✓ | ✓ | ✓ | own rows only |

Access is enforced at three layers: middleware (clean redirects), server components (before any content is fetched) and **Postgres RLS**. The `lessons` table cannot be read by `anon` at all. The public `lesson_outlines` view exposes titles and summaries only, never `content_html`.

---

## 5. Tests
```bash
npm test
```
Runs the Payfast signature, ITN and order-ID unit tests.
```bash
npm run typecheck && npm run lint
```
For the RLS policy tests, apply the migration and seed to any Postgres that has Supabase's `auth` schema (for example `supabase start`), then run:
```bash
psql "$DATABASE_URL" -f tests/rls.sql
```

---

## 6. Editing course content
Lesson HTML lives in `content/courses/<slug>/*.html` and the metadata in `content/catalog.json`. After editing, regenerate the seed and re-run it (it upserts, so it is safe to re-run):
```bash
npm run seed:generate
```
When you add a blueprint, put the JSON in `content/blueprints/`, list it under `blueprints` in `catalog.json` (with the course it belongs to), and import it into the `BUNDLED` map in `app/api/blueprints/[file]/route.ts` so the fallback download works before it's uploaded to Storage.

To add a video to a lesson, set `lessons.video_url` to a YouTube URL (with `video_type = 'youtube'`) or a Storage path such as `videos/L1_pick_your_lead.mp4` (with `video_type = 'mp4'`). Videos never autoplay and only load when the learner taps **Play video**.

## 7. Project structure
```
app/
  (marketing)/  page.tsx (home), privacy-policy, terms
  (auth)/       login, signup, reset-password, actions.ts (sign out)
  (dashboard)/  dashboard, account
  (courses)/    courses, courses/[courseSlug], …/lessons/[lessonSlug], actions.ts (mark complete)
  (checkout)/   checkout/[courseSlug], success, cancel, actions.ts (create order)
  api/payfast/notify   Payfast ITN webhook
  api/blueprints/[file] gated blueprint downloads
  auth/callback, auth/confirm   Supabase email-link handlers
components/ ui (shadcn), course, lesson, layout, checkout, auth
content/    catalog.json, course lesson HTML, blueprint JSON
lib/        supabase/ (client, server, admin, middleware, types), payfast/, courses/, validation, site-config
supabase/   migrations/, seed.sql
scripts/    generate-seed, upload-blueprints, mock-itn
tests/      payfast-signature.test.ts, rls.sql
```
