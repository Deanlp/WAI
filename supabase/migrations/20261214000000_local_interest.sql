-- =====================================================================
-- Pinelands Local founding-member interest (/local/join), TEST SECTION.
-- Written only by the server (service role) from the public form.
-- RLS is on with NO policies, so the anon/authenticated roles can't read
-- or write this table directly (same pattern as receptionist_waitlist).
--
-- POPIA: collect only the fields on the form (s10 minimality). The
-- consent box is unticked by default and consent_at records when the
-- person agreed to be contacted by WhatsApp about their reservation
-- (s11(1)(a), s69). Re-joining with the same mobile updates the row.
--
-- Applied to the live project on 15 Dec 2026.
-- =====================================================================

create table if not exists public.local_interest (
  id             uuid primary key default gen_random_uuid(),
  business_name  text not null check (char_length(business_name) between 2 and 120),
  full_name      text not null check (char_length(full_name) between 2 and 100),
  mobile         text not null unique check (mobile ~ '^\+27[0-9]{9}$'),
  email          text check (char_length(email) <= 254 and email = lower(email)),
  category       text not null check (category in ('trade', 'beauty', 'learning', 'pets', 'food', 'other')),
  suburb         text not null check (suburb in ('pinelands', 'thornton', 'other')),
  plan_interest  text not null default 'not_sure'
                 check (plan_interest in ('not_sure', 'listing', 'starter', 'pro', 'plus')),
  message        text check (char_length(message) <= 1000),
  consent_at     timestamptz not null default now(),
  status         text not null default 'new'
                 check (status in ('new', 'contacted', 'founding_member', 'not_interested', 'removed')),
  notes          text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists local_interest_created_idx on public.local_interest (created_at desc);

create trigger local_interest_set_updated_at
  before update on public.local_interest
  for each row execute function public.set_updated_at();

alter table public.local_interest enable row level security;
-- No policies on purpose: service role only.

-- The project doesn't grant API roles access to new tables automatically,
-- so the server needs this explicitly (same as kits / kit_purchases).
-- anon and authenticated get no grants at all.
grant all on public.local_interest to service_role;
