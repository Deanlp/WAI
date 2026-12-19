import Link from "next/link";
import { brand, type Side } from "@/lib/brand";
import { Wordmark } from "./wordmark";

/** withAI wordmark plus the side's label, linking to that side's home. Names come from lib/brand.ts. */
export function Logo({ side = "skills" }: { side?: Side }) {
  const b = brand[side];
  return (
    <Link href={b.basePath} className="inline-flex min-h-11 items-center gap-2.5 rounded-md" aria-label={`${b.name} home`}>
      <Wordmark animate className="text-[26px]" />
      <span className="border-l border-border pl-2.5 text-[15px] font-medium leading-none text-muted-foreground">{b.label}</span>
    </Link>
  );
}
