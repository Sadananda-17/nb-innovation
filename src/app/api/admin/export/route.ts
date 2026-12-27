import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSessionUser();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { username: true } },
      project: true,
    },
  });

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "NB INNOVATION";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Enquiries & Projects");
  sheet.columns = [
    { header: "Customer Name", key: "name", width: 22 },
    { header: "Username", key: "username", width: 16 },
    { header: "Mobile Number", key: "mobile", width: 16 },
    { header: "Email", key: "email", width: 28 },
    { header: "Brand Name", key: "brandName", width: 22 },
    { header: "Interested Service", key: "serviceSlug", width: 28 },
    { header: "Product Category", key: "categorySlug", width: 22 },
    { header: "Project Description", key: "description", width: 42 },
    { header: "Enquiry Date", key: "enquiryDate", width: 16 },
    { header: "Project Start Date", key: "startDate", width: 18 },
    { header: "Expected Finish Date", key: "expectedFinishDate", width: 20 },
    { header: "Current Status", key: "status", width: 24 },
  ];

  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF059669" },
  };

  for (const e of enquiries) {
    sheet.addRow({
      name: e.name,
      username: e.user?.username || "Guest",
      mobile: e.mobile,
      email: e.email,
      brandName: e.brandName || "-",
      serviceSlug: e.serviceSlug || "-",
      categorySlug: e.categorySlug || "-",
      description: e.description,
      enquiryDate: e.createdAt.toISOString().split("T")[0],
      startDate: e.project?.startDate
        ? e.project.startDate.toISOString().split("T")[0]
        : "-",
      expectedFinishDate: e.project?.expectedFinishDate
        ? e.project.expectedFinishDate.toISOString().split("T")[0]
        : "-",
      status: e.project?.status || e.status,
    });
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="nb-innovation-enquiries-${new Date()
        .toISOString()
        .slice(0, 10)}.xlsx"`,
    },
  });
}
