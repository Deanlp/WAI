-- =====================================================================
-- MAI Academy – initial schema
-- Tables, indexes, triggers, helper functions, RLS policies and storage.
--
-- Run with the Supabase CLI (`supabase db push`) or paste into the
-- Supabase SQL editor. Then run supabase/seed.sql to load the courses.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Shared: updated_at trigger
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  email       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep profiles.email in sync when a user changes their email address.
create or replace function public.handle_user_email_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles set email = new.email where id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_changed on auth.users;
create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row execute function public.handle_user_email_change();

-- ---------------------------------------------------------------------
-- courses
-- ---------------------------------------------------------------------
create table if not exists public.courses (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  title            text not null,
  subtitle         text,
  description      text not null default '',
  overview_html    text,              -- course welcome/overview block (verbatim from course HTML)
  outcome          text,
  duration_label   text,              -- e.g. "30 – 60 minutes"
  price_zar        integer not null default 0 check (price_zar >= 0),
  is_free          boolean not null default false,
  "order"          integer not null default 0,
  cover_image_url  text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint courses_free_price_check check ((is_free and price_zar = 0) or (not is_free and price_zar > 0))
);

create trigger courses_set_updated_at
  before update on public.courses
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- lessons
-- ---------------------------------------------------------------------
create table if not exists public.lessons (
  id                uuid primary key default gen_random_uuid(),
  course_id         uuid not null references public.courses (id) on delete cascade,
  slug              text not null,
  title             text not null,
  summary           text,             -- short public preview shown on the course outline
  content_html      text not null,    -- full self-paced lesson content (gated)
  video_url         text,             -- YouTube URL, full MP4 URL, or a Storage path like "videos/L1.mp4"
  video_type        text check (video_type in ('youtube', 'mp4')),
  "order"           integer not null,
  duration_minutes  integer,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (course_id, slug),
  unique (course_id, "order")
);

create index if not exists lessons_course_order_idx on public.lessons (course_id, "order");

create trigger lessons_set_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- enrollments
-- ---------------------------------------------------------------------
create table if not exists public.enrollments (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users (id) on delete cascade,
  course_id          uuid not null references public.courses (id) on delete restrict,
  status             text not null default 'active' check (status in ('active', 'cancelled')),
  source             text not null check (source in ('free', 'payfast')),
  payment_reference  text,
  paid_at            timestamptz,
  amount_zar         integer not null default 0,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  unique (user_id, course_id)
);

create index if not exists enrollments_user_idx on public.enrollments (user_id);

create trigger enrollments_set_updated_at
  before update on public.enrollments
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- orders (payment audit trail)
-- user_id is SET NULL on account deletion so financial records survive
-- (SARS: keep records for 5 years – Tax Administration Act s29).
-- ---------------------------------------------------------------------
create table if not exists public.orders (
  id                  uuid primary key default gen_random_uuid(),
  order_id            text not null unique check (order_id ~ '^MAI-[0-9]{8}-[0-9]{4}$'),
  user_id             uuid references auth.users (id) on delete set null,
  course_id           uuid not null references public.courses (id) on delete restrict,
  amount_zar          integer not null check (amount_zar > 0),
  status              text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled')),
  payfast_payment_id  text,
  payfast_signature   text,
  raw_payload         jsonb,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists orders_user_idx on public.orders (user_id);

create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- user_progress
-- ---------------------------------------------------------------------
create table if not exists public.user_progress (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  course_id     uuid not null references public.courses (id) on delete cascade,
  lesson_id     uuid not null references public.lessons (id) on delete cascade,
  completed_at  timestamptz not null default now(),
  created_at    timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create index if not exists user_progress_user_course_idx on public.user_progress (user_id, course_id);

-- ---------------------------------------------------------------------
-- Access helper: can the current user read this course's lessons?
-- SECURITY DEFINER so it can be used inside RLS policies without
-- recursive policy evaluation.
-- ---------------------------------------------------------------------
create or replace function public.has_course_access(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select auth.uid() is not null
     and (
       exists (select 1 from public.courses c where c.id = p_course_id and c.is_free)
       or exists (
         select 1 from public.enrollments e
         where e.course_id = p_course_id
           and e.user_id = auth.uid()
           and e.status = 'active'
       )
     );
$$;

revoke all on function public.has_course_access(uuid) from public;
grant execute on function public.has_course_access(uuid) to authenticated;

-- Free-course self-enrolment (idempotent). Only works for is_free courses,
-- only for the calling user. Paid enrolments are written by the service
-- role from the Payfast ITN handler.
create or replace function public.enrol_in_free_course(p_course_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Not authenticated' using errcode = '28000';
  end if;

  if not exists (select 1 from public.courses where id = p_course_id and is_free) then
    raise exception 'Course is not free' using errcode = '42501';
  end if;

  insert into public.enrollments (user_id, course_id, status, source, amount_zar)
  values (auth.uid(), p_course_id, 'active', 'free', 0)
  on conflict (user_id, course_id) do nothing;
end;
$$;

revoke all on function public.enrol_in_free_course(uuid) from public;
grant execute on function public.enrol_in_free_course(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- Public lesson outline (no content_html). Views run with the owner's
-- privileges, so this exposes ONLY these columns to anonymous visitors
-- while the lessons table itself stays gated by RLS.
-- ---------------------------------------------------------------------
create or replace view public.lesson_outlines as
  select l.id, l.course_id, l.slug, l.title, l.summary, l."order",
         l.duration_minutes, (l.video_url is not null) as has_video
  from public.lessons l;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles       enable row level security;
alter table public.courses        enable row level security;
alter table public.lessons        enable row level security;
alter table public.enrollments    enable row level security;
alter table public.orders         enable row level security;
alter table public.user_progress  enable row level security;

-- profiles: own row only
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- courses: public catalogue
create policy "courses_public_read" on public.courses
  for select to anon, authenticated using (true);

-- lessons: full content only for users with access (free course = any
-- logged-in user; paid course = active enrolment). Outlines are public
-- through the lesson_outlines view.
create policy "lessons_read_with_access" on public.lessons
  for select to authenticated using (public.has_course_access(course_id));

-- enrollments: read own; writes via service role / enrol_in_free_course()
create policy "enrollments_select_own" on public.enrollments
  for select to authenticated using (user_id = auth.uid());

-- orders: read own; writes via service role (server actions + ITN)
create policy "orders_select_own" on public.orders
  for select to authenticated using (user_id = auth.uid());

-- user_progress: own rows; inserts must be for a lesson in a course the
-- user can access, and the course_id must match the lesson's course.
create policy "progress_select_own" on public.user_progress
  for select to authenticated using (user_id = auth.uid());

create policy "progress_insert_own" on public.user_progress
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and public.has_course_access(course_id)
    and exists (select 1 from public.lessons l where l.id = lesson_id and l.course_id = user_progress.course_id)
  );

create policy "progress_update_own" on public.user_progress
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and public.has_course_access(course_id));

-- ---------------------------------------------------------------------
-- Grants (Supabase grants these by default; repeated here so the
-- intent is explicit and the migration works on a plain Postgres).
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.courses to anon, authenticated;
grant select on public.lesson_outlines to anon, authenticated;
grant select on public.lessons to authenticated;
revoke select on public.lessons from anon;
grant select, update on public.profiles to authenticated;
grant select on public.enrollments to authenticated;
grant select on public.orders to authenticated;
grant select, insert, update on public.user_progress to authenticated;

-- The service role (server-side only: checkout + Payfast ITN + Storage signing)
-- bypasses RLS but still needs table privileges. Granted explicitly so the
-- schema works even if "Grant API access to new tables automatically" was
-- left unticked when the Supabase project was created.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant execute on function public.has_course_access(uuid) to service_role;
grant execute on function public.enrol_in_free_course(uuid) to service_role;

-- =====================================================================
-- Storage: private bucket for blueprints (blueprints/*.json), videos
-- (videos/*.mp4) and images. Files are served through the app via
-- short-lived signed URLs after an access check.
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('course-assets', 'course-assets', false)
on conflict (id) do nothing;
