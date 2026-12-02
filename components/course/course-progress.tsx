import { Progress } from "@/components/ui/progress";

export function CourseProgress({ done, total, percent, label = "Course progress" }: { done: number; total: number; percent: number; label?: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          {done} of {total} done · <strong className="text-foreground">{percent}%</strong>
        </span>
      </div>
      <Progress value={percent} aria-label={`${label}: ${percent}% complete`} />
    </div>
  );
}
