import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type ModelEntity =
  | "service"
  | "category"
  | "machinery"
  | "testing"
  | "portfolio"
  | "gallery";

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const entity = body.entity as ModelEntity;
  const data = body.data;

  try {
    let record: unknown;
    switch (entity) {
      case "service":
        record = await prisma.service.create({ data });
        break;
      case "category":
        record = await prisma.productCategory.create({ data });
        break;
      case "machinery":
        record = await prisma.machinery.create({ data });
        break;
      case "testing":
        record = await prisma.testingEquipment.create({ data });
        break;
      case "portfolio":
        record = await prisma.portfolioProject.create({ data });
        break;
      case "gallery":
        record = await prisma.galleryItem.create({ data });
        break;
      default:
        return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
    }
    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    console.error("Admin content POST error:", err);
    return NextResponse.json({ error: "Failed to create item" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const entity = body.entity as ModelEntity;
  const { id, data } = body;

  try {
    let record: unknown;
    switch (entity) {
      case "service":
        record = await prisma.service.update({ where: { id }, data });
        break;
      case "category":
        record = await prisma.productCategory.update({ where: { id }, data });
        break;
      case "machinery":
        record = await prisma.machinery.update({ where: { id }, data });
        break;
      case "testing":
        record = await prisma.testingEquipment.update({ where: { id }, data });
        break;
      case "portfolio":
        record = await prisma.portfolioProject.update({ where: { id }, data });
        break;
      case "gallery":
        record = await prisma.galleryItem.update({ where: { id }, data });
        break;
      default:
        return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
    }
    return NextResponse.json({ record });
  } catch (err) {
    console.error("Admin content PATCH error:", err);
    return NextResponse.json({ error: "Failed to update item" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity") as ModelEntity;
  const id = searchParams.get("id") || "";

  try {
    switch (entity) {
      case "service":
        await prisma.service.delete({ where: { id } });
        break;
      case "category":
        await prisma.productCategory.delete({ where: { id } });
        break;
      case "machinery":
        await prisma.machinery.delete({ where: { id } });
        break;
      case "testing":
        await prisma.testingEquipment.delete({ where: { id } });
        break;
      case "portfolio":
        await prisma.portfolioProject.delete({ where: { id } });
        break;
      case "gallery":
        await prisma.galleryItem.delete({ where: { id } });
        break;
      default:
        return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin content DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete item" }, { status: 400 });
  }
}
