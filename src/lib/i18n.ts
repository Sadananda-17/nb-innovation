export type Locale = "en" | "hi" | "kn";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  kn: "ಕನ್ನಡ",
};

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    categories: string;
    journey: string;
    fssai: string;
    machinery: string;
    testing: string;
    portfolio: string;
    gallery: string;
    contact: string;
    clientPortal: string;
    admin: string;
    search: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    tagline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statClients: string;
    statServices: string;
    statCategories: string;
  };
  sections: {
    visionTitle: string;
    visionQuote: string;
    visionCard1Title: string;
    visionCard1Desc: string;
    visionCard2Title: string;
    visionCard2Desc: string;
    visionCard3Title: string;
    visionCard3Desc: string;
    servicesTitle: string;
    servicesSubtitle: string;
    servicesExplore: string;
    servicesViewAll: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    categoriesHint: string;
    categoriesViewAll: string;
    journeyTitle: string;
    journeySubtitle: string;
    fssaiBadge: string;
    fssaiTitle: string;
    fssaiSubtitle: string;
    testingTitle: string;
    testingSubtitle: string;
    machineryTitle: string;
    machinerySubtitle: string;
    machineryFlipHint: string;
    founderTitle: string;
    founderRole: string;
    galleryTitle: string;
    gallerySubtitle: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    whyTitle: string;
    whyPoints: string[];
    trustTitle: string;
    trustSubtitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  chatbot: {
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    voiceStart: string;
    voiceStop: string;
    voiceUnsupported: string;
    send: string;
  };
}

export const DICTIONARY: Record<Locale, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      categories: "Categories",
      journey: "Journey",
      fssai: "FSSAI",
      machinery: "Machinery",
      testing: "Testing Lab",
      portfolio: "Portfolio",
      gallery: "Gallery",
      contact: "Contact",
      clientPortal: "Client Portal",
      admin: "Admin",
      search: "Search",
      cta: "Free Consultation",
    },
    hero: {
      badge: "FOOD TECHNOLOGY & BRAND ECOSYSTEM",
      titleLine1: "Where Food Ideas",
      titleLine2: "Become Future Brands.",
      tagline: "Food Innovation. Science. Brand Excellence.",
      subtitle:
        "We help transform food ideas into professionally developed, tested, compliant, packaged and market-ready products and brands.",
      primaryCta: "Start Your Food Brand",
      secondaryCta: "Explore 11-Stage Journey",
      statClients: "100+ Clients Served",
      statServices: "15 Specialized Services",
      statCategories: "10 Product Categories",
    },
    sections: {
      visionTitle: "Our Central Vision & Promise",
      visionQuote:
        "We help turn food ideas into real products and real products into meaningful brands.",
      visionCard1Title: "Science-First R&D",
      visionCard1Desc:
        "Commercial formulation, shelf-life stability, and repeatable batch SOPs.",
      visionCard2Title: "FSSAI & Testing",
      visionCard2Desc:
        "Analytical quality checks and compliant labelling built for retail trust.",
      visionCard3Title: "Brand & Launch",
      visionCard3Desc:
        "Packaging design, machinery guidance, and go-to-market execution.",
      servicesTitle: "Complete End-to-End Food Innovation Services",
      servicesSubtitle:
        "From R&D and commercial recipe formulation to FSSAI labelling, packaging design, and market launch.",
      servicesExplore: "Explore Service",
      servicesViewAll: "View All 15 Services",
      categoriesTitle: "Food Product Categories We Develop",
      categoriesSubtitle:
        "Click any category below to reveal all product concepts and formats under it.",
      categoriesHint: "Tap any category to explore sub-products & images",
      categoriesViewAll: "Explore All 10 Categories",
      journeyTitle: "The Idea-to-Market Journey",
      journeySubtitle:
        "11 structured milestones taking your concept from an initial spark to a shelf-ready consumer brand.",
      fssaiBadge: "REGULATORY TRUST & COMPLIANCE",
      fssaiTitle: "FSSAI Compliance & Labelling Excellence",
      fssaiSubtitle:
        "Building a credible food brand starts with regulatory readiness. We guide you through FSSAI documentation, nutritional panels, ingredient declarations, and compliant packaging.",
      testingTitle: "Testing Equipment & Quality Assurance",
      testingSubtitle:
        "Scientific evaluation and analytical rigor that build unshakeable trust with retailers, distributors, and consumers.",
      machineryTitle: "Food Processing Machinery & 3D Tech Showcase",
      machinerySubtitle:
        "Hover to tilt in 3D or click any machine card to flip and inspect working principles & applications.",
      machineryFlipHint: "Click card to flip 3D",
      founderTitle: "Meet Our Founder",
      founderRole: "Founder – NB INNOVATION",
      galleryTitle: "Curated Studio & Lab Gallery",
      gallerySubtitle:
        "A unified visual showcase of our food R&D, testing instruments, processing machinery, and product concepts.",
      portfolioTitle: "Our Work & Development Showcases",
      portfolioSubtitle:
        "Real-world product development pathways and illustrative brand concepts engineered for market readiness.",
      whyTitle: "Why Entrepreneurs & Brands Choose NB INNOVATION",
      whyPoints: [
        "Complete Idea-to-Market Support Under One Roof",
        "Practical Food Science + Creative Brand Thinking",
        "Hands-On Experience Across 100+ Client Projects",
        "Transparent Guidance Without Unverified Claims",
      ],
      trustTitle: "Proven Track Record & Industry Presence",
      trustSubtitle:
        "Built through hands-on food R&D, startup collaborations, industry expos, and practical manufacturing guidance.",
      ctaTitle: "Ready to Turn Your Food Idea Into Reality?",
      ctaSubtitle:
        "Book a free expert consultation with Nandan Bandal and the NB INNOVATION team.",
      ctaButton: "Book Free Consultation",
    },
    chatbot: {
      title: "NB Food-Tech AI",
      subtitle: "Ask about R&D, FSSAI, Machinery & Branding",
      welcome:
        "Hello! I am the NB INNOVATION Food Technology Assistant. Ask me about our 15 services, recipe formulation, FSSAI labelling, packaging, machinery, or starting your food brand.",
      placeholder: "Ask a food innovation question...",
      voiceStart: "Speak",
      voiceStop: "Listening...",
      voiceUnsupported: "Voice input not supported in this browser",
      send: "Send",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      categories: "श्रेणियाँ",
      journey: "विकास यात्रा",
      fssai: "FSSAI अनुपालन",
      machinery: "मशीनरी",
      testing: "टेस्टिंग लैब",
      portfolio: "पोर्टफोलियो",
      gallery: "गैलरी",
      contact: "संपर्क",
      clientPortal: "क्लाइंट पोर्टल",
      admin: "एडमिन",
      search: "खोजें",
      cta: "निःशुल्क परामर्श",
    },
    hero: {
      badge: "फूड टेक्नोलॉजी और ब्रांड इकोसिस्टम",
      titleLine1: "जहाँ फूड आइडिया",
      titleLine2: "भविष्य के ब्रांड बनते हैं।",
      tagline: "फूड इनोवेशन। विज्ञान। ब्रांड उत्कृष्टता।",
      subtitle:
        "हम फूड आइडिया को वैज्ञानिक रूप से विकसित, टेस्टेड, FSSAI-अनुपालित, पैकेज्ड और मार्केट-रेडी प्रोडक्ट और ब्रांड में बदलने में मदद करते हैं।",
      primaryCta: "अपना फूड ब्रांड शुरू करें",
      secondaryCta: "11-चरणीय यात्रा देखें",
      statClients: "100+ क्लाइंट्स",
      statServices: "15 विशेष सेवाएं",
      statCategories: "10 उत्पाद श्रेणियाँ",
    },
    sections: {
      visionTitle: "हमारा विजन और वादा",
      visionQuote:
        "हम फूड आइडिया को वास्तविक उत्पादों और वास्तविक उत्पादों को सार्थक ब्रांड्स में बदलते हैं।",
      visionCard1Title: "विज्ञान-आधारित R&D",
      visionCard1Desc:
        "व्यावसायिक फॉर्मूलेशन, शेल्फ-लाइफ स्थिरता और सटीक बैच SOPs।",
      visionCard2Title: "FSSAI और टेस्टिंग",
      visionCard2Desc:
        "रिटेल विश्वास के लिए विश्लेषणात्मक गुणवत्ता जांच और सही लेबलिंग।",
      visionCard3Title: "ब्रांड और लॉन्च",
      visionCard3Desc:
        "पैकेजिंग डिज़ाइन, मशीनरी मार्गदर्शन और मार्केट लॉन्च रणनीति।",
      servicesTitle: "संपूर्ण फूड इनोवेशन सेवाएं",
      servicesSubtitle:
        "R&D और रेसिपी फॉर्मूलेशन से लेकर FSSAI लेबलिंग, पैकेजिंग डिज़ाइन और मार्केट लॉन्च तक।",
      servicesExplore: "सेवा देखें",
      servicesViewAll: "सभी 15 सेवाएं देखें",
      categoriesTitle: "खाद्य उत्पाद श्रेणियाँ",
      categoriesSubtitle:
        "किसी भी श्रेणी पर क्लिक करें और उसके अंतर्गत आने वाले सभी उत्पाद और चित्र देखें।",
      categoriesHint: "उत्पाद देखने के लिए किसी श्रेणी पर क्लिक करें",
      categoriesViewAll: "सभी 10 श्रेणियाँ देखें",
      journeyTitle: "आइडिया से मार्केट तक की यात्रा",
      journeySubtitle:
        "11 संरचित चरण जो आपके विचार को एक मार्केट-रेडी कंज्यूमर ब्रांड में बदलते हैं।",
      fssaiBadge: "नियामक विश्वास और अनुपालन",
      fssaiTitle: "FSSAI अनुपालन और लेबलिंग उत्कृष्टता",
      fssaiSubtitle:
        "एक विश्वसनीय फूड ब्रांड की शुरुआत सही नियामक तैयारी से होती है। हम FSSAI प्रक्रिया, न्यूट्रिशन पैनल और लेबलिंग में मार्गदर्शन करते हैं।",
      testingTitle: "टेस्टिंग उपकरण और गुणवत्ता जांच",
      testingSubtitle:
        "वैज्ञानिक मूल्यांकन जो रिटेलर्स, डिस्ट्रीब्यूटर्स और उपभोक्ताओं के साथ अटूट विश्वास बनाता है।",
      machineryTitle: "फूड प्रोसेसिंग मशीनरी और 3D टेक शोकेस",
      machinerySubtitle:
        "कार्यप्रणाली और उपयोग देखने के लिए किसी भी मशीन कार्ड को फ्लिप करें।",
      machineryFlipHint: "3D फ्लिप करने के लिए क्लिक करें",
      founderTitle: "हमारे संस्थापक से मिलें",
      founderRole: "संस्थापक – NB INNOVATION",
      galleryTitle: "स्टूडियो और लैब गैलरी",
      gallerySubtitle:
        "हमारे फूड R&D, टेस्टिंग उपकरणों, मशीनरी और उत्पाद अवधारणाओं की एक झलक।",
      portfolioTitle: "हमारा कार्य और केस स्टडी",
      portfolioSubtitle:
        "बाज़ार के लिए तैयार किए गए वास्तविक उत्पाद विकास और ब्रांड अवधारणाएं।",
      whyTitle: "उद्यमी NB INNOVATION को क्यों चुनते हैं",
      whyPoints: [
        "एक ही छत के नीचे संपूर्ण आइडिया-टू-मार्केट सपोर्ट",
        "व्यावहारिक फूड साइंस + क्रिएटिव ब्रांड सोच",
        "100+ क्लाइंट प्रोजेक्ट्स का व्यावहारिक अनुभव",
        "बिना किसी झूठे दावे के पारदर्शी मार्गदर्शन",
      ],
      trustTitle: "विश्वसनीय अनुभव और उद्योग उपस्थिति",
      trustSubtitle:
        "फूड R&D, स्टार्टअप सहयोग, इंडस्ट्री एक्सपो और व्यावहारिक मैन्युफैक्चरिंग मार्गदर्शन से निर्मित।",
      ctaTitle: "क्या आप अपने फूड आइडिया को हकीकत में बदलने के लिए तैयार हैं?",
      ctaSubtitle:
        "नंदन बंदल और NB INNOVATION टीम के साथ निःशुल्क विशेषज्ञ परामर्श बुक करें।",
      ctaButton: "निःशुल्क परामर्श बुक करें",
    },
    chatbot: {
      title: "NB फूड-टेक AI",
      subtitle: "R&D, FSSAI, मशीनरी और ब्रांडिंग के बारे में पूछें",
      welcome:
        "नमस्ते! मैं NB INNOVATION फूड टेक्नोलॉजी असिस्टेंट हूँ। आप हमारी 15 सेवाओं, रेसिपी फॉर्मूलेशन, FSSAI लेबलिंग, पैकेजिंग या मशीनरी के बारे में पूछ सकते हैं।",
      placeholder: "अपना प्रश्न लिखें...",
      voiceStart: "बोलें",
      voiceStop: "सुन रहा हूँ...",
      voiceUnsupported: "इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है",
      send: "भेजें",
    },
  },
  kn: {
    nav: {
      home: "ಮುಖಪುಟ",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      services: "ಸೇವೆಗಳು",
      categories: "ವರ್ಗಗಳು",
      journey: "ಅಭಿವೃದ್ಧಿ ಪಯಣ",
      fssai: "FSSAI ಅನುಸರಣೆ",
      machinery: "ಯಂತ್ರೋಪಕರಣಗಳು",
      testing: "ಪರೀಕ್ಷಾ ಲ್ಯಾಬ್",
      portfolio: "ಪೋರ್ಟ್‌ಫೋಲಿಯೋ",
      gallery: "ಗ್ಯಾಲರಿ",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      clientPortal: "ಕ್ಲೈಂಟ್ ಪೋರ್ಟಲ್",
      admin: "ಅಡ್ಮಿನ್",
      search: "ಹುಡುಕಿ",
      cta: "ಉಚಿತ ಸಮಾಲೋಚನೆ",
    },
    hero: {
      badge: "ಫುಡ್ ಟೆಕ್ನಾಲಜಿ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ಇಕೋಸಿಸ್ಟಮ್",
      titleLine1: "ಆಹಾರದ ಕಲ್ಪನೆಗಳು",
      titleLine2: "ಭವಿಷ್ಯದ ಬ್ರ್ಯಾಂಡ್‌ಗಳಾಗುವ ತಾಣ.",
      tagline: "ಆಹಾರ ನಾವೀನ್ಯತೆ. ವಿಜ್ಞಾನ. ಬ್ರ್ಯಾಂಡ್ ಶ್ರೇಷ್ಠತೆ.",
      subtitle:
        "ನಿಮ್ಮ ಆಹಾರದ ಕಲ್ಪನೆಗಳನ್ನು ವೈಜ್ಞಾನಿಕವಾಗಿ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ, ಪರೀಕ್ಷಿಸಿದ, FSSAI-ಅನುಸರಣೆಯ ಪ್ಯಾಕೇಜ್ಡ್ ಮತ್ತು ಮಾರುಕಟ್ಟೆ-ಸಿದ್ಧ ಉತ್ಪನ್ನಗಳಾಗಿ ಪರಿವರ್ತಿಸಲು ನಾವು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
      primaryCta: "ನಿಮ್ಮ ಫುಡ್ ಬ್ರ್ಯಾಂಡ್ ಪ್ರಾರಂಭಿಸಿ",
      secondaryCta: "11-ಹಂತದ ಪಯಣ ನೋಡಿ",
      statClients: "100+ ಗ್ರಾಹಕರು",
      statServices: "15 ವಿಶೇಷ ಸೇವೆಗಳು",
      statCategories: "10 ಉತ್ಪನ್ನ ವರ್ಗಗಳು",
    },
    sections: {
      visionTitle: "ನಮ್ಮ ದೃಷ್ಟಿಕೋನ ಮತ್ತು ಭರವಸೆ",
      visionQuote:
        "ಆಹಾರದ ಕಲ್ಪನೆಗಳನ್ನು ನೈಜ ಉತ್ಪನ್ನಗಳಾಗಿ ಮತ್ತು ನೈಜ ಉತ್ಪನ್ನಗಳನ್ನು ಅರ್ಥಪೂರ್ಣ ಬ್ರ್ಯಾಂಡ್‌ಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತೇವೆ.",
      visionCard1Title: "ವಿಜ್ಞಾನ-ಆಧಾರಿತ R&D",
      visionCard1Desc:
        "ವಾಣಿಜ್ಯ ಫಾರ್ಮುಲೇಶನ್, ಶೆಲ್ಫ್-ಲೈಫ್ ಸ್ಥಿರತೆ ಮತ್ತು ನಿಖರ ಬ್ಯಾಚ್ SOPಗಳು.",
      visionCard2Title: "FSSAI ಮತ್ತು ಪರೀಕ್ಷೆ",
      visionCard2Desc:
        "ಚಿಲ್ಲರೆ ವಿಶ್ವಾಸಕ್ಕಾಗಿ ಗುಣಮಟ್ಟದ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸರಿಯಾದ ಲೇಬಲಿಂಗ್.",
      visionCard3Title: "ಬ್ರ್ಯಾಂಡ್ ಮತ್ತು ಲಾಂಚ್",
      visionCard3Desc:
        "ಪ್ಯಾಕೇಜಿಂಗ್ ವಿನ್ಯಾಸ, ಯಂತ್ರೋಪಕರಣ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬಿಡುಗಡೆ.",
      servicesTitle: "ಸಂಪೂರ್ಣ ಆಹಾರ ನಾವೀನ್ಯತೆ ಸೇವೆಗಳು",
      servicesSubtitle:
        "R&D ಮತ್ತು ರೆಸಿಪಿ ಫಾರ್ಮುಲೇಶನ್‌ನಿಂದ FSSAI ಲೇಬಲಿಂಗ್, ಪ್ಯಾಕೇಜಿಂಗ್ ವಿನ್ಯಾಸ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬಿಡುಗಡೆಯವರೆಗೆ.",
      servicesExplore: "ಸೇವೆ ನೋಡಿ",
      servicesViewAll: "ಎಲ್ಲಾ 15 ಸೇವೆಗಳನ್ನು ನೋಡಿ",
      categoriesTitle: "ನಾವು ಅಭಿವೃದ್ಧಿಪಡಿಸುವ ಆಹಾರ ವರ್ಗಗಳು",
      categoriesSubtitle:
        "ಯಾವುದೇ ವರ್ಗವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಅದರ ಅಡಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಚಿತ್ರಗಳನ್ನು ನೋಡಿ.",
      categoriesHint: "ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಲು ವರ್ಗದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ",
      categoriesViewAll: "ಎಲ್ಲಾ 10 ವರ್ಗಗಳನ್ನು ನೋಡಿ",
      journeyTitle: "ಕಲ್ಪನೆಯಿಂದ ಮಾರುಕಟ್ಟೆಯವರೆಗಿನ ಪಯಣ",
      journeySubtitle:
        "ನಿಮ್ಮ ಕಲ್ಪನೆಯನ್ನು ಗ್ರಾಹಕ ಬ್ರ್ಯಾಂಡ್ ಆಗಿ ಪರಿವರ್ತಿಸುವ 11 ವ್ಯವಸ್ಥಿತ ಹಂತಗಳು.",
      fssaiBadge: "ನಿಯಂತ್ರಕ ವಿಶ್ವಾಸ ಮತ್ತು ಅನುಸರಣೆ",
      fssaiTitle: "FSSAI ಅನುಸರಣೆ ಮತ್ತು ಲೇಬಲಿಂಗ್ ಶ್ರೇಷ್ಠತೆ",
      fssaiSubtitle:
        "ವಿಶ್ವಾಸಾರ್ಹ ಆಹಾರ ಬ್ರ್ಯಾಂಡ್ ನಿರ್ಮಾಣವು ಸರಿಯಾದ ನಿಯಂತ್ರಕ ಸಿದ್ಧತೆಯೊಂದಿಗೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
      testingTitle: "ಪರೀಕ್ಷಾ ಉಪಕರಣಗಳು ಮತ್ತು ಗುಣಮಟ್ಟ ಭರವಸೆ",
      testingSubtitle:
        "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಗ್ರಾಹಕರೊಂದಿಗೆ ಅಚಲ ವಿಶ್ವಾಸವನ್ನು ನಿರ್ಮಿಸುವ ವೈಜ್ಞಾನಿಕ ಮೌಲ್ಯಮಾಪನ.",
      machineryTitle: "ಆಹಾರ ಸಂಸ್ಕರಣಾ ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು 3D ಶೋಕೇಸ್",
      machinerySubtitle:
        "ಕಾರ್ಯವಿಧಾನವನ್ನು ನೋಡಲು ಯಾವುದೇ ಯಂತ್ರದ ಕಾರ್ಡ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ತಿರುಗಿಸಿ.",
      machineryFlipHint: "3D ತಿರುಗಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
      founderTitle: "ನಮ್ಮ ಸಂಸ್ಥಾಪಕರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      founderRole: "ಸಂಸ್ಥಾಪಕರು – NB INNOVATION",
      galleryTitle: "ಸ್ಟುಡಿಯೋ ಮತ್ತು ಲ್ಯಾಬ್ ಗ್ಯಾಲರಿ",
      gallerySubtitle:
        "ನಮ್ಮ ಆಹಾರ R&D, ಪರೀಕ್ಷಾ ಉಪಕರಣಗಳು, ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಉತ್ಪನ್ನ ಪರಿಕಲ್ಪನೆಗಳ ದೃಶ್ಯ ಪ್ರದರ್ಶನ.",
      portfolioTitle: "ನಮ್ಮ ಕಾರ್ಯ ಮತ್ತು ಉದಾಹರಣೆಗಳು",
      portfolioSubtitle:
        "ಮಾರುಕಟ್ಟೆ ಸಿದ್ಧತೆಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ಪರಿಕಲ್ಪನೆಗಳು.",
      whyTitle: "ಉದ್ಯಮಿಗಳು NB INNOVATION ಅನ್ನು ಏಕೆ ಆರಿಸುತ್ತಾರೆ",
      whyPoints: [
        "ಒಂದೇ ಸೂರಿನಡಿ ಸಂಪೂರ್ಣ ಐಡಿಯಾ-ಟು-ಮಾರ್ಕೆಟ್ ಬೆಂಬಲ",
        "ಪ್ರಾಯೋಗಿಕ ಆಹಾರ ವಿಜ್ಞಾನ + ಸೃಜನಶೀಲ ಬ್ರ್ಯಾಂಡ್ ಚಿಂತನೆ",
        "100+ ಗ್ರಾಹಕ ಯೋಜನೆಗಳ ಪ್ರಾಯೋಗಿಕ ಅನುಭವ",
        "ಯಾವುದೇ ಸುಳ್ಳು ಭರವಸೆಗಳಿಲ್ಲದೆ ಪಾರದರ್ಶಕ ಮಾರ್ಗದರ್ಶನ",
      ],
      trustTitle: "ನಂಬಿಕಾರ್ಹ ಅನುಭವ ಮತ್ತು ಉದ್ಯಮದ ಉಪಸ್ಥಿತಿ",
      trustSubtitle:
        "ಆಹಾರ R&D, ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಸಹಯೋಗ, ಉದ್ಯಮ ಎಕ್ಸ್‌ಪೋಗಳು ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಉತ್ಪಾದನಾ ಮಾರ್ಗದರ್ಶನ.",
      ctaTitle: "ನಿಮ್ಮ ಆಹಾರದ ಕಲ್ಪನೆಯನ್ನು ನನಸಾಗಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      ctaSubtitle:
        "ನಂದನ್ ಬಂದಲ್ ಮತ್ತು NB INNOVATION ತಂಡದೊಂದಿಗೆ ಉಚಿತ ತಜ್ಞರ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ.",
      ctaButton: "ಉಚಿತ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
    },
    chatbot: {
      title: "NB ಫುಡ್-ಟೆಕ್ AI",
      subtitle: "R&D, FSSAI, ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ",
      welcome:
        "ನಮಸ್ಕಾರ! ನಾನು NB INNOVATION ಫುಡ್ ಟೆಕ್ನಾಲಜಿ ಸಹಾಯಕ. ನಮ್ಮ 15 ಸೇವೆಗಳು, ರೆಸಿಪಿ ಅಭಿವೃದ್ಧಿ, FSSAI ಲೇಬಲಿಂಗ್, ಪ್ಯಾಕೇಜಿಂಗ್ ಅಥವಾ ಯಂತ್ರೋಪಕರಣಗಳ ಬಗ್ಗೆ ಕೇಳಿ.",
      placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...",
      voiceStart: "ಮಾತನಾಡಿ",
      voiceStop: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
      voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ",
      send: "ಕಳುಹಿಸಿ",
    },
  },
};
