import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-md text-[17px] font-semibold leading-none text-foreground"
      aria-label="MAI Academy home"
    >
      <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
        <GraduationCap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
      MAI Academy
    </Link>
  );
}
