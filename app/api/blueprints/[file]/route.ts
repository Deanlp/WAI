import { NextResponse, type NextRequest } from "next/server";
import catalog from "@/content/catalog.json";
import get1LeadForm from "@/content/blueprints/get-1-lead-tally-form.json";
import get1LeadMake from "@/content/blueprints/get-1-lead-tally-to-email.json";
import getMoreLeadsMake from "@/content/blueprints/get-more-leads-tally-to-email.json";
import leadsToSheet from "@/content/blueprints/leads-to-google-sheet.json";
import whatsappLeadsToSheet from "@/content/blueprints/whatsapp-leads-to-sheet-and-email.json";
import whatsappLeadQualifier from "@/content/blueprints/whatsapp-lead-qualifier.json";
import quoteRequestToAiDraft from "@/content/blueprints/quote-request-to-ai-draft.json";
import reviewRequestAfterJob from "@/content/blueprints/review-request-after-job.json";
import followUpSequence from "@/content/blueprints/follow-up-sequence-24h-3d-7d.json";
import { getCourseBySlug, hasCourseAccess } from "@/lib/courses/queries";
import { createAdminClient } from "@/lib/supabase/admin";
import { getUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Bundled copies, used if the file hasn't been uploaded to Storage yet. */
const BUNDLED: Record<string, unknown> = {
  "get-1-lead-tally-form.json": get1LeadForm,
  "get-1-lead-tally-to-email.json": get1LeadMake,
  "get-more-leads-tally-to-email.json": getMoreLeadsMake,
  "leads-to-google-sheet.json": leadsToSheet,
  "whatsapp-leads-to-sheet-and-email.json": whatsappLeadsToSheet,
  "whatsapp-lead-qualifier.json": whatsappLeadQualifier,
  "quote-request-to-ai-draft.json": quoteRequestToAiDraft,
  "review-request-after-job.json": reviewRequestAfterJob,
  "follow-up-sequence-24h-3d-7d.json": followUpSequence,
};

/**
 * GET /api/blueprints/<file>.json
 * Checks the learner has access to the course the blueprint belongs to, then
 * redirects to a 5-minute signed URL for course-assets/blueprints/<file> in
 * Supabase Storage (falls back to the bundled copy).
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = catalog.blueprints.find((b) => b.file === file);
  if (!entry) return new NextResponse("Not found", { status: 404 });

  const user = await getUser();
  if (!user) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirect", `/courses/${entry.course}`);
    return NextResponse.redirect(url);
  }

  const course = await getCourseBySlug(entry.course);
  if (!course || !(await hasCourseAccess(course))) {
    return NextResponse.redirect(new URL(course?.is_free ? `/courses/${entry.course}` : `/checkout/${entry.course}`, request.url));
  }

  try {
    const { data } = await createAdminClient()
      .storage.from("course-assets")
      .createSignedUrl(`blueprints/${entry.file}`, 300, { download: entry.file });
    if (data?.signedUrl) return NextResponse.redirect(data.signedUrl);
  } catch {
    // fall through to bundled copy
  }

  return new NextResponse(JSON.stringify(BUNDLED[entry.file], null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${entry.file}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
