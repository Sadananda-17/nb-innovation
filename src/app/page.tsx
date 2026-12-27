import React from "react";
import { prisma } from "@/lib/prisma";
import { HomeClient } from "@/components/HomeClient";

export const revalidate = 60;

export default async function HomePage() {
  const [services, categories, testingEquipment, machinery, portfolio, gallery] =
    await Promise.all([
      prisma.service.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: { id: true, slug: true, title: true, shortDesc: true },
      }),
      prisma.productCategory.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        include: {
          products: {
            where: { published: true },
            select: {
              id: true,
              name: true,
              description: true,
              imageUrl: true,
            },
          },
        },
      }),
      prisma.testingEquipment.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          name: true,
          category: true,
          purpose: true,
          imageUrl: true,
        },
      }),
      prisma.machinery.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          name: true,
          purpose: true,
          workingPrinciple: true,
          application: true,
          supportedCategories: true,
          imageUrl: true,
        },
      }),
      prisma.portfolioProject.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          category: true,
          clientType: true,
          isIllustrative: true,
          description: true,
          imageUrl: true,
        },
      }),
      prisma.galleryItem.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          category: true,
          imageUrl: true,
          caption: true,
        },
      }),
    ]);

  return (
    <HomeClient
      services={services}
      categories={categories}
      testingEquipment={testingEquipment}
      machinery={machinery}
      portfolio={portfolio}
      gallery={gallery}
    />
  );
}
