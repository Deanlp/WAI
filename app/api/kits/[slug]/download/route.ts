import { NextResponse, type NextRequest } from "next/server";
import { getKitCopy } from "@/lib/kits";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, getUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * GET /api/kits/<slug>/download
 * Checks the signed-in user bought the kit (kit_purchases, read through RLS
 * as the user), then redirects to a 5-minute signed URL for the kit's file
 * in the private course-assets bucket. The file path comes from the kits
 * table, never from the request.
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getKitCopy(slug)) return new NextResponse("Not found", { status: 404 });

  const user = await getUser();
  if (!user) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirect", "/dashboard#my-kits");
    return NextResponse.redirect(url);
  }

  const supabase = await createClient();
  const { data: kit } = await supabase.from("kits").select("id, slug, file_path").eq("slug", slug).maybeSingle();
  if (!kit) return new NextResponse("Not found", { status: 404 });

  const { data: purchase } = await supabase
    .from("kit_purchases")
    .select("id")
    .eq("user_id", user.id)
    .eq("kit_id", kit.id)
    .maybeSingle();
  if (!purchase) return NextResponse.redirect(new URL(`/kits/${slug}`, request.url));

  if (kit.file_path) {
    try {
      const fileName = kit.file_path.split("/").pop() ?? `${slug}`;
      const { data } = await createAdminClient()
        .storage.from("course-assets")
        .createSignedUrl(kit.file_path, 300, { download: fileName });
      if (data?.signedUrl) return NextResponse.redirect(data.signedUrl);
    } catch (e) {
      console.error("[kit-download] signed URL failed", { slug, e });
    }
  }

  // Bought, but the file isn't uploaded (or storage failed). Never leave the
  // buyer guessing: say so and how to get help.
  console.error("[kit-download] file missing", { slug, file: kit.file_path });
  return new NextResponse(
    "Your kit is paid for, but the download isn't available right now. Please email us with your order number and we'll send it to you.",
    { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "private, no-store" } }
  );
}
