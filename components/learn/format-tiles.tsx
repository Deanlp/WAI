import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { learningFormats, type LearningFormat } from "@/lib/courses/catalogue";
import { cn } from "@/lib/utils";

type Meta = Partial<Record<LearningFormat["id"], string>>;

/**
 * The three ways to learn, as category tiles (icon, title, one line, a fact
 * such as a price or the next date). Used on the home page, /courses and the dashboard.
 */
export function FormatTiles({ meta = {}, className, compact = false }: { meta?: Meta; className?: string; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-4 md:grid-cols-3", className)}>
      {learningFormats.map((f) => (
        <li key={f.id}>
          <Link
            href={f.href}
            className="group flex h-full flex-col rounded-xl border bg-card p-5 transition-colors hover:border-foreground/25 hover:bg-white focus-visible:border-foreground/25"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-medium leading-snug">{f.title}</h3>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-foreground" aria-hidden="true">
                <f.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
            </div>
            {!compact && <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-muted-foreground md:block">{f.text}</p>}
            <p className={cn("flex items-center justify-between gap-2 text-sm", compact ? "mt-2" : "mt-4 border-t pt-3")}>
              <span className="text-subtle">{meta[f.id] ?? " "}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
