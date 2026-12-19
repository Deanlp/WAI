Buttons start an action: one primary per view, verb first, saying what happens.

Pass a label (sentence case, verb first) and either `href` (renders `<a>`) or an action (renders `<button>`). Variants: default (`brand`), `outline`, `ghost`, `success` (Continue a course you own), `spark` (primary action on `night` only, `marigold` with `on-marigold`), `night-outline` (secondary on `night`). Sizes `sm` (36px, dense UI only), default (44px), `lg` (52px, marketing CTAs).

Motion: hover lifts to `shadow-lift` and darkens to `brand-deep`; a trailing `ArrowRight` with class `nudge` slides 4px; press scales to 0.98.

**Do** put the price in purchase buttons ("Buy now – R699") and add `ArrowRight` only to forward-moving CTAs. **Don't** use "Submit", "Click here" or "Learn more"; don't put two `brand` buttons side by side; don't use `spark` on light grounds. Disabled buttons need a visible reason nearby and a text loading state ("Saving…").
