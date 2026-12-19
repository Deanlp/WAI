-- =====================================================================
-- Studio enquiries: the "Book a call" form on /studio/book-a-call
-- Written only by the server (service role) from the public form.
-- RLS is on with NO policies, so the anon/authenticated roles can't read
-- or write the table directly (same pattern as event_registrations).
--
-- Applied to the WAI Supabase project on 11 Dec 2026 (Dean's go-ahead).
--
-- POPIA: collect only what's needed to reply and set up the call
-- (s10 minimality; processing is needed to act on the person's own
-- request, s11(1)(b)). No marketing consent is collected here: only email
-- Studio offers to people who opted in separately (POPIA s69, see FF-L4).
-- =====================================================================

create table if not exists public.studio_enquiries (
  id             uuid primary key default gen_random_uuid(),
  full_name      text not null check (char_length(full_name) between 2 and 100),
  email          text not null check (char_length(email) <= 254),
  whatsapp       text not null check (whatsapp ~ '^\+27[0-9]{9}$'),
  business_name  text check (char_length(business_name) <= 120),
  needs          text[] not null default '{}'
                 check (
                   cardinality(needs) between 1 and 5
                   and needs <@ array['website', 'automation', 'software', 'marketing', 'not_sure']::text[]
                 ),
  message        text check (char_length(message) <= 1000),
  heard_from     text not null
                 check (heard_from in ('free_course', 'paid_course', 'workshop', 'setup_day', 'google', 'referral', 'other')),
  status         text not null default 'new'
                 check (status in ('new', 'contacted', 'call_booked', 'quoted', 'won', 'lost', 'closed')),
  notes          text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists studio_enquiries_created_idx on public.studio_enquiries (created_at desc);
create index if not exists studio_enquiries_status_idx on public.studio_enquiries (status);

create trigger studio_enquiries_set_updated_at
  before update on public.studio_enquiries
  for each row execute function public.set_updated_at();

alter table public.studio_enquiries enable row level security;
-- No policies on purpose: service role only.

-- The project doesn't grant API roles access to new tables automatically,
-- so the server needs this explicitly (applied live on 15 Dec 2026).
grant all on public.studio_enquiries to service_role;
