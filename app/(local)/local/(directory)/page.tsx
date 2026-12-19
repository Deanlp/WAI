import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESSES, CATEGORIES, LOCAL, SKINS, listBusinesses, localPath } from "@/lib/local";
import { SkinIconView } from "@/components/local/icons";
import { ListingCard } from "@/components/local/listing-card";
import { SearchForm } from "@/components/local/search-form";

export default function LocalHome() {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.slug, BUSINESSES.filter((b) => b.category === c.slug).length]));
  return (
    <>
      <section className="pl-dir-hero" aria-labelledby="local-title">
        <div className="pl-wrap pl-stack">
          <h1 id="local-title">Local businesses in {LOCAL.areaLine}</h1>
          <p style={{ maxWidth: 640 }}>
            Find plumbers, hairdressers, tutors and more who work near you, and contact them on WhatsApp in one tap.
          </p>
          <div style={{ maxWidth: 840, marginTop: 24 }}>
            <SearchForm />
          </div>
        </div>
      </section>

      <section className="pl-section" aria-labelledby="categories">
        <div className="pl-wrap pl-stack">
          <h2 id="categories">Browse by category</h2>
          <ul className="pl-grid pl-grid-3" role="list">
            {CATEGORIES.map((c) => {
              const skin = SKINS[c.skin];
              return (
                <li key={c.slug}>
                  <Link
                    href={localPath(`c/${c.slug}`)}
                    className="pl-card pl-cat-card"
                    style={{ "--skin-dark": skin.dark } as React.CSSProperties}
                  >
                    <span className="pl-cat-icon">
                      <SkinIconView icon={skin.icon} />
                    </span>
                    <span>
                      <span className="block font-bold">{c.name}</span>
                      <span className="pl-caption block">
                        {counts[c.slug]} {counts[c.slug] === 1 ? "business" : "businesses"} · {c.blurb}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="pl-section" aria-labelledby="listings">
        <div className="pl-wrap pl-stack">
          <h2 id="listings">Businesses in this preview</h2>
          <p className="pl-muted pl-small">
            Made-up samples show each look. Happy Appliances is a real business, shown with details from its own website.
          </p>
          <ul className="pl-grid pl-grid-3" role="list">
            {listBusinesses().map((b) => (
              <li key={b.slug}>
                <ListingCard business={b} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pl-section" aria-labelledby="join-cta">
        <div className="pl-wrap">
          <div className="pl-card pl-stack" style={{ background: "var(--pl-mist)", boxShadow: "none" }}>
            <h2 id="join-cta">Run a business in {LOCAL.areaLine}?</h2>
            <p>Get a free listing, or a one-page website we build for you from R149 a month. The first 20 businesses pay no setup fee.</p>
            <p>
              <Link href={localPath("join")} className="pl-btn pl-btn-brand">
                See plans and prices
                <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
