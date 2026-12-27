import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const project = await prisma.project.create({
    data: {
      clientId: body.clientId,
      title: body.title,
      serviceSlug: body.serviceSlug || "",
      categorySlug: body.categorySlug || "",
      status: body.status || "Enquiry Received",
      startDate: body.startDate ? new Date(body.startDate) : new Date(),
      expectedFinishDate: body.expectedFinishDate
        ? new Date(body.expectedFinishDate)
        : null,
      progressPercent: Number(body.progressPercent || 15),
      assignedStaff: body.assignedStaff || "Nandan Bandal",
      summary: body.summary || "",
    },
  });

  await prisma.projectUpdate.create({
    data: {
      projectId: project.id,
      status: project.status,
      note: body.initialNote || "Project created by NB INNOVATION team.",
      createdBy: session.fullName,
    },
  });

  return NextResponse.json({ project }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { id, status, progressPercent, expectedFinishDate, note } = body;

  const project = await prisma.project.update({
    where: { id },
    data: {
      status: status ?? undefined,
      progressPercent:
        progressPercent !== undefined ? Number(progressPercent) : undefined,
      expectedFinishDate: expectedFinishDate
        ? new Date(expectedFinishDate)
        : undefined,
    },
  });

  if (note || status) {
    await prisma.projectUpdate.create({
      data: {
        projectId: project.id,
        status: project.status,
        note: note || `Status updated to ${project.status}`,
        createdBy: session.fullName,
      },
    });
  }

  await prisma.notification.create({
    data: {
      userId: project.clientId,
      title: `Project Update: ${project.title}`,
      message: note || `Your project status is now "${project.status}".`,
    },
  });

  return NextResponse.json({ project });
}
