import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSessionUser();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [
    enquiries,
    projects,
    clients,
    services,
    categories,
    machinery,
    testingEquipment,
    portfolio,
    gallery,
  ] = await Promise.all([
    prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { username: true, fullName: true } }, project: true },
    }),
    prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        client: { select: { fullName: true, username: true, email: true, mobile: true } },
        updates: { orderBy: { createdAt: "desc" } },
      },
    }),
    prisma.user.findMany({
      where: { role: "CLIENT" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        username: true,
        email: true,
        mobile: true,
        createdAt: true,
        _count: { select: { enquiries: true, projects: true } },
      },
    }),
    prisma.service.findMany({ orderBy: { order: "asc" } }),
    prisma.productCategory.findMany({ orderBy: { order: "asc" } }),
    prisma.machinery.findMany({ orderBy: { order: "asc" } }),
    prisma.testingEquipment.findMany({ orderBy: { order: "asc" } }),
    prisma.portfolioProject.findMany({ orderBy: { order: "asc" } }),
    prisma.galleryItem.findMany({ orderBy: { order: "asc" } }),
  ]);

  const stats = {
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === "Enquiry Received").length,
    activeProjects: projects.filter((p) => p.status !== "Completed").length,
    completedProjects: projects.filter((p) => p.status === "Completed").length,
    totalClients: clients.length,
  };

  return NextResponse.json({
    stats,
    enquiries,
    projects,
    clients,
    services,
    categories,
    machinery,
    testingEquipment,
    portfolio,
    gallery,
  });
}
