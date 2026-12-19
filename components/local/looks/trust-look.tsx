import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { hoursToday, type Business } from "@/lib/local";
import { PreviewButton } from "@/components/local/preview-button";
import { WhatsAppIcon } from "@/components/local/icons";
import { QuoteHelper } from "./quote-helper";
import { PhotoTile, SiteFooter, starsText } from "./shared";

/** A. Trust first (trades): rating and call up top, a price helper, prices, proof. */
export function TrustLook({ business: b }: { business: Business }) {
  const today = hoursToday(b);
  const repairs = b.services.filter((s) => /call-out|quoted/i.test(s.price ?? ""));
  const services = b.services.filter((s) => !repairs.includes(s));
  const jobs = (repairs.length ? repairs : b.services).slice(0, 5).map((s) => shortJob(s.name));
  const kinds = [
    repairs[0] && { label: "It's broken", price: repairs[0].price },
    services[0] && { label: services[0].name, price: services[0].price },
  ].filter(Boolean) as { label: string; price?: string }[];
  const badges = b.trust.filter((t) => !/review|sample|mon |to fri/i.test(t));

  return (
    <div className="lk lk-trust flex flex-1 flex-col">
      <header className="lk-trust-hero">
        <div className="lk-col lk-stack">
          <div className="lk-chips">
            {badges.map((t) => (
              <span key={t} className="lk-badge lk-badge-light">
                <ShieldCheck aria-hidden="true" />
                {t}
              </span>
            ))}
            <span className={today === "Closed" ? "lk-badge lk-badge-closed" : "lk-badge lk-badge-open"}>
              {today === "Closed" ? "Closed today" : `Open today, ${today}`}
            </span>
          </div>
          <p className="lk-trust-name">{b.name}</p>
          <h1 className="lk-trust-h1">{b.heroLine}</h1>
          {b.rating && (
            <p className="lk-rating">
              <span className="lk-stars" aria-hidden="true">
                {starsText(b.rating.value)}
              </span>
              <strong>{b.rating.value.toFixed(1)}</strong>
              <span>{b.rating.count} Google reviews</span>
            </p>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <PreviewButton className="lk-btn lk-btn-act w-full" label="Call">
              <Phone aria-hidden="true" />
              Call now
            </PreviewButton>
            <PreviewButton className="lk-btn lk-btn-white w-full" label="WhatsApp">
              <WhatsAppIcon />
              WhatsApp
            </PreviewButton>
          </div>
          <p className="lk-hero-note">{b.heroSub}</p>
        </div>
      </header>

      <main id="main" className="lk-col lk-stack flex-1 py-4">
        {jobs.length > 0 && <QuoteHelper jobs={jobs} kinds={kinds} />}

        {b.services.some((s) => s.price) && (
          <section className="lk-card lk-stack-sm" aria-labelledby="prices">
            <h2 id="prices" className="lk-h2">
              Prices up front
            </h2>
            <ul className="lk-price-list">
              {b.services.filter((s) => s.price).map((s) => (
                <li key={s.name}>
                  <span>{s.name}</span>
                  <strong>{s.price}</strong>
                </li>
              ))}
            </ul>
            {b.servicesNote && <p className="lk-note">{b.servicesNote}</p>}
          </section>
        )}

        {b.photoCaptions.length > 0 && (
          <section aria-labelledby="work" className="lk-stack-sm">
            <h2 id="work" className="lk-h2">
              Recent work
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {b.photoCaptions.slice(0, 2).map((c) => (
                <PhotoTile key={c} caption={c} kind={b.kind} square />
              ))}
            </div>
          </section>
        )}

        {b.reviews.length > 0 && (
          <section aria-labelledby="say" className="lk-stack-sm">
            <h2 id="say" className="lk-h2">
              What customers say
            </h2>
            {b.reviews.map((r) => (
              <figure key={r.name + r.text.slice(0, 12)} className="lk-card lk-quote">
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  {r.name}
                  {r.area ? `, ${r.area}` : ""}, {r.source}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <section className="lk-checks" aria-labelledby="checks">
          <h2 id="checks" className="lk-h3">
            Checks by Pinelands Local (coming later)
          </h2>
          <p>Not done yet. This box shows where they would appear once they are:</p>
          <ul>
            <li>Company registration matches the name</li>
            <li>Phone number answered</li>
            <li>Trade papers or brand authorisation seen</li>
          </ul>
        </section>

        <section className="lk-card lk-stack-sm" aria-labelledby="where">
          <h2 id="where" className="lk-h2">
            Where and when
          </h2>
          <p className="flex items-start gap-2">
            <MapPin aria-hidden="true" className="mt-1 h-5 w-5 flex-none" />
            {b.areaText}
          </p>
          <p className="flex items-start gap-2">
            <Clock aria-hidden="true" className="mt-1 h-5 w-5 flex-none" />
            Hours: {weekSummary(b)}
          </p>
        </section>

        {b.faq.length > 0 && (
          <section aria-labelledby="faq">
            <h2 id="faq" className="lk-h2">
              Questions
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

      <nav className="lk-bar" aria-label="Contact">
        <PreviewButton className="lk-btn lk-btn-act w-full" label="Call">
          Call
        </PreviewButton>
        <PreviewButton className="lk-btn lk-btn-primary w-full" label="WhatsApp">
          WhatsApp
        </PreviewButton>
        <a className="lk-btn lk-btn-outline w-full" href="#price">
          Get a price
        </a>
      </nav>
    </div>
  );
}

/** "Washing machine and tumble dryer repairs" → "Washing machine and tumble dryer". */
function shortJob(name: string) {
  return name.replace(/\s+(repairs?|service)$/i, "").replace(/^(.)/, (c) => c.toUpperCase());
}

/** Weekday hours in one line, e.g. "Mon to Fri 08:00 to 17:00, closed weekends". */
export function weekSummary(b: Business) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const runs: string[] = [];
  let i = 0;
  while (i < 7) {
    let j = i;
    while (j + 1 < 7 && b.hours[j + 1] === b.hours[i]) j++;
    const span = i === j ? days[i] : `${days[i]} to ${days[j]}`;
    runs.push(b.hours[i] === "Closed" ? `${span} closed` : `${span} ${b.hours[i]}`);
    i = j + 1;
  }
  return runs.join(", ");
}
