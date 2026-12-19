import { cn } from "@/lib/utils";

/**
 * The withAI wordmark: "with" in the display face beside an "AI" tile.
 * Tile colours by ground (docs/brand/BRAND-GUIDE.md, Name and wordmark):
 * light grounds use the side accent; night grounds use marigold.
 * `animate` plays the signature slide-in once (reduced motion shows it in place).
 */
export function Wordmark({
  tone = "light",
  animate = false,
  className,
}: {
  tone?: "light" | "night";
  animate?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.14em] font-display font-extrabold leading-none tracking-[-0.03em]",
        tone === "night" ? "text-night-foreground" : "text-foreground",
        className
      )}
    >
      with
      <span
        className={cn(
          "inline-grid place-items-center rounded-[0.28em] px-[0.24em] pb-[0.12em] pt-[0.1em] font-sans text-[0.8em] font-bold tracking-normal",
          tone === "night" ? "bg-spark text-spark-foreground" : "bg-primary text-primary-foreground",
          animate && "wai-tile-in"
        )}
      >
        AI
      </span>
    </span>
  );
}
