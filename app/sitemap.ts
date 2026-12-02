import type { MetadataRoute } from "next";
import catalog from "@/content/catalog.json";
import { appUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = appUrl();
  const staticRoutes = ["", "/courses", "/privacy-policy", "/terms", "/login", "/signup"];
  return [
    ...staticRoutes.map((p) => ({ url: `${base}${p}` })),
    ...catalog.courses.map((c) => ({ url: `${base}/courses/${c.slug}` })),
  ];
}
