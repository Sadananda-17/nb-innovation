import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/BrandLogo";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Free Food R&D, White Label & FSSAI Consultation",
  description:
    "Book a free consultation with NB INNOVATION (FoodLabX) in Karnataka, India for food R&D, white-label manufacturing, FSSAI labelling, juices, kurkure snacks, frozen foods & packaging.",
  path: "/contact",
  keywords: [
    "contact NB INNOVATION",
    "free food R&D consultation Karnataka",
    "white label food manufacturing enquiry India",
    "FSSAI food labelling consultation Bengaluru",
  ],
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const [services, categories] = await Promise.all([
    prisma.service.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      select: { slug: true, title: true },
    }),
    prisma.productCategory.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      select: { slug: true, name: true },
    }),
  ]);

  return (
    <div className="bg-[#090B0D] py-16 sm:py-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Start Your Food Brand
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Contact NB INNOVATION
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Every enquiry is stored securely in our project platform so our team
            can review your requirements and schedule your free expert
            consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <ContactForm
              services={services.map((s) => ({ slug: s.slug, label: s.title }))}
              categories={categories.map((c) => ({ slug: c.slug, label: c.name }))}
              defaultService={sp.service || ""}
              defaultCategory={sp.category || ""}
            />
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-3xl border border-zinc-800 bg-[#111418] space-y-5">
              <h2 className="text-lg font-bold text-white">
                Direct Founder &amp; Team Contact
              </h2>

              <div className="space-y-4 text-sm">
                <a
                  href="mailto:nandanbandal123@gmail.com"
                  className="flex items-start gap-3 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500">Email</p>
                    <p className="font-medium break-all">nandanbandal123@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+918762784848"
                  className="flex items-start gap-3 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500">Mobile</p>
                    <p className="font-medium">+91 8762784848</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/918762784848"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500">WhatsApp</p>
                    <p className="font-medium">+91 8762784848 (Chat Directly)</p>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500">Instagram</p>
                    <p className="font-medium">@foodtechx.33</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-zinc-400">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-500">Location</p>
                    <p className="text-xs">
                      Karnataka, India &bull; Serving Bengaluru, Mysuru,
                      Hubballi-Dharwad, Belagavi, Mangaluru &amp; Pan-India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
