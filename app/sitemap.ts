import type { MetadataRoute } from "next";
import { appUrl } from "@/config";
import { getAllDevelopments } from "@/lib/db/queries/developments";
import { LISTINGS } from "@/lib/listings";

export const revalidate = 3600;

const STATIC_ROUTES = [
  "/",
  "/developments",
  "/services",
  "/about",
  "/careers",
  "/contact",
  "/faq",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: appUrl(route),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const seen = new Set<string>();
  try {
    const developments = await getAllDevelopments();
    for (const d of developments) {
      seen.add(d.slug);
      entries.push({
        url: appUrl(`/developments/${d.slug}`),
        lastModified: d.updatedAt ?? d.createdAt ?? undefined,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      });
    }
  } catch {
    // Database unavailable (e.g. demo mode): fall back to static routes only.
  }

  for (const l of LISTINGS) {
    if (seen.has(l.slug)) continue;
    entries.push({
      url: appUrl(`/developments/${l.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    });
  }

  return entries;
}
