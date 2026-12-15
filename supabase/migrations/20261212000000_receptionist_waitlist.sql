-- =====================================================================
-- AI receptionist waitlist (/studio/ai-receptionist, "coming soon")
-- Written only by the server (service role) from the public form.
-- RLS is on with NO policies, so the anon/authenticated roles can't read
-- or write these tables directly (same pattern as studio_enquiries).
--
-- POPIA: collect only the fields on the form (s10 minimality). The
-- consent box is unticked by default and consent_at records when the
-- person agreed to be contacted about the launch (s11(1)(a), s69).
-- Email is stored lower-case and is unique, so re-joining updates the
-- existing row instead of making a duplicate.
-- =====================================================================

create table if not exists public.receptionist_waitlist (
  id             uuid primary key default gen_random_uuid(),
  full_name      text not null check (char_length(full_name) between 2 and 100),
  business_name  text not null check (char_length(business_name) between 2 and 120),
  trade          text not null
                 check (trade in ('plumber', 'electrician', 'appliance_repair', 'handyman', 'pest_control', 'cleaning', 'other')),
  trade_other    text check (char_length(trade_other) <= 80),
  area           text not null check (char_length(area) between 2 and 120),
  email          text not null unique check (char_length(email) <= 254 and email = lower(email)),
  mobile         text not null check (mobile ~ '^\+27[0-9]{9}$'),
  missed_calls   text not null check (missed_calls in ('0-5', '6-15', '16+', 'not_sure')),
  wants          text check (char_length(wants) <= 1000),
  consent_at     timestamptz not null default now(),
  status         text not null default 'waiting'
                 check (status in ('waiting', 'invited', 'onboarded', 'not_interested', 'removed')),
  notes          text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint receptionist_waitlist_trade_other_chk
    check (trade <> 'other' or char_length(coalesce(trade_other, '')) >= 2)
);

create index if not exists receptionist_waitlist_created_idx on public.receptionist_waitlist (created_at desc);
create index if not exists receptionist_waitlist_trade_idx on public.receptionist_waitlist (trade);

create trigger receptionist_waitlist_set_updated_at
  before update on public.receptionist_waitlist
  for each row execute function public.set_updated_at();

alter table public.receptionist_waitlist enable row level security;
-- No policies on purpose: service role only.

-- ---------------------------------------------------------------------
-- First-party counts for the page: views, "Join the waitlist" clicks and
-- form submissions. No cookies, no IP address, no user agent and no
-- personal data: just what happened and when.
-- ---------------------------------------------------------------------

create table if not exists public.receptionist_events (
  id          bigint generated always as identity primary key,
  kind        text not null check (kind in ('page_view', 'cta_click', 'submit')),
  source      text check (char_length(source) <= 40),   -- which button, e.g. 'hero', 'footer'
  created_at  timestamptz not null default now()
);

create index if not exists receptionist_events_kind_idx on public.receptionist_events (kind, created_at desc);

alter table public.receptionist_events enable row level security;
-- No policies on purpose: service role only.

-- The project doesn't grant API roles access to new tables automatically,
-- so the server needs this explicitly (applied live on 15 Dec 2026).
grant all on public.receptionist_waitlist to service_role;
grant all on public.receptionist_events to service_role;
