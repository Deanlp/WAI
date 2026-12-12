-- =====================================================================
-- Business kits (/kits): ready-made SOP packs sold as digital downloads
-- on the Future Forward Skills side.
--
-- * kits            : the catalogue. Public can read it (the pages are
--                     public). on_sale = false hides the Buy button, so
--                     a kit can be listed as "coming soon" before its
--                     file, price and terms are final.
-- * kit_purchases   : who owns which kit. Written only by the server
--                     (service role) when PayFast confirms payment.
--                     Buyers can read their own rows (dashboard).
-- * orders          : now holds either a course or a kit, never both.
--
-- Files live in the existing private bucket course-assets under kits/
-- and are only served through a short-lived signed URL after the
-- purchase is checked (app/api/kits/[slug]/download/route.ts).
--
-- Prices below are ESTIMATES from the draft plan (12 Dec 2026). Every
-- kit starts with on_sale = false. Nothing can be bought until Dean sets
-- final prices and switches a kit on.
-- =====================================================================

create table if not exists public.kits (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title       text not null check (char_length(title) between 2 and 120),
  price_zar   integer not null check (price_zar > 0),
  on_sale     boolean not null default false,
  file_path   text check (file_path ~ '^kits/[A-Za-z0-9._/-]+$'),
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger kits_set_updated_at
  before update on public.kits
  for each row execute function public.set_updated_at();

create table if not exists public.kit_purchases (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  kit_id        uuid not null references public.kits (id) on delete restrict,
  order_id      text,            -- MAI-YYYYMMDD-XXXX, for the audit trail
  amount_zar    integer not null check (amount_zar >= 0),
  purchased_at  timestamptz not null default now(),
  unique (user_id, kit_id)
);

create index if not exists kit_purchases_user_idx on public.kit_purchases (user_id);

-- ---------------------------------------------------------------------
-- orders: a row is for a course OR a kit.
-- ---------------------------------------------------------------------
alter table public.orders alter column course_id drop not null;
alter table public.orders
  add column if not exists kit_id uuid references public.kits (id) on delete restrict;
alter table public.orders
  add constraint orders_one_product_chk check (num_nonnulls(course_id, kit_id) = 1);

create index if not exists orders_kit_idx on public.orders (kit_id);

-- ---------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------
alter table public.kits          enable row level security;
alter table public.kit_purchases enable row level security;

create policy "kits_select_all" on public.kits
  for select to anon, authenticated using (true);

create policy "kit_purchases_select_own" on public.kit_purchases
  for select to authenticated using (user_id = auth.uid());

grant select on public.kits to anon, authenticated;
grant select on public.kit_purchases to authenticated;
grant all on public.kits, public.kit_purchases to service_role;

-- ---------------------------------------------------------------------
-- Seed: five kits, all off sale. Prices are estimates for Dean to confirm.
-- ---------------------------------------------------------------------
insert into public.kits (slug, title, price_zar, on_sale, file_path, sort_order) values
  ('start-here',       'Start here: register and get online',        149, false, 'kits/start-here.pdf',       10),
  ('short-let-host',   'Short-let Host SOP Pack',                    590, false, 'kits/short-let-host.zip',   20),
  ('cleaning',         'Cleaning Business SOP Pack',                 590, false, 'kits/cleaning.zip',         40),
  ('home-baker',       'Home Baker and Caterer SOP Pack',            690, false, 'kits/home-baker.zip',       50),
  ('tutor',            'Tutor and Tutoring Centre SOP Pack',         390, false, 'kits/tutor.zip',            60)
on conflict (slug) do nothing;
