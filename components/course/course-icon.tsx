import { iconFor, tintFor } from "@/lib/courses/catalogue";
import { cn } from "@/lib/utils";

/** Small tinted square with the course's icon. No image bytes, so it stays data-friendly. */
export function CourseIcon({ slug, size = "md", className }: { slug: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const Icon = iconFor(slug);
  const box = { sm: "h-9 w-9 rounded-lg", md: "h-11 w-11 rounded-[10px]", lg: "h-16 w-16 rounded-xl" }[size];
  const icon = { sm: "h-[18px] w-[18px]", md: "h-5 w-5", lg: "h-7 w-7" }[size];
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", box, tintFor(slug), className)} aria-hidden="true">
      <Icon className={icon} strokeWidth={1.5} />
    </span>
  );
}
