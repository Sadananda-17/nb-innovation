import type { Metadata } from "next";
import Script from "next/script";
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
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  CORE_SEO_KEYWORDS,
  buildOrganizationJsonLd,
} from "@/lib/seo";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "NB INNOVATION (FoodLabX) | Food R&D, White Label, FSSAI Labelling & Manufacturing",
    template: "%s | NB INNOVATION (FoodLabX)",
  },
  description:
    "Food product R&D, white-label & private-label manufacturing, FSSAI food labelling, fruit juices, kurkure snacks, frozen foods, millet mixes, testing & packaging in Karnataka, India.",
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: "Nandan Bandal — NB INNOVATION", url: SITE_URL }],
  creator: "NB INNOVATION",
  publisher: "NB INNOVATION",
  category: "Food Technology & Manufacturing Consultancy",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/logo.svg" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  openGraph: {
    title:
      "NB INNOVATION (FoodLabX) — Food R&D, White Label, FSSAI Labelling & Manufacturing",
    description:
      "End-to-end food technology consultancy in Karnataka & India: Food R&D, recipe formulation, white-label manufacturing, FSSAI labelling, juices, kurkure snacks, frozen foods & packaging.",
    url: SITE_URL,
    siteName: "NB INNOVATION (FoodLabX)",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "NB INNOVATION (FoodLabX) — Food R&D, White Label & FSSAI Labelling in India",
    description:
      "From food idea to retail brand: Food R&D, white-label manufacturing, FSSAI labelling, juices, kurkure snacks, frozen items & machinery setup.",
  },
};

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-NJQPFEGK2H";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${jakarta.variable} ${inter.variable} ${devanagari.variable} ${kannada.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <JsonLd data={buildOrganizationJsonLd()} />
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
