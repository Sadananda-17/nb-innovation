import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [user, enquiries, projects, notifications] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        fullName: true,
        username: true,
        email: true,
        mobile: true,
        role: true,
        createdAt: true,
      },
    }),
    prisma.enquiry.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.project.findMany({
      where: { clientId: session.userId },
      orderBy: { updatedAt: "desc" },
      include: {
        updates: { orderBy: { createdAt: "desc" } },
      },
    }),
    prisma.notification.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  return NextResponse.json({ user, enquiries, projects, notifications });
}
