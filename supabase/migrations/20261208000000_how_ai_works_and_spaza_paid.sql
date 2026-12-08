-- Free courses are now "Get 1 Lead This Week" and "How AI Works".
--
-- 1. "AI on a Data Budget" becomes "How AI Works". The course row keeps its id, so
--    existing free enrolments carry over; only the slug changes. Its old lessons are
--    removed (their progress rows go with them via on delete cascade). Run
--    supabase/seed.sql afterwards to insert the new lessons and course details.
-- 2. "AI for Spaza Shops & Micro Businesses" moves from free to R399 once-off.
--    Existing free enrolments are left active, so anyone who started it keeps access.
--
-- Safe to run more than once.

begin;

update public.courses
set slug = 'how-ai-works'
where slug = 'ai-on-a-data-budget'
  and not exists (select 1 from public.courses where slug = 'how-ai-works');

delete from public.lessons l
using public.courses c
where l.course_id = c.id
  and c.slug = 'how-ai-works'
  and l.slug in (
    'why-ai-can-be-cheap-on-data',
    'set-up-your-phone-to-save-data',
    'short-prompts-that-work-first-time',
    'free-wi-fi-and-cheaper-data',
    '10-everyday-tasks-for-less-data'
  );

update public.courses
set is_free = false, price_zar = 399
where slug = 'ai-for-spaza-shops-and-micro-businesses';

-- Upsell cards in other courses that pointed to the old free course
update public.lessons
set content_html = regexp_replace(
  content_html,
  'AI on a Data Budget – Free</h3><p>[^<]*</p>',
  'How AI Works – Free</h3><p>What AI is, which free tool to use, and how to use it without burning data.</p>'
)
where content_html like '%AI on a Data Budget – Free%';

commit;

-- Then run supabase/seed.sql. Check:
select slug, title, is_free, price_zar from public.courses where slug in ('how-ai-works', 'ai-for-spaza-shops-and-micro-businesses');
