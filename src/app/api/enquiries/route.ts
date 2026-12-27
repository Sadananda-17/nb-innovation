import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const enquirySchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Valid email is required"),
  mobile: z.string().min(8, "Valid mobile number is required").max(20),
  brandName: z.string().max(120).optional().default(""),
  businessType: z.string().max(80).optional().default("Startup / Entrepreneur"),
  serviceSlug: z.string().max(120).optional().default(""),
  categorySlug: z.string().max(120).optional().default(""),
  description: z.string().min(10, "Please describe your project idea (min 10 characters)").max(4000),
  requirements: z.string().max(2000).optional().default(""),
  consultationMethod: z.string().max(60).optional().default("Video Call"),
});

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const service = searchParams.get("service") || "";
  const status = searchParams.get("status") || "";
  const q = searchParams.get("q") || "";

  if (session.role === "ADMIN" || session.role === "STAFF") {
    const where: Record<string, unknown> = {};
    if (service) where.serviceSlug = service;
    if (status) where.status = status;
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { email: { contains: q } },
        { brandName: { contains: q } },
        { description: { contains: q } },
      ];
    }

    const enquiries = await prisma.enquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { project: true },
    });
    return NextResponse.json({ enquiries });
  }

  const enquiries = await prisma.enquiry.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    include: { project: true },
  });

  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const rl = checkRateLimit(`enquiry:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry data" },
        { status: 400 }
      );
    }

    const session = await getSessionUser();
    const data = parsed.data;

    const enquiry = await prisma.enquiry.create({
      data: {
        userId: session?.userId || null,
        name: data.name.trim(),
        email: data.email.toLowerCase().trim(),
        mobile: data.mobile.trim(),
        brandName: data.brandName.trim(),
        businessType: data.businessType,
        serviceSlug: data.serviceSlug,
        categorySlug: data.categorySlug,
        description: data.description.trim(),
        requirements: data.requirements.trim(),
        consultationMethod: data.consultationMethod,
        status: "Enquiry Received",
      },
    });

    if (session?.userId) {
      await prisma.notification.create({
        data: {
          userId: session.userId,
          title: "Enquiry Received",
          message: `We received your enquiry${data.brandName ? ` for ${data.brandName}` : ""}. Our team will review it shortly.`,
        },
      });
    }

    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (err) {
    console.error("Enquiry POST error:", err);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again." },
      { status: 500 }
    );
  }
}
