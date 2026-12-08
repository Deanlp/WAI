import type { TocItem } from "@/lib/courses/toc";

/** "On this page" list for a lesson. Sticky in the right column on wide screens. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page">
      <p className="text-sm font-medium">On this page</p>
      <ol className="mt-3 space-y-1 border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l border-transparent py-1 pl-3 text-sm leading-snug text-muted-foreground hover:border-foreground hover:text-foreground"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
