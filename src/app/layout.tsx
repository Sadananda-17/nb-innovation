import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Inter,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { Preloader } from "@/components/Preloader";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
});

const kannada = Noto_Sans_Kannada({
  variable: "--font-kannada",
  subsets: ["kannada"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "NB INNOVATION | Food Technology, R&D, FSSAI & Brand Studio",
    template: "%s | NB INNOVATION",
  },
  description:
    "Where Food Ideas Become Future Brands. End-to-end food product R&D, recipe formulation, testing support, FSSAI labelling, machinery guidance, and packaging design by Nandan Bandal.",
  keywords: [
    "NB INNOVATION",
    "Food Product Development",
    "Food Technology Consultancy",
    "Recipe Formulation",
    "FSSAI Labelling Support",
    "Food Packaging Design",
    "Nandan Bandal",
  ],
  openGraph: {
    title: "NB INNOVATION — From Food Idea to Market-Ready Brand",
    description:
      "Complete food innovation ecosystem: R&D, formulation, testing equipment, machinery guidance, FSSAI compliance, and branding.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${devanagari.variable} ${kannada.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090B0D] text-zinc-100">
        <LanguageProvider>
          <Preloader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatbotWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
