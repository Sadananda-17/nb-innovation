import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json();

  const updated = await prisma.enquiry.update({
    where: { id },
    data: {
      status: body.status ?? undefined,
      assignedTo: body.assignedTo ?? undefined,
      internalNotes: body.internalNotes ?? undefined,
    },
  });

  if (body.convertToProject && updated.userId) {
    const existing = await prisma.project.findUnique({
      where: { enquiryId: updated.id },
    });
    if (!existing) {
      const proj = await prisma.project.create({
        data: {
          enquiryId: updated.id,
          clientId: updated.userId,
          title: updated.brandName
            ? `${updated.brandName} — Food Development`
            : `${updated.name} — Food Project`,
          serviceSlug: updated.serviceSlug,
          categorySlug: updated.categorySlug,
          status: updated.status,
          startDate: new Date(),
          progressPercent: 20,
          assignedStaff: updated.assignedTo || "Nandan Bandal",
          summary: updated.description,
        },
      });
      await prisma.projectUpdate.create({
        data: {
          projectId: proj.id,
          status: updated.status,
          note: "Project record initialized from enquiry.",
          createdBy: session.fullName,
        },
      });
    }
  }

  return NextResponse.json({ enquiry: updated });
}
