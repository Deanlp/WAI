import { NextResponse, type NextRequest } from "next/server";
import { SUBURBS, getCategory, localPath } from "@/lib/local";

/**
 * The directory's search form (a plain GET form, so it works without JS)
 * posts here; this sends the visitor to the category page for what they chose.
 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const category = params.get("category") ?? "";
  const area = params.get("area") ?? "";
  if (!getCategory(category)) return NextResponse.redirect(new URL(`${localPath()}#categories`, request.url), 303);
  const dest = new URL(localPath(`c/${category}`), request.url);
  if (SUBURBS.some((s) => s.value === area)) dest.searchParams.set("area", area);
  return NextResponse.redirect(dest, 303);
}
