import type { MetadataRoute } from "next";
import catalog from "@/content/catalog.json";
import { appUrl } from "@/lib/env";
import { KITS } from "@/lib/kits";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = appUrl();
  const staticRoutes = ["", "/workshop", "/setup-day", "/courses", "/kits", "/privacy-policy", "/terms", "/login", "/signup"];
  return [
    ...staticRoutes.map((p) => ({ url: `${base}${p}` })),
    ...catalog.courses.map((c) => ({ url: `${base}/courses/${c.slug}` })),
    ...KITS.map((k) => ({ url: `${base}/kits/${k.slug}` })),
  ];
}
