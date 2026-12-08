import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatZAR } from "@/lib/utils";
import type { CourseSummary } from "@/lib/courses/queries";
import { placementFor } from "@/lib/courses/catalogue";

export function CourseCard({ course, enrolled = false }: { course: CourseSummary; enrolled?: boolean }) {
  const href = `/courses/${course.slug}`;
  const bestFor = placementFor(course.slug)?.bestFor;
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          {course.is_free ? <Badge variant="free">Free</Badge> : <Badge variant="secondary">Once-off</Badge>}
          <span className="text-xl font-medium tabular" aria-label={course.is_free ? "Price: free" : `Price: ${formatZAR(course.price_zar)}`}>
            {formatZAR(course.price_zar)}
          </span>
        </div>
        <CardTitle className="pt-3 text-xl">
          <Link href={href} className="hover:underline">
            {course.title}
          </Link>
        </CardTitle>
        {course.outcome ? (
          <p className="text-[15px] leading-relaxed text-foreground">
            <span className="font-medium">You&apos;ll finish with:</span>{" "}
            <span className="text-muted-foreground">{course.outcome}</span>
          </p>
        ) : (
          <CardDescription className="text-[15px] leading-relaxed">{course.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="mt-auto space-y-4">
        {bestFor && (
          <p className="border-l-2 border-primary/40 pl-3 text-sm leading-relaxed">
            <span className="font-medium">Best for:</span> <span className="text-muted-foreground">{bestFor}</span>
          </p>
        )}
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-subtle tabular">
          {course.duration_label && (
            <li className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {course.duration_label}
            </li>
          )}
          <li className="inline-flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {course.lesson_count} {course.is_free ? "lessons" : "modules"}
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 sm:flex-row">
        <Button asChild variant="outline" className="w-full sm:flex-1">
          <Link href={href}>View course</Link>
        </Button>
        {course.is_free ? (
          <Button asChild className="w-full sm:flex-1">
            <Link href={href}>Start free</Link>
          </Button>
        ) : enrolled ? (
          <Button asChild variant="success" className="w-full sm:flex-1">
            <Link href={href}>Continue</Link>
          </Button>
        ) : (
          <Button asChild className="w-full sm:flex-1">
            <Link href={`/checkout/${course.slug}`}>Buy for {formatZAR(course.price_zar)}</Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
