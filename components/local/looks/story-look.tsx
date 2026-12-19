import { getCategory, type Business } from "@/lib/local";
import { PreviewButton } from "@/components/local/preview-button";
import { OrderForm } from "./order-form";
import { PhotoTile, SiteFooter } from "./shared";
import { weekSummary } from "./trust-look";

/** C. Neighbour story (home food, pets): the person behind it, what they make, order for a date. */
export function StoryLook({ business: b }: { business: Business }) {
  const cat = getCategory(b.category);
  const [intro, ...rest] = b.about;
  return (
    <div className="lk lk-story flex flex-1 flex-col">
      <main id="main" className="lk-col flex-1">
        <header className="lk-stack pt-7">
          <p className="lk-kicker">
            {cat?.name} · {b.areaText}
          </p>
          <h1 className="lk-serif lk-story-h1">{b.heroLine}</h1>
          <p className="lk-story-sub">{b.heroSub}</p>
        </header>

        <div className="flex items-center gap-4 py-5">
          <PhotoTile caption="Owner" kind={b.kind} className="lk-avatar" />
          <p className="lk-owner">
            {intro}
            <span className="lk-owner-name">{b.name}</span>
          </p>
        </div>

        {b.photoCaptions[0] && <PhotoTile caption={b.photoCaptions[0]} kind={b.kind} />}

        {b.services.length > 0 && (
          <section aria-labelledby="what" className="pt-7">
            <h2 id="what" className="lk-serif lk-h2-story">
              What we offer
            </h2>
            <ul className="lk-story-list">
              {b.services.map((s) => (
                <li key={s.name}>
                  <span>
                    <span className="block font-semibold">{s.name}</span>
                    {s.detail && <span className="lk-muted block text-sm">{s.detail}</span>}
                  </span>
                  {s.price && <strong className="whitespace-nowrap">{s.price}</strong>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="pt-5">
          <OrderForm businessName={b.name} />
        </div>

        <section aria-labelledby="when" className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
          <div>
            <h2 id="when" className="lk-h3">
              When
            </h2>
            <p>{weekSummary(b)}</p>
            {b.hoursNote && <p className="lk-muted text-sm">{b.hoursNote}</p>}
          </div>
          <div>
            <h2 className="lk-h3">Where</h2>
            <p>{b.areaText}</p>
          </div>
        </section>

        {rest.map((p) => (
          <p key={p} className="pt-4">
            {p}
          </p>
        ))}

        {b.reviews.length > 0 && (
          <section aria-labelledby="kind" className="lk-stack-sm pt-6">
            <h2 id="kind" className="lk-serif lk-h2-story">
              Kind words
            </h2>
            {b.reviews.map((r) => (
              <figure key={r.name + r.text.slice(0, 12)} className="lk-quote">
                <blockquote className="lk-serif">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  {r.name}
                  {r.area ? `, ${r.area}` : ""} · {r.source}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        {b.faq.length > 0 && (
          <section aria-labelledby="good" className="py-6">
            <h2 id="good" className="lk-serif lk-h2-story">
              Good to know
            </h2>
            <div className="mt-2">
              {b.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div>{f.a}</div>
                </details>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter business={b} />
      <nav className="lk-bar lk-bar-2" aria-label="Contact">
        <PreviewButton className="lk-btn lk-btn-outline lk-pillbtn w-full" label="Call">
          Call
        </PreviewButton>
        <a className="lk-btn lk-btn-primary lk-pillbtn w-full" href="#order">
          Order
        </a>
      </nav>
    </div>
  );
}
