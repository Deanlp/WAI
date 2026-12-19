import { LOOKS, lookHref, type LookChoice, type LookKey } from "@/lib/local";
import { LookMemory } from "./look-memory";

/**
 * Review bar: switches every business page between the looks. Each link is the
 * page itself with ?look=, so it works with one tap and without JS; LookMemory
 * then keeps the pick for the other business pages.
 */
export function LookSwitcher({ choice, shown, slug }: { choice: LookChoice; shown: LookKey; slug: string }) {
  const shownLook = LOOKS.find((l) => l.key === shown);
  const items: { key: LookChoice; text: string }[] = [
    { key: "matched", text: "Matched to business" },
    ...LOOKS.map((l) => ({ key: l.key, text: l.letter ? `${l.letter}. ${l.label}` : l.label })),
  ];
  return (
    <nav className="lk-switcher" aria-label="Review: choose a look">
      <LookMemory choice={choice} />
      <div className="pl-wrap lk-switcher-inner">
        <p className="lk-switcher-label">
          Review look: <strong>{shownLook?.letter ? `${shownLook.letter}. ` : ""}{shownLook?.label}</strong>
          {choice === "matched" ? " (matched)" : ""}
        </p>
        <ul className="lk-switcher-list">
          {items.map((i) => (
            <li key={i.key}>
              <a href={lookHref(slug, i.key)} className="lk-switcher-link" aria-current={i.key === choice ? "true" : undefined}>
                {i.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
