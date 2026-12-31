import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/seo";
import { SEO_GUIDES } from "@/lib/guides-data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "daily" },
    {
      path: "/white-label-food-manufacturing",
      priority: 0.95,
      changeFrequency: "weekly",
    },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" },
    { path: "/fssai", priority: 0.95, changeFrequency: "weekly" },
    { path: "/guides", priority: 0.9, changeFrequency: "weekly" },
    ...SEO_GUIDES.map((g) => ({
      path: `/guides/${g.slug}`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    })),
    { path: "/machinery", priority: 0.9, changeFrequency: "weekly" },
    { path: "/categories", priority: 0.9, changeFrequency: "weekly" },
    { path: "/testing-equipment", priority: 0.9, changeFrequency: "weekly" },
    { path: "/journey", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.75, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  try {
    const [services, categories, machinery] = await Promise.all([
      prisma.service.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.productCategory.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.machinery.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    for (const s of services) {
      entries.push({
        url: `${SITE_URL}/services/${s.slug}`,
        lastModified: s.updatedAt || now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    for (const c of categories) {
      entries.push({
        url: `${SITE_URL}/categories/${c.slug}`,
        lastModified: c.updatedAt || now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    for (const m of machinery) {
      entries.push({
        url: `${SITE_URL}/machinery/${m.slug}`,
        lastModified: m.updatedAt || now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  } catch (err) {
    console.error("Sitemap dynamic DB fetch skipped:", err);
  }

  return entries;
}
