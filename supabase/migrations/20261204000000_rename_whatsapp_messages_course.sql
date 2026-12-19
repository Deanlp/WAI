-- Rename "AI for WhatsApp Messages (Everyday)" to "Write Better WhatsApp Messages with AI".
-- The slug (ai-for-whatsapp-messages) stays the same, so links, enrolments and progress are untouched.
-- Safe to run more than once.

begin;

-- 1. The course title
update public.courses
set title = 'Write Better WhatsApp Messages with AI'
where slug = 'ai-for-whatsapp-messages';

-- 2. Upsell cards in other courses' lessons that mention the old title
update public.lessons
set content_html = replace(content_html, 'AI for WhatsApp Messages (Everyday)', 'Write Better WhatsApp Messages with AI')
where content_html like '%AI for WhatsApp Messages (Everyday)%';

-- 3. Any course overview that mentions the old title
update public.courses
set overview_html = replace(overview_html, 'AI for WhatsApp Messages (Everyday)', 'Write Better WhatsApp Messages with AI')
where overview_html like '%AI for WhatsApp Messages (Everyday)%';

commit;

-- Check: should return 1 row with the new title, and 0 for the second query.
select slug, title from public.courses where slug = 'ai-for-whatsapp-messages';
select count(*) as old_title_left
from public.lessons
where content_html like '%AI for WhatsApp Messages (Everyday)%';
