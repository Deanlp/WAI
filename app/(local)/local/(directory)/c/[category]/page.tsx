import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, LOCAL, SUBURBS, getCategory, listBusinesses, localPath } from "@/lib/local";
import { ListingCard } from "@/components/local/listing-card";
import { SearchForm } from "@/components/local/search-form";

type Props = { params: Promise<{ category: string }>; searchParams: Promise<{ area?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const cat = getCategory((await params).category);
  const areaKey = (await searchParams).area;
  const area = SUBURBS.find((s) => s.value === areaKey);
  if (!cat) return {};
  return { title: `${cat.name} in ${area?.label ?? LOCAL.areaLine}` };
}

/** Category page: businesses with full sites first, then free listings, A to Z within each. */
export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const areaKey = (await searchParams).area;
  const area = SUBURBS.find((s) => s.value === areaKey);
  const list = listBusinesses({ category: cat.slug, suburb: area?.value });
  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <div className="pl-wrap pl-section pl-stack">
        <nav aria-label="Breadcrumb" className="pl-small">
          <Link className="pl-link" href={localPath()}>
            {LOCAL.name}
          </Link>{" "}
          / {cat.name}
        </nav>
        <h1>
          {cat.name} in {area?.label ?? LOCAL.areaLine}
        </h1>
        <SearchForm category={cat.slug} area={area?.value ?? ""} />
        {list.length === 0 ? (
          <div className="pl-card pl-stack">
            <h2>No {cat.name.toLowerCase()} listed{area ? ` in ${area.label}` : ""} yet</h2>
            <p className="pl-muted">Try the other suburb, or another category below.</p>
            <p>
              <Link className="pl-link" href={localPath(`c/${cat.slug}`)}>
                Show all {cat.name.toLowerCase()}
              </Link>
            </p>
          </div>
        ) : (
          <>
            <p className="pl-small pl-muted" role="status">
              {list.length} {list.length === 1 ? "business" : "businesses"}. Businesses with their own page are listed first, then free
              listings. Businesses marked &ldquo;Wider Cape Town&rdquo; serve a wider area of Cape Town, so check with them first.
            </p>
            <ul className="pl-grid pl-grid-2" role="list">
              {list.map((b) => (
                <li key={b.slug}>
                  <ListingCard business={b} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="pl-wrap pl-section pl-stack">
        <h2>Other categories</h2>
        <ul className="flex flex-wrap gap-2" role="list">
          {others.map((c) => (
            <li key={c.slug}>
              <Link className="pl-chip" style={{ minHeight: 48, padding: "0 16px", fontSize: 15 }} href={localPath(`c/${c.slug}`)}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
