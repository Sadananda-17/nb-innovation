import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.foodlabx.in"
).replace(/\/+$/, "");

export const SITE_NAME = "NB INNOVATION (FoodLabX)";
export const BRAND_ALT_NAMES = [
  "FoodLabX",
  "NB Innovation",
  "NB Innovation Food Tech",
  "NB INNOVATION Karnataka",
  "FoodLabX India",
];

export const KARNATAKA_CITIES = [
  "Bengaluru",
  "Bangalore",
  "Mysuru",
  "Hubballi-Dharwad",
  "Belagavi",
  "Mangaluru",
  "Davanagere",
  "Shivamogga",
  "Tumakuru",
  "Kalaburagi",
  "Ballari",
  "Vijayapura",
];

export const CORE_SEO_KEYWORDS = [
  // Brand & Core Consultancy
  "NB INNOVATION",
  "FoodLabX",
  "foodlabx.in",
  "Nandan Bandal NB Innovation",
  "food R&D company in Karnataka",
  "food R&D lab Karnataka",
  "food R&D works India",
  "food product development company Karnataka",
  "food product development Bengaluru",
  "new product development food India",
  "food formulation consultant India",
  "recipe development consultant Karnataka",
  "clean label food formulation India",

  // White Label, Private Label & Contract Manufacturing
  "white label food products India",
  "white label food manufacturing Karnataka",
  "private label food manufacturer India",
  "third party food manufacturing Karnataka",
  "contract food manufacturing consultant India",
  "white label snacks and beverages India",
  "white label frozen food manufacturer India",
  "white label protein powder and millet mix India",
  "food production manufacturers Karnataka",
  "food manufacturing consultancy Karnataka",
  "food factory setup consultant India",
  "food processing plant setup Bengaluru",

  // FSSAI, Food Labelling & Packaging
  "best food brand labelling in India",
  "best food labelling company in India",
  "food brand labelling consultant India",
  "food labeling in Karnataka",
  "food labelling consultant Karnataka",
  "FSSAI food labeling services India",
  "FSSAI compliance and nutrition label Karnataka",
  "FSSAI registration and license support Karnataka",
  "nutrition facts table FSSAI India",
  "food packaging design Karnataka",
  "food brand identity and packaging studio India",

  // Snacks, Kurkure & Extruded Items
  "kurkure manufacturing consultancy India",
  "kurkure recipe formulation and extrusion India",
  "extruded puffs and kurkure R&D Karnataka",
  "snack food R&D and chips wafers formulation India",
  "millet snacks product development Karnataka",
  "twin screw extruder snack consultancy India",

  // Juices, Beverages & RTD Drinks
  "fruit juice formulation consultant India",
  "juice manufacturing plant setup Karnataka",
  "RTD beverage R&D company India",
  "cold pressed juice shelf life consultant India",
  "protein beverage formulation India",
  "white label fruit juice and drinks India",

  // Frozen Foods & IQF Items
  "frozen food R&D consultant India",
  "frozen food manufacturing setup Karnataka",
  "frozen paratha formulation and IQF consultancy India",
  "frozen snacks and ready meals product development India",
  "IQF blast freezer food plant consultancy Karnataka",

  // All Other Food Product Categories
  "millet health mix R&D Karnataka",
  "protein powder formulation consultant India",
  "fortified functional food development India",
  "pickles sauces and ketchup formulation India",
  "chutney and dip shelf life consultancy Karnataka",
  "bakery biscuits cookies and chocolate R&D India",
  "ready to eat instant dosa idli mix formulation",
  "instant noodles and soup powder R&D India",
  "spices masala powder and seasoning formulation India",
  "flavoured milk paneer curd dairy alternatives R&D",
  "jaggery powder stevia sugar free sweetener formulation",

  // Testing Equipment & Machinery
  "food testing and shelf life lab Karnataka",
  "food quality assurance and testing equipment India",
  "food processing machinery guidance Karnataka",
  "retort sterilizer pasteurizer homogenizer consultancy India",
];

export const PRODUCT_VERTICAL_SEO_LINKS = [
  {
    name: "Snacks, Chips, Extruded Puffs & Kurkure",
    slug: "snacks",
    keywords:
      "Kurkure formulation, twin-screw extruded puffs, potato & millet chips, seasoning adherence & nitrogen-flushed pouch packaging.",
  },
  {
    name: "Fruit Juices, Protein Shakes & RTD Beverages",
    slug: "beverages",
    keywords:
      "Fruit juice formulation, nectars, RTD beverages, protein drinks, Brix-acid balance, HTST pasteurization & PET bottling guidance.",
  },
  {
    name: "Frozen Parathas, Frozen Snacks & Frozen Ready Meals",
    slug: "frozen-foods",
    keywords:
      "IQF frozen foods, flaky frozen parathas, frozen ready meals, frozen appetizers, freeze-thaw stability & blast-freezer setup.",
  },
  {
    name: "Health, Millet Mixes & Protein Functional Foods",
    slug: "functional-foods",
    keywords:
      "Millet health mixes, whey & plant protein powders, fortified foods, clean-label nutrition & FSSAI health-claim compliance.",
  },
  {
    name: "Pickles, Chutneys, Dips & Tomato Ketchup",
    slug: "pickles-and-sauces",
    keywords:
      "Mango & lemon pickles, gourmet chutneys, dips, tomato ketchup, pH/Aw stability & zero-separation sauce formulation.",
  },
  {
    name: "Bakery, Cookies, Biscuits & Chocolates",
    slug: "bakery-products",
    keywords:
      "Millet cookies, commercial biscuits, tempered chocolates, traditional sweets & crispness-retaining retail packaging.",
  },
  {
    name: "Ready-to-Eat, Instant Dosa/Idli Mixes & Noodles",
    slug: "ready-to-eat-foods",
    keywords:
      "Instant dosa & idli batter mixes, non-fried & millet instant noodles, dry soup powders & retort ambient meals.",
  },
  {
    name: "Spices, Masala Powders & Snack Seasonings",
    slug: "spices-and-seasonings",
    keywords:
      "Regional masala powders, kurkure/snack sprinklers, aroma-locked spice grinding, anti-caking & moisture-barrier pouches.",
  },
  {
    name: "Dairy, Flavoured Milk, Paneer & Curd",
    slug: "dairy-alternatives",
    keywords:
      "Sterilized flavoured milk, plant-based milks, high-yield paneer, probiotic yogurt & high-pressure homogenization.",
  },
  {
    name: "Jaggery Powder, Stevia & Sugar-Free Sweeteners",
    slug: "sweeteners",
    keywords:
      "Free-flowing organic jaggery powder, zero-bitterness stevia blends & diabetic-friendly sugar-free confectionery.",
  },
];

export function absoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(options.path);
  const fullTitle = `${options.title} | NB INNOVATION`;

  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: options.path,
    },
    robots: options.noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : undefined,
    openGraph: {
      title: fullTitle,
      description: options.description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      ...(options.image
        ? {
            images: [
              {
                url: options.image,
                alt: options.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
      ...(options.image ? { images: [options.image] } : {}),
    },
  };
}

export const HOME_FAQS = [
  {
    question:
      "Does NB INNOVATION (FoodLabX) provide food R&D, recipe formulation, and white-label food launch support?",
    answer:
      "Yes. NB INNOVATION supports food startups, D2C brands, and manufacturers across Karnataka and India with end-to-end food R&D, custom recipe formulation, white-label and private-label product development, co-packer/contract manufacturing guidance, packaging design, and retail launch.",
  },
  {
    question:
      "Can you develop commercial fruit juices, RTD beverages, kurkure/extruded snacks, and frozen food items?",
    answer:
      "Yes. Our food technologists specialize in fruit juices, protein & RTD beverages, twin-screw extruded kurkure and puffed snacks, chips, frozen parathas, frozen ready meals, IQF frozen snacks, millet health mixes, pickles, sauces, masala powders, bakery, dairy, and ready-to-eat foods.",
  },
  {
    question:
      "Do you provide FSSAI food labelling, nutrition facts panels, and compliance support in Karnataka & India?",
    answer:
      "Yes. We deliver complete FSSAI food labelling and compliance support across Bengaluru, Mysuru, Hubballi-Dharwad, Belagavi, Mangaluru, and pan-India—covering ingredient sequencing, per-100g nutrition facts tables, allergen warnings, veg/non-veg marks, FSSAI registration readiness, and artwork verification.",
  },
  {
    question:
      "Do you help with white-label / private-label contract manufacturing and food machinery setup?",
    answer:
      "Yes. Whether you want to launch a white-label food brand quickly through vetted co-manufacturers or set up your own food factory, we guide you on machinery selection (twin-screw extruders, HTST pasteurizers, homogenizers, IQF blast freezers, dehydrators, retort autoclaves, PET blow molders), plant workflow, and unit economics.",
  },
  {
    question:
      "How does NB INNOVATION support food quality testing and shelf-life validation?",
    answer:
      "We provide analytical testing and quality-control guidance covering moisture analysis, water activity (Aw), pH, °Brix, Kjeldahl protein, Soxhlet fat, dietary fiber, texture analysis, and packaging seal integrity so your food products stay safe and stable from factory to retail shelf.",
  },
  {
    question: "Which cities in Karnataka and India do you serve?",
    answer:
      "NB INNOVATION works with food entrepreneurs, cloud kitchens, D2C brands, and food factories across Karnataka—including Bengaluru, Mysuru, Hubballi-Dharwad, Belagavi, Mangaluru, Davanagere, Tumakuru, and Shivamogga—as well as clients across India via lab trials, on-site visits, and online consultations.",
  },
];

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: "NB INNOVATION (FoodLabX)",
        alternateName: BRAND_ALT_NAMES,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.svg`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/opengraph-image`,
        description:
          "End-to-end Food Technology R&D, Recipe Formulation, White-Label & Private-Label Manufacturing Consultancy, FSSAI Food Labelling, Machinery Guidance, Shelf-Life Testing, and Packaging Studio in Karnataka, India—covering Juices, Kurkure & Extruded Snacks, Frozen Foods, Millet Mixes, Spices, Pickles, Bakery, Dairy & Ready-to-Eat products.",
        telephone: "+91-8762784848",
        email: "nandanbandal123@gmail.com",
        priceRange: "$$",
        founder: {
          "@type": "Person",
          name: "Nandan Bandal",
          jobTitle: "Founder & Food-Tech Consultant",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        areaServed: [
          {
            "@type": "State",
            name: "Karnataka",
            containedInPlace: { "@type": "Country", name: "India" },
          },
          { "@type": "Country", name: "India" },
          ...KARNATAKA_CITIES.map((city) => ({
            "@type": "City",
            name: city,
          })),
        ],
        sameAs: ["https://www.instagram.com/foodtechx.33"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8762784848",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Kannada"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Food R&D, White Label, FSSAI Labelling, Products & Manufacturing Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Food Product Research & Development (R&D) & Recipe Formulation",
                url: `${SITE_URL}/services/food-product-research-and-development`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "White-Label, Private-Label & Contract Food Manufacturing Consultancy in Karnataka",
                url: `${SITE_URL}/white-label-food-manufacturing`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "FSSAI Food Labelling, Nutrition Facts & Regulatory Compliance Support",
                url: `${SITE_URL}/fssai`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Fruit Juice, Protein Shake & RTD Beverage Development",
                url: `${SITE_URL}/categories/beverages`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Kurkure, Extruded Puffs, Chips & Savoury Snacks R&D",
                url: `${SITE_URL}/categories/snacks`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Frozen Parathas, Frozen Snacks & IQF Ready Meals Development",
                url: `${SITE_URL}/categories/frozen-foods`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Food Packaging Design & Brand Identity",
                url: `${SITE_URL}/services/food-packaging-design`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Food Processing Machinery & Plant Setup Guidance",
                url: `${SITE_URL}/machinery`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Food Testing Equipment & Shelf-Life Quality Support",
                url: `${SITE_URL}/testing-equipment`,
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "NB INNOVATION | FoodLabX",
        alternateName: ["FoodLabX", "NB Innovation"],
        description:
          "Food Product R&D, White-Label Manufacturing Support, FSSAI Food Labelling, Juice, Kurkure Snacks, Frozen Foods & Food Manufacturing Consultancy in Karnataka, India.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.serviceType || service.name,
    url: absoluteUrl(service.path),
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function buildItemListJsonLd(options: {
  name: string;
  path: string;
  items: Array<{ name: string; path: string; description?: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: options.name,
    url: absoluteUrl(options.path),
    numberOfItems: options.items.length,
    itemListElement: options.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildArticleJsonLd(article: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    url: absoluteUrl(article.path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(article.path),
    },
    image: article.image
      ? absoluteUrl(article.image)
      : `${SITE_URL}/opengraph-image`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: "Nandan Bandal",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    ...(article.keywords && article.keywords.length > 0
      ? { keywords: article.keywords.join(", ") }
      : {}),
  };
}
