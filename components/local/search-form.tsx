import { Search } from "lucide-react";
import { CATEGORIES, SUBURBS, localPath } from "@/lib/local";

/** Category and suburb search. A plain GET form: works without JavaScript. */
export function SearchForm({ category = "", area = "" }: { category?: string; area?: string }) {
  return (
    <form action={localPath("find")} method="get" className="pl-search" role="search" aria-label="Find a local business">
      <div className="pl-field">
        <label htmlFor="search-category">What do you need?</label>
        <select id="search-category" name="category" className="pl-input" defaultValue={category} required>
          <option value="" disabled>
            Choose a category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="pl-field">
        <label htmlFor="search-area">Where?</label>
        <select id="search-area" name="area" className="pl-input" defaultValue={area}>
          <option value="">Pinelands or Thornton</option>
          {SUBURBS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="pl-btn pl-btn-brand">
        <Search aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
