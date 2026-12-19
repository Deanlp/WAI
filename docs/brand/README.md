# withAI brand and style guide

Source files for the withAI brand: bold, inviting, trustworthy, personal, with purposeful motion. withAI Studio (the agency) is the main business; withAI Skills (learning) is the do-it-yourself side.

- `BRAND-GUIDE.md` – brand architecture, positioning, name and wordmark rules, voice and tone, writing style, compliance, visual foundations, motion, iconography.
- `tokens.json` / `tokens.css` – colours (light and dark), type scale, spacing, radii, shadows, durations and easings.
- `components/` – reference previews and usage guidelines and `bundle.css`.

In the app: names live in `lib/brand.ts`, colours in `app/globals.css` (checked by `tests/brand.test.ts`), the wordmark in `components/layout/wordmark.tsx`, motion utilities (`wai-*`) at the end of the `@layer components` block in `app/globals.css`. The display face is `app/fonts/BricolageGrotesque-display.woff2` (Bricolage Grotesque, SIL Open Font License 1.1, instanced to weights 700–800 and subset to Latin).
