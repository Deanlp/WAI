-- RLS smoke test. Run against a database with the migration + seed applied
-- (see README "Testing RLS locally"). Every check raises on failure.
\set ON_ERROR_STOP 1
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'alice@example.co.za', '{"full_name":"Alice"}'),
  ('22222222-2222-2222-2222-222222222222', 'bob@example.co.za', '{"full_name":"Bob"}');

do $$ begin
  if (select count(*) from public.profiles) <> 2 then raise exception 'profile trigger failed'; end if;
end $$;

-- Bob paid for course 2 (written as service role / owner)
insert into public.enrollments (user_id, course_id, status, source, amount_zar, paid_at)
select '22222222-2222-2222-2222-222222222222', id, 'active', 'payfast', 699, now() from public.courses where slug = 'get-more-leads-with-ai';
insert into public.orders (order_id, user_id, course_id, amount_zar, status)
select 'MAI-20261202-1234', '22222222-2222-2222-2222-222222222222', id, 699, 'paid' from public.courses where slug = 'get-more-leads-with-ai';

-- ---- anonymous visitor ----
set local role anon;
select set_config('request.jwt.claim.sub', '', true);
do $$ begin
  if (select count(*) from public.courses) <> 17 then raise exception 'anon cannot list courses'; end if;
  if (select count(*) from public.lesson_outlines) <> 89 then raise exception 'anon cannot read outlines'; end if;
end $$;
do $$ begin
  perform 1 from public.lessons;
  raise exception 'anon could select lessons';
exception when insufficient_privilege then null;
end $$;

-- ---- Alice (logged in, no purchases) ----
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', true);
do $$ begin
  if (select count(*) from public.lessons) <> 14 then raise exception 'Alice should see only the 14 free lessons (3 free courses), saw %', (select count(*) from public.lessons); end if;
  if (select count(*) from public.profiles) <> 1 then raise exception 'Alice sees other profiles'; end if;
  if (select count(*) from public.enrollments) <> 0 then raise exception 'Alice sees Bob''s enrollments'; end if;
  if (select count(*) from public.orders) <> 0 then raise exception 'Alice sees Bob''s orders'; end if;
  if public.has_course_access((select id from public.courses where slug = 'get-more-leads-with-ai')) then raise exception 'Alice has paid access'; end if;
end $$;

-- Alice can self-enrol in the free course (twice = idempotent) but not a paid one
select public.enrol_in_free_course((select id from public.courses where slug = 'get-1-lead-this-week'));
select public.enrol_in_free_course((select id from public.courses where slug = 'get-1-lead-this-week'));
do $$ begin
  perform public.enrol_in_free_course((select id from public.courses where slug = 'automate-and-save-hours'));
  raise exception 'Alice enrolled in a paid course for free';
exception when insufficient_privilege then null;
end $$;

-- Alice marks a free lesson complete; duplicate is ignored
insert into public.user_progress (user_id, course_id, lesson_id)
select auth.uid(), l.course_id, l.id from public.lessons l where l.slug = 'pick-the-lead-you-can-actually-get'
on conflict (user_id, lesson_id) do nothing;
insert into public.user_progress (user_id, course_id, lesson_id)
select auth.uid(), l.course_id, l.id from public.lessons l where l.slug = 'pick-the-lead-you-can-actually-get'
on conflict (user_id, lesson_id) do nothing;
do $$ begin
  if (select count(*) from public.user_progress) <> 1 then raise exception 'progress not idempotent'; end if;
end $$;

-- Alice cannot record progress on a paid lesson, or as Bob
do $$ begin
  insert into public.user_progress (user_id, course_id, lesson_id)
  select auth.uid(), c.id, '00000000-0000-0000-0000-000000000000' from public.courses c where c.slug = 'automate-and-save-hours';
  raise exception 'Alice inserted progress on a paid course';
exception when insufficient_privilege then null;
end $$;
do $$ begin
  insert into public.user_progress (user_id, course_id, lesson_id)
  select '22222222-2222-2222-2222-222222222222', l.course_id, l.id from public.lessons l where l.slug = 'build-your-free-lead-capture-form';
  raise exception 'Alice inserted progress for Bob';
exception when insufficient_privilege then null;
end $$;

-- Alice cannot write enrollments or orders directly
do $$ begin
  insert into public.enrollments (user_id, course_id, source) select auth.uid(), id, 'payfast' from public.courses where slug = 'automate-and-save-hours';
  raise exception 'Alice inserted an enrollment';
exception when insufficient_privilege then null;
end $$;
do $$ begin
  update public.profiles set full_name = 'hacked' where id = '22222222-2222-2222-2222-222222222222';
  if (select full_name from public.profiles where id = auth.uid()) is null then raise exception 'unexpected'; end if;
end $$;

-- ---- Bob (paid for course 2) ----
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', true);
do $$ begin
  if (select count(*) from public.lessons) <> 20 then raise exception 'Bob should see 20 lessons (14 free + 6 paid), saw %', (select count(*) from public.lessons); end if;
  if (select count(*) from public.orders) <> 1 then raise exception 'Bob cannot see own order'; end if;
  if (select count(*) from public.user_progress) <> 0 then raise exception 'Bob sees Alice''s progress'; end if;
  if (select full_name from public.profiles) <> 'Bob' then raise exception 'Alice modified Bob''s profile'; end if;
end $$;

reset role;
\echo 'RLS checks passed'
rollback;
