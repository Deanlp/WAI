import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import { SUBURBS, getCategory, hoursToday, localPath, nearbyBusinesses, skinFor, type Business } from "@/lib/local";
import { PreviewButton } from "@/components/local/preview-button";
import { SkinIconView, WhatsAppIcon } from "@/components/local/icons";
import { HoursTable } from "@/components/local/hours-table";

/** D. Free listing card: one screen with the essentials, nearby businesses and a claim prompt. */
export function CardLook({ business: b }: { business: Business }) {
  const cat = getCategory(b.category);
  const skin = skinFor(b);
  const today = hoursToday(b);
  const areas = b.suburbs.length ? SUBURBS.filter((s) => b.suburbs.includes(s.value)).map((s) => s.label) : ["Cape Town"];
  const nearby = nearbyBusinesses(b, 2);
  return (
    <main id="main" className="lk lk-cardlook flex-1">
      <div className="lk-col lk-stack py-5">
        <div className="lk-card lk-stack">
          <span className="lk-icon">
            <SkinIconView icon={skin.icon} className="h-7 w-7" />
          </span>
          <div>
            <h1 className="lk-card-h1">{b.name}</h1>
            <p className="lk-muted">{b.summary}</p>
          </div>
          <div className="lk-chips">
            {areas.map((a) => (
              <span key={a} className="lk-tag">
                {a}
              </span>
            ))}
            <span className={today === "Closed" ? "lk-tag lk-tag-closed" : "lk-tag lk-tag-open"}>
              {today === "Closed" ? "Closed today" : `Open today, ${today}`}
            </span>
          </div>
          <div className="grid gap-2.5">
            <PreviewButton className="lk-btn lk-btn-primary w-full" label="Call">
              <Phone aria-hidden="true" />
              Call
            </PreviewButton>
            <PreviewButton className="lk-btn lk-btn-outline w-full" label="WhatsApp">
              <WhatsAppIcon />
              WhatsApp
            </PreviewButton>
          </div>
          <details>
            <summary>All opening hours</summary>
            <HoursTable hours={b.hours} />
          </details>
        </div>

        {nearby.length > 0 && (
          <section aria-labelledby="nearby" className="lk-stack-sm">
            <h2 id="nearby" className="lk-h3">
              More on Pinelands Local
            </h2>
            <ul className="lk-stack-sm">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link className="lk-near" href={localPath(`b/${n.slug}`)}>
                    <span>
                      <span className="block font-semibold">{n.name}</span>
                      <span className="lk-muted block text-sm">{getCategory(n.category)?.name}</span>
                    </span>
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link className="lk-claim" href={localPath("join")}>
          <strong>Is this your business?</strong>
          <span>Claim it free, or add prices, photos and reviews on a paid plan.</span>
        </Link>
        <p className="lk-muted text-sm">
          {b.footer.legalName}. {cat?.name}. Listed on Pinelands Local.{" "}
          <Link className="underline" href={localPath("privacy")}>
            Privacy notice
          </Link>
        </p>
      </div>
    </main>
  );
}
