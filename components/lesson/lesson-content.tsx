import { cn } from "@/lib/utils";

/**
 * Renders lesson/course HTML from the database.
 *
 * SECURITY: content_html is authored by the academy (seeded from
 * content/courses/ – never user input) and only writable with the
 * service role, so it is rendered as trusted HTML. If you ever let
 * non-admins edit lesson content, sanitise it first (e.g. with
 * isomorphic-dompurify).
 */
export function LessonContent({ html, isLesson = false, className }: { html: string; isLesson?: boolean; className?: string }) {
  return <div className={cn("lesson-content", isLesson && "is-lesson", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
