import Link from "next/link";
import { MapPin } from "lucide-react";
import { BADGE, getCategory, localPath, skinFor, type Business } from "@/lib/local";
import { SkinIconView } from "./icons";

export function KindChip({ business }: { business: Business }) {
  return <span className={business.kind === "sample" ? "pl-chip pl-chip-sample" : "pl-chip pl-chip-real"}>{BADGE[business.kind]}</span>;
}

/** One business in a directory list. The whole card links to its page. */
export function ListingCard({ business: b }: { business: Business }) {
  const skin = skinFor(b);
  const cat = getCategory(b.category);
  return (
    <Link
      href={localPath(`b/${b.slug}`)}
      className="pl-card pl-list-card"
      style={{ "--skin-dark": skin.dark } as React.CSSProperties}
    >
      <span className="flex flex-wrap items-center gap-2">
        <span className="pl-chip">
          <SkinIconView icon={skin.icon} />
          {cat?.name}
        </span>
        <KindChip business={b} />
      </span>
      <h3>{b.name}</h3>
      <p className="pl-small pl-muted">{b.summary}</p>
      <p className="pl-caption mt-auto flex items-start gap-1.5">
        <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none" />
        <span>{b.suburbs.length ? b.suburbs.map((s) => s[0].toUpperCase() + s.slice(1)).join(" and ") : "Wider Cape Town"}</span>
        {b.plan === "listing" && <span className="ml-auto">Free listing</span>}
      </p>
    </Link>
  );
}
