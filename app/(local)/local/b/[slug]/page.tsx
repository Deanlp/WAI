import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, Info, MapPin, Phone, Star } from "lucide-react";
import { LOCAL, getBusiness, getCategory, localPath, sectionsFor, skinFor, type Business } from "@/lib/local";
import { SkinIconView, WhatsAppIcon } from "@/components/local/icons";
import { PreviewButton } from "@/components/local/preview-button";
import { HoursTable } from "@/components/local/hours-table";
import { MapFacade } from "@/components/local/map-facade";
import { DemoEnquiryForm } from "@/components/local/demo-enquiry-form";

type Props = { params: Promise<{ slug: string }> };

// Rendered per request like the rest of the site: prerendered pages break the
// Cloudflare build here (no incremental cache), as the kits pages showed.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBusiness((await params).slug);
  if (!b) return {};
  const cat = getCategory(b.category);
  return {
    title: { absolute: `${b.name} | ${cat?.name ?? ""}${b.kind === "sample" ? " (sample)" : " (preview)"}` },
    description: b.summary,
  };
}

/** The micro site template: one page per business, in its category's colours. */
export default async function MicroSite({ params }: Props) {
  const b = getBusiness((await params).slug);
  if (!b) notFound();
  const cat = getCategory(b.category);
  const skin = skinFor(b);
  const show = sectionsFor(b);
  const skinVars = { "--skin-dark": skin.dark, "--skin-light": skin.light } as React.CSSProperties;

  return (
    <div className="pl-site flex flex-1 flex-col" style={skinVars}>
      <PreviewNotice business={b} />

      <header className="pl-site-header">
        <div className="pl-wrap">
          <div>
            <h1 className="pl-site-name">{b.name}</h1>
            <p className="pl-site-meta flex items-center gap-1.5">
              <SkinIconView icon={skin.icon} className="h-4 w-4" />
              {cat?.name} · {b.suburbs.length ? `Serving ${LOCAL.areaLine}` : "Cape Town"}
            </p>
          </div>
          <span className="pl-hide-mobile">
            <PreviewButton className="pl-btn pl-btn-call" label="Call">
              <Phone aria-hidden="true" />
              Call
            </PreviewButton>
          </span>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="pl-hero" aria-label="About this business">
          <div className="pl-wrap">
            <div className="pl-stack">
              <p className="text-[clamp(26px,4vw,38px)] font-extrabold leading-tight">{b.heroLine}</p>
              <p>{b.heroSub}</p>
              <div className="pl-btn-row" style={{ marginTop: 20 }}>
                <PreviewButton className="pl-btn pl-btn-wa" label="WhatsApp">
                  <WhatsAppIcon />
                  WhatsApp us
                </PreviewButton>
                <PreviewButton className="pl-btn pl-btn-light" label="Call">
                  <Phone aria-hidden="true" />
                  Call {b.phoneDisplay}
                </PreviewButton>
              </div>
              <ul className="pl-trust" style={{ marginTop: 20 }}>
                {b.trust.map((t) => (
                  <li key={t}>
                    <CheckCircle2 aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {show.gallery && <PhotoTile caption={b.photoCaptions[0]} kind={b.kind} />}
          </div>
        </section>

        {show.services && (
          <section className="pl-section" aria-labelledby="services">
            <div className="pl-wrap pl-stack">
              <h2 id="services">What we do</h2>
              <ul className="pl-services">
                {b.services.map((s) => (
                  <li key={s.name}>
                    <span>
                      <span className="block font-semibold">{s.name}</span>
                      {s.detail && <span className="pl-small pl-muted block">{s.detail}</span>}
                    </span>
                    {s.price && <span className="pl-price">{s.price}</span>}
                  </li>
                ))}
              </ul>
              {b.servicesNote && <p className="pl-small pl-muted">{b.servicesNote}</p>}
            </div>
          </section>
        )}

        <section className="pl-section" aria-labelledby="about">
          <div className="pl-wrap pl-stack" style={{ maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
            <h2 id="about">About {b.name}</h2>
            {b.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {show.gallery && b.photoCaptions.length > 1 && (
          <section className="pl-section" aria-labelledby="photos">
            <div className="pl-wrap pl-stack">
              <h2 id="photos">Photos</h2>
              <p className="pl-small pl-muted">
                {b.kind === "sample" ? "Sample: a real page shows the owner's own photos here." : "Placeholders: the business's own photos go here, with permission."}
              </p>
              <ul className="pl-grid pl-grid-3" role="list">
                {b.photoCaptions.map((c) => (
                  <li key={c}>
                    <PhotoTile caption={c} kind={b.kind} square />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {show.reviews && (
          <section className="pl-section" aria-labelledby="reviews">
            <div className="pl-wrap pl-stack">
              <h2 id="reviews">Reviews</h2>
              {b.rating ? (
                <p className="flex flex-wrap items-center gap-2">
                  <span className="pl-stars">
                    <Star aria-hidden="true" />
                  </span>
                  <strong className="pl-num">{b.rating.value.toFixed(1)}</strong>
                  <span>from {b.rating.count} Google reviews</span>
                  <span className="pl-caption">({b.rating.label})</span>
                </p>
              ) : (
                <p className="pl-muted pl-small">No reviews shown yet. Reviews appear here only with the business&apos;s go-ahead.</p>
              )}
              {b.reviews.length > 0 && (
                <ul className="pl-grid pl-grid-2" role="list">
                  {b.reviews.map((r) => (
                    <li key={r.name + r.text.slice(0, 12)} className="pl-card pl-stack">
                      <span className="pl-stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                        {Array.from({ length: r.rating }, (_, i) => (
                          <Star key={i} aria-hidden="true" />
                        ))}
                      </span>
                      <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                      <p className="pl-caption">
                        {r.name}
                        {r.area ? `, ${r.area}` : ""} · {r.source}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="pl-btn-row">
                <PreviewButton className="pl-btn pl-btn-outline" label="Read our Google reviews">
                  Read our Google reviews
                </PreviewButton>
                <PreviewButton className="pl-btn pl-btn-outline" label="Leave a review">
                  Leave a review
                </PreviewButton>
              </div>
            </div>
          </section>
        )}

        <section className="pl-section" aria-labelledby="hours">
          <div className="pl-wrap pl-grid pl-grid-2">
            <div className="pl-stack">
              <h2 id="hours">Hours</h2>
              <HoursTable hours={b.hours} />
              {b.hoursNote && <p className="pl-small">{b.hoursNote}</p>}
            </div>
            <div className="pl-stack">
              <h2>Area served</h2>
              <p className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-1 h-5 w-5 flex-none" />
                {b.areaText}
              </p>
              {b.mapQuery && <MapFacade query={b.mapQuery} />}
            </div>
          </div>
        </section>

        {show.enquiry && (
          <section className="pl-section" aria-labelledby="enquiry">
            <div className="pl-wrap pl-stack" style={{ maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
              <h2 id="enquiry">Send an enquiry</h2>
              <DemoEnquiryForm businessName={b.name} />
            </div>
          </section>
        )}

        {show.faq && (
          <section className="pl-section" aria-labelledby="faq">
            <div className="pl-wrap" style={{ maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
              <h2 id="faq">Questions</h2>
              <div style={{ marginTop: 12 }}>
                {b.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <div>{f.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="pl-site-footer">
        <div className="pl-wrap pl-stack">
          <dl>
            <dt>Business</dt>
            <dd>{b.footer.legalName}</dd>
            <dt>Registration</dt>
            <dd>{b.footer.registration}</dd>
            <dt>Address</dt>
            <dd>{b.footer.address}</dd>
            <dt>Phone</dt>
            <dd className="pl-num">{b.phoneDisplay}</dd>
            {b.footer.email && (
              <>
                <dt>Email</dt>
                <dd>{b.footer.email}</dd>
              </>
            )}
            {b.footer.extra && (
              <>
                <dt>Also</dt>
                <dd>{b.footer.extra}</dd>
              </>
            )}
          </dl>
          {b.sourceNote && <p className="pl-caption">{b.sourceNote}</p>}
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link className="pl-link" href={localPath("privacy")}>
              Privacy notice
            </Link>
            <Link className="pl-link" href={localPath()}>
              Listed on {LOCAL.name}
            </Link>
          </p>
        </div>
      </footer>

      <nav className="pl-actionbar" aria-label="Contact">
        <PreviewButton className="pl-btn pl-btn-wa" label="WhatsApp">
          <WhatsAppIcon />
          WhatsApp
        </PreviewButton>
        <PreviewButton className="pl-btn pl-btn-call" label="Call">
          <Phone aria-hidden="true" />
          Call
        </PreviewButton>
        <PreviewButton className="pl-btn pl-btn-outline" label="Directions">
          <MapPin aria-hidden="true" />
          Directions
        </PreviewButton>
      </nav>
    </div>
  );
}

function PreviewNotice({ business: b }: { business: Business }) {
  if (b.kind === "client") {
    return (
      <aside className="pl-banner pl-banner-warn" aria-label="About this preview">
        <div className="pl-wrap">
          <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
          <p>
            <strong>Preview only.</strong> {b.name} is a real business. Its written permission is needed before this page goes live.
            Buttons don&apos;t contact anyone.{" "}
            <Link className="underline" href={localPath()}>
              Back to the directory
            </Link>
          </p>
        </div>
      </aside>
    );
  }
  return (
    <aside className="pl-banner" aria-label="About this preview">
      <div className="pl-wrap">
        <Info aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
        <p>
          {b.kind === "sample" ? (
            <>
              <strong>Sample page.</strong> {b.name} is a made-up business, and its prices, reviews and number are examples.
            </>
          ) : (
            <>
              <strong>Preview.</strong> This is how {b.name}&apos;s page could look.
            </>
          )}{" "}
          Buttons don&apos;t contact anyone.{" "}
          <Link className="underline" href={localPath()}>
            Back to the directory
          </Link>
        </p>
      </div>
    </aside>
  );
}

function PhotoTile({ caption, kind, square }: { caption: string; kind: Business["kind"]; square?: boolean }) {
  return (
    <figure className={square ? "pl-photo pl-photo-square" : "pl-photo"}>
      <figcaption>
        {caption}
        <span className="sr-only">{kind === "sample" ? " (sample placeholder, no photo)" : " (placeholder, no photo yet)"}</span>
      </figcaption>
    </figure>
  );
}
