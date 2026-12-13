import { LOOKS, localPath, type LookChoice, type LookKey } from "@/lib/local";

/**
 * Review bar: switches every business page between the looks. Plain links to
 * /local/look, which keeps the choice in a cookie, so it works without JS.
 */
export function LookSwitcher({ choice, shown, slug }: { choice: LookChoice; shown: LookKey; slug: string }) {
  const back = localPath(`b/${slug}`);
  const href = (set: string) => `${localPath("look")}?set=${set}&back=${encodeURIComponent(back)}`;
  const shownLook = LOOKS.find((l) => l.key === shown);
  const items: { key: string; text: string }[] = [
    { key: "matched", text: "Matched to business" },
    ...LOOKS.map((l) => ({ key: l.key, text: l.letter ? `${l.letter}. ${l.label}` : l.label })),
  ];
  return (
    <nav className="lk-switcher" aria-label="Review: choose a look">
      <div className="pl-wrap lk-switcher-inner">
        <p className="lk-switcher-label">
          Review look: <strong>{shownLook?.letter ? `${shownLook.letter}. ` : ""}{shownLook?.label}</strong>
          {choice === "matched" ? " (matched)" : ""}
        </p>
        <ul className="lk-switcher-list">
          {items.map((i) => (
            <li key={i.key}>
              <a href={href(i.key)} className="lk-switcher-link" aria-current={i.key === choice ? "true" : undefined}>
                {i.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
