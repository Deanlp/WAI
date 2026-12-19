import { MapPin, Star } from "lucide-react";
import { getCategory, hoursToday, nextOpenDays, type Business } from "@/lib/local";
import { PreviewButton } from "@/components/local/preview-button";
import { HoursTable } from "@/components/local/hours-table";
import { SlotPicker } from "./slot-picker";
import { PhotoTile, SiteFooter } from "./shared";

/** B. Menu and book (salons, tutors): every service with its price and a Book button. */
export function MenuLook({ business: b }: { business: Business }) {
  const cat = getCategory(b.category);
  const today = hoursToday(b);
  const days = nextOpenDays(b, 5);
  return (
    <div className="lk lk-menu flex flex-1 flex-col">
      <PhotoTile caption={b.photoCaptions[0] ?? `${b.name} photo`} kind={b.kind} className="lk-cover" />
      <main id="main" className="lk-col flex-1">
        <header className="lk-stack-sm pt-5">
          <h1 className="lk-menu-h1">{b.name}</h1>
          <p className="lk-muted flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="h-4 w-4" />
            {cat?.name} · {b.areaText}
          </p>
          <p className="flex flex-wrap items-center gap-2">
            {b.rating && (
              <>
                <Star aria-hidden="true" className="h-4 w-4 fill-current text-[#A35F00]" />
                <strong>{b.rating.value.toFixed(1)}</strong>
                <span className="lk-muted">{b.rating.count} reviews</span>
              </>
            )}
            <span className={today === "Closed" ? "lk-badge lk-badge-closed-soft" : "lk-badge lk-badge-open-soft"}>
              {today === "Closed" ? "Closed today" : `Open today, ${today}`}
            </span>
          </p>
        </header>

        <nav className="lk-tabs" aria-label="On this page">
          <a href="#services">Services</a>
          {b.photoCaptions.length > 1 && <a href="#photos">Photos</a>}
          {b.reviews.length > 0 && <a href="#reviews">Reviews</a>}
          <a href="#about">About</a>
        </nav>

        <section id="services" aria-labelledby="services-h" className="pt-4">
          <h2 id="services-h" className="sr-only">
            Services and prices
          </h2>
          <ul className="lk-menu-list">
            {b.services.map((s) => (
              <li key={s.name}>
                <span className="flex-1">
                  <span className="block font-semibold">{s.name}</span>
                  <span className="lk-muted block text-sm">{[s.detail, s.price].filter(Boolean).join(" · ")}</span>
                </span>
                <a className="lk-btn lk-btn-outline lk-pillbtn" href="#book">
                  Book
                </a>
              </li>
            ))}
          </ul>
        </section>

        <SlotPicker services={b.services.map((s) => s.name)} days={days} />

        {b.photoCaptions.length > 1 && (
          <section id="photos" aria-labelledby="photos-h" className="lk-stack-sm pt-6">
            <h2 id="photos-h" className="lk-h2">
              Recent work
            </h2>
            <div className="grid grid-cols-3 gap-1.5">
              {b.photoCaptions.slice(1, 4).map((c) => (
                <PhotoTile key={c} caption={c} kind={b.kind} className="lk-portrait" />
              ))}
            </div>
          </section>
        )}

        {b.reviews.length > 0 && (
          <section id="reviews" aria-labelledby="reviews-h" className="lk-stack-sm pt-6">
            <h2 id="reviews-h" className="lk-h2">
              Reviews
            </h2>
            {b.reviews.map((r) => (
              <figure key={r.name + r.text.slice(0, 12)} className="lk-card lk-quote">
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  {r.name}
                  {r.area ? `, ${r.area}` : ""} · {r.source}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <section id="about" aria-labelledby="about-h" className="lk-stack-sm py-6">
          <h2 id="about-h" className="lk-h2">
            About
          </h2>
          {b.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <HoursTable hours={b.hours} />
          {b.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <div>{f.a}</div>
            </details>
          ))}
        </section>
      </main>
      <SiteFooter business={b} />
      <nav className="lk-bar lk-bar-2" aria-label="Contact">
        <PreviewButton className="lk-btn lk-btn-outline lk-pillbtn w-full" label="WhatsApp">
          WhatsApp
        </PreviewButton>
        <a className="lk-btn lk-btn-primary lk-pillbtn w-full" href="#book">
          Book a time
        </a>
      </nav>
    </div>
  );
}
