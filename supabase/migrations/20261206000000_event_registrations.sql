-- =====================================================================
-- Event registrations: free live workshop + in-person Setup Day
-- Written only by the server (service role) from the public sign-up
-- forms. RLS is on with NO policies, so the anon/authenticated roles
-- can't read or write the table directly.
-- POPIA: collect only what's needed to run the event and follow up.
-- marketing_opt_in records separate, unticked consent (POPIA s69).
-- =====================================================================

create table if not exists public.event_registrations (
  id                uuid primary key default gen_random_uuid(),
  event_type        text not null check (event_type in ('workshop', 'setup_day')),
  event_start       timestamptz,                 -- null = "tell me about the next date"
  full_name         text not null check (char_length(full_name) between 2 and 100),
  email             text not null check (char_length(email) <= 254),
  whatsapp          text not null check (whatsapp ~ '^\+27[0-9]{9}$'),
  business_name     text check (char_length(business_name) <= 120),
  business_type     text check (char_length(business_type) <= 120),
  area              text check (char_length(area) <= 120),
  privacy_ack_at    timestamptz not null default now(),
  marketing_opt_in  boolean not null default false,
  status            text not null default 'registered'
                    check (status in ('registered', 'payment_link_sent', 'paid', 'attended', 'no_show', 'cancelled')),
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- One registration per person per event date (re-submitting just updates it).
create unique index if not exists event_registrations_unique_idx
  on public.event_registrations (event_type, coalesce(event_start, 'epoch'::timestamptz), email);

create index if not exists event_registrations_event_idx on public.event_registrations (event_type, event_start);

create trigger event_registrations_set_updated_at
  before update on public.event_registrations
  for each row execute function public.set_updated_at();

alter table public.event_registrations enable row level security;
-- No policies on purpose: service role only.

-- The project doesn't grant API roles access to new tables automatically,
-- so the server needs this explicitly (applied live on 15 Dec 2026).
grant all on public.event_registrations to service_role;
