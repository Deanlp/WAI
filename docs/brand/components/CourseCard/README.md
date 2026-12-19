The course card sells one course: badge and price, title, one-line outcome, duration and lesson count, actions.

Pass `title`, `description` (one sentence, outcome first), `price_zar`, `is_free`, `duration_label`, `lesson_count`, `slug`, and `enrolled`. Actions: free → "Start free"; paid and not owned → "View course" + "Buy now – R…"; owned → `success` "Continue". Title uses `display` at `h3` size.

Motion: in a grid, cards rise in with `stagger` (class `wai-reveal` on the list, added when it enters the viewport); hover or keyboard focus lifts 2px with a `brand` border.

**Do** keep descriptions to one sentence and show the exact rand price. **Don't** add images to cards (data cost), ratings you can't verify, or strike-through "was" prices unless the old price was real and recent.
