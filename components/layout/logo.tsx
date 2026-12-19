import Link from "next/link";
import { Blocks, GraduationCap } from "lucide-react";
import { brand, type Side } from "@/lib/brand";

const ICONS = { skills: GraduationCap, studio: Blocks } as const;

/** Wordmark for one side, linking to that side's home. Name comes from lib/brand.ts. */
export function Logo({ side = "skills" }: { side?: Side }) {
  const b = brand[side];
  const Icon = ICONS[side];
  return (
    <Link
      href={b.basePath}
      className="inline-flex min-h-11 items-center gap-2 rounded-md text-[17px] font-semibold leading-none text-foreground"
      aria-label={`${b.name} home`}
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
      {b.name}
    </Link>
  );
}
