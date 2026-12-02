# MAI Academy

A mobile-first, text-first and data-friendly AI learning platform for South African small business owners. Built with Next.js 14 (App Router), Supabase (Auth, Postgres with RLS, Storage) and Payfast hosted checkout.

| Course | Slug | Price | Lessons |
|---|---|---|---|
| Get 1 Lead This Week | `get-1-lead-this-week` | Free | 5 |
| Get More Leads with AI | `get-more-leads-with-ai` | R699 | 6 |
| Automate & Save Hours | `automate-and-save-hours` | R999 | 6 |

---

## 1. Setup (about 20 minutes)

### 1.1 Supabase
1. Create a project at [supabase.com](https://supabase.com). If you have a choice, pick a region close to SA and note it for your privacy policy (POPIA s72 cross-border transfers).
2. Open **SQL Editor** and run, in order:
   - `supabase/migrations/20261202000000_init_schema.sql` (tables, RLS, triggers, storage bucket)
   - `supabase/seed.sql` (the 3 courses and 17 lessons with their full content)
3. Go to **Authentication → URL Configuration**:
   - Site URL: `https://your-domain.co.za`
   - Redirect URLs: `https://your-domain.co.za/auth/callback**` and `http://localhost:3000/auth/callback**`
4. Optional, but better on phones: under **Authentication → Email Templates**, switch the links to the token-hash flow (see `app/auth/confirm/route.ts`). With this flow, a user can sign up on one device and confirm on another.
5. Under **Authentication → SMTP**, set up custom SMTP (for example Resend or Brevo) before launch. Supabase's built-in email is rate-limited to a handful of emails per hour.

### 1.2 Environment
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

## 2. Deploy to Vercel
1. Push the repo, then import it in Vercel.
2. Add every variable from `.env.example`. Set `NEXT_PUBLIC_APP_URL` to your production URL and leave `PAYFAST_ITN_SKIP_REMOTE_CHECKS` unset.
3. Switch Payfast to live: set `PAYFAST_URL=https://www.payfast.co.za/eng/process` and use your live merchant ID, key and passphrase.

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
- Payfast only processes ZAR, so no `currency` field is sent. Payfast doesn't support one, and an unknown field would break the signature.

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
