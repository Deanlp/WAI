The withAI wordmark: *with* in the display face beside an *AI* tile, with a one-time slide-in.

**Build.** `<span class="wai-logo">with<span class="wai-logo__ai">AI</span></span>`. Size it with `font-size` on `.wai-logo` (24px header on phones, 28px desktop header, 40–56px hero). Add `wai-logo--night` on `night` grounds and `wai-logo--mono` for single-colour use. Wrap it in a link to `/` with `aria-label="withAI home"`.

**Motion.** Add `wai-logo--animate` for the signature slide-in: the tile enters from the right and lands beside *with* (`duration-signature`, `ease-spring`). Use it on first page load only, in the header or the hero, never both on the same screen. Reduced motion shows it in place.

**Do** keep clear space equal to the tile height; keep the tile square-ish and the text on one line. **Don't** recolour the tile outside `brand` (light grounds) or `marigold` (night), add effects, or set the name in plain text where the wordmark fits.

**App icon / favicon.** The AI tile alone on `brand`. Replace `app/icon.svg` (today a graduation cap on `#0b63bf`).
