import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();

  if (!q || q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const [services, categories, machinery, testing, portfolio] = await Promise.all([
    prisma.service.findMany({
      where: {
        published: true,
        OR: [{ title: { contains: q } }, { shortDesc: { contains: q } }],
      },
      take: 6,
      select: { slug: true, title: true, shortDesc: true },
    }),
    prisma.productCategory.findMany({
      where: {
        published: true,
        OR: [{ name: { contains: q } }, { description: { contains: q } }],
      },
      take: 6,
      select: { slug: true, name: true, description: true },
    }),
    prisma.machinery.findMany({
      where: {
        published: true,
        OR: [{ name: { contains: q } }, { purpose: { contains: q } }],
      },
      take: 5,
      select: { slug: true, name: true, purpose: true },
    }),
    prisma.testingEquipment.findMany({
      where: {
        published: true,
        OR: [{ name: { contains: q } }, { purpose: { contains: q } }],
      },
      take: 5,
      select: { slug: true, name: true, purpose: true },
    }),
    prisma.portfolioProject.findMany({
      where: {
        published: true,
        OR: [{ title: { contains: q } }, { description: { contains: q } }],
      },
      take: 4,
      select: { slug: true, title: true, category: true },
    }),
  ]);

  const results = [
    ...services.map((s) => ({
      type: "Service",
      title: s.title,
      subtitle: s.shortDesc,
      href: `/services/${s.slug}`,
    })),
    ...categories.map((c) => ({
      type: "Category",
      title: c.name,
      subtitle: c.description,
      href: `/categories/${c.slug}`,
    })),
    ...machinery.map((m) => ({
      type: "Machinery",
      title: m.name,
      subtitle: m.purpose,
      href: `/machinery/${m.slug}`,
    })),
    ...testing.map((t) => ({
      type: "Testing Equipment",
      title: t.name,
      subtitle: t.purpose,
      href: `/testing-equipment`,
    })),
    ...portfolio.map((p) => ({
      type: "Portfolio",
      title: p.title,
      subtitle: p.category,
      href: `/portfolio`,
    })),
  ];

  return NextResponse.json({ results });
}
