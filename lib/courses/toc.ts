/**
 * Builds an "On this page" list from a lesson's <h3> section headings and
 * gives each heading an id to jump to. Headings that are the title of a
 * nested card (e.g. "❌ Vague" / "✅ R.T.F." examples, upsell cards) are left out.
 */
export type TocItem = { id: string; text: string };

const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();

export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/(<div class="card[^"]*">\s*)?<h3>([\s\S]*?)<\/h3>/g, (match, cardOpen: string | undefined, inner: string) => {
    if (cardOpen) return match;
    const text = decode(inner);
    if (!text) return match;
    let id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) || "section";
    while (used.has(id)) id += "-2";
    used.add(id);
    toc.push({ id, text });
    return `<h3 id="${id}">${inner}</h3>`;
  });
  return { html: out, toc };
}
