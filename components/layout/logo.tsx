import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 rounded-md font-bold text-foreground" aria-label="MAI Academy home">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <GraduationCap className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-lg tracking-tight">
        MAI <span className="text-primary">Academy</span>
      </span>
    </Link>
  );
}
