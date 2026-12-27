import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const chatSchema = z.object({
  message: z.string().min(1).max(1500),
  sessionId: z.string().optional(),
  language: z.enum(["en", "hi", "kn"]).optional().default("en"),
});

const SYSTEM_PROMPT = `You are the NB INNOVATION AI Food Technology Assistant.
NB INNOVATION is a food technology, R&D, recipe formulation, testing support, machinery guidance, FSSAI labelling support, branding, packaging, and product launch partner founded by Nandan Bandal.
Contact: nandanbandal123@gmail.com | Mobile & WhatsApp: +91 8762784848.
Rules:
- Be helpful, concise, scientific, and business-focused.
- Answer the exact topic the user asked about (services, categories, FSSAI, testing, machinery, packaging, founder, consultation).
- NEVER invent FSSAI registration numbers, government approvals, certifications, or unverified machinery specifications.`;

function getGroundedReply(message: string, lang: "en" | "hi" | "kn"): string {
  const q = message.toLowerCase();

  // 1. Services intent (handles "services?", "what services", etc.)
  if (q.includes("service") || q.includes("offer") || q.includes("what do you do") || q.includes("सेवा") || q.includes("ಸೇವೆ")) {
    if (lang === "hi") {
      return "NB INNOVATION 15 विशेष सेवाएं प्रदान करता है: 1) फूड R&D, 2) न्यू प्रोडक्ट डेवलपमेंट (NPD), 3) रेसिपी डेवलपमेंट, 4) फूड फॉर्मूलेशन, 5) इंग्रीडिएंट चयन, 6) प्रोडक्ट सुधार, 7) फूड टेस्टिंग और गुणवत्ता जांच, 8) मैन्युफैक्चरिंग और 9) प्रोसेसिंग मार्गदर्शन, 10) ब्रांडिंग, 11) पैकेजिंग डिज़ाइन, 12) FSSAI लेबलिंग सपोर्ट, 13) मार्केटिंग, 14) लॉन्च सपोर्ट और 15) बिज़नेस कंसल्टेशन। पूरी सूची /services पर देखें!";
    }
    if (lang === "kn") {
      return "NB INNOVATION 15 ವಿಶೇಷ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ: 1) ಫುಡ್ R&D, 2) ಹೊಸ ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿ (NPD), 3) ರೆಸಿಪಿ ಅಭಿವೃದ್ಧಿ, 4) ಫುಡ್ ಫಾರ್ಮುಲೇಶನ್, 5) ಪದಾರ್ಥಗಳ ಆಯ್ಕೆ, 6) ಉತ್ಪನ್ನ ಸುಧಾರಣೆ, 7) ಆಹಾರ ಪರೀಕ್ಷೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಬೆಂಬಲ, 8) ಉತ್ಪಾದನೆ ಮತ್ತು 9) ಸಂಸ್ಕರಣಾ ಮಾರ್ಗದರ್ಶನ, 10) ಬ್ರ್ಯಾಂಡಿಂಗ್, 11) ಪ್ಯಾಕೇಜಿಂಗ್ ವಿನ್ಯಾಸ, 12) FSSAI ಲೇಬಲಿಂಗ್, 13) ಮಾರ್ಕೆಟಿಂಗ್, 14) ಲಾಂಚ್ ಬೆಂಬಲ ಮತ್ತು 15) ಬಿಸಿನೆಸ್ ಕನ್ಸಲ್ಟೇಶನ್. ಎಲ್ಲಾ ವಿವರಗಳನ್ನು /services ನಲ್ಲಿ ನೋಡಿ!";
    }
    return "NB INNOVATION offers 15 end-to-end food innovation services: 1) Food Product R&D, 2) New Product Development (NPD), 3) Recipe Development, 4) Food Formulation, 5) Ingredient Selection, 6) Product Improvement, 7) Testing & Quality Support, 8) Manufacturing & 9) Food Processing Guidance, 10) Branding & Identity, 11) Packaging Design, 12) FSSAI Labelling Support, 13) Marketing Consultation, 14) Product Launch Support, and 15) Business Consultation. Visit /services to explore each one!";
  }

  // 2. FSSAI intent
  if (q.includes("fssai") || q.includes("label") || q.includes("license") || q.includes("compliance")) {
    if (lang === "hi") {
      return "FSSAI अनुपालन उपभोक्ता और रिटेल विश्वास के लिए अत्यंत आवश्यक है। NB INNOVATION आपको FSSAI रजिस्ट्रेशन/लाइसेंस तैयारी, इंग्रीडिएंट लिस्ट, एलर्जेन घोषणा और न्यूट्रिशन पैनल तैयार करने में मार्गदर्शन करता है। निःशुल्क परामर्श के लिए +91 8762784848 पर संपर्क करें।";
    }
    if (lang === "kn") {
      return "ಗ್ರಾಹಕರು ಮತ್ತು ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳ ವಿಶ್ವಾಸಕ್ಕಾಗಿ FSSAI ಅನುಸರಣೆ ಅತ್ಯಗತ್ಯ. NB INNOVATION ನಿಮಗೆ FSSAI ನೋಂದಣಿ/ಪರವಾನಗಿ ಮಾರ್ಗದರ್ಶನ, ಪದಾರ್ಥಗಳ ಪಟ್ಟಿ, ಅಲರ್ಜಿನ್ ಘೋಷಣೆ ಮತ್ತು ಪೌಷ್ಟಿಕಾಂಶ ಫಲಕ ಸಿದ್ಧಪಡಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಉಚಿತ ಸಮಾಲೋಚನೆಗಾಗಿ +91 8762784848 ಗೆ ಸಂಪರ್ಕಿಸಿ.";
    }
    return "FSSAI readiness is essential for building consumer and retail trust. NB INNOVATION guides you through FSSAI category readiness, ingredient ordering, allergen declarations, veg/non-veg symbols, and nutrition panel structuring. Note: official licenses are issued by FSSAI authorities. Book a free consultation with Nandan Bandal (+91 8762784848) to review your label!";
  }

  // 3. Testing Equipment intent
  if (q.includes("test") || q.includes("shelf") || q.includes("lab") || q.includes("moisture") || q.includes("quality")) {
    return "Our Testing & Quality Support evaluates moisture %, water activity (Aw), pH, Brix, viscosity, texture, and packaging seal integrity—backed by 13 analytical instruments showcased on /testing-equipment. For official lab certificates, we also guide coordination with accredited laboratories.";
  }

  // 4. Machinery intent
  if (q.includes("machin") || q.includes("extrud") || q.includes("plant") || q.includes("factory") || q.includes("manufactur")) {
    return "NB INNOVATION provides Manufacturing & Machinery Consultation across 12 processing technologies (extruders, ribbon blenders, homogenizers, FFS pouch packers, retort sterilizers, and more—see /machinery). Exact sizing and specifications are verified during project consultation.";
  }

  // 5. Categories / Products intent
  if (q.includes("categor") || q.includes("product") || q.includes("snack") || q.includes("beverage") || q.includes("protein") || q.includes("millet") || q.includes("pickle") || q.includes("bakery")) {
    return "We develop products across 10 categories: Snacks & Savouries, Health & Functional Foods, Pickles & Sauces, Bakery & Confectionery, Beverages, Ready-to-Eat Foods, Spices & Seasonings, Dairy Alternatives, Sweeteners, and Frozen Foods. Tap any category on the Homepage or /categories to view all products under it!";
  }

  // 6. Packaging & Branding intent
  if (q.includes("pack") || q.includes("brand") || q.includes("design") || q.includes("logo") || q.includes("3d")) {
    return "We combine food-grade barrier packaging guidance (moisture/oxygen protection) with Brand Identity and Packaging Design. Check our interactive Packaging & Machinery 3D showcase on the homepage or request a Branding & Packaging consultation via /contact.";
  }

  // 7. Founder intent
  if (q.includes("founder") || q.includes("nandan") || q.includes("who")) {
    return "NB INNOVATION was founded by Nandan Bandal, a food entrepreneur and brand builder with hands-on experience across food R&D, production, manufacturing, packaging, labelling, industry expos, and 100+ client engagements. Reach him at nandanbandal123@gmail.com or +91 8762784848.";
  }

  // 8. Price / Consultation / Contact intent
  if (q.includes("price") || q.includes("cost") || q.includes("fee") || q.includes("consult") || q.includes("contact") || q.includes("book")) {
    return "Project scope depends on your product category, formulation complexity, and packaging requirements. You can book a Free Expert Consultation on /contact, email nandanbandal123@gmail.com, or WhatsApp +91 8762784848.";
  }

  if (lang === "hi") {
    return "NB INNOVATION आपके फूड आइडिया को 15 विशेष सेवाओं (R&D, फॉर्मूलेशन, टेस्टिंग, FSSAI लेबलिंग, पैकेजिंग और ब्रांडिंग) के माध्यम से मार्केट-रेडी प्रोडक्ट में बदलता है। आप किस उत्पाद श्रेणी (जैसे स्नैक्स, बेवरेज, हेल्थ फूड्स) पर काम कर रहे हैं? निःशुल्क परामर्श के लिए +91 8762784848 पर WhatsApp करें।";
  }

  if (lang === "kn") {
    return "NB INNOVATION ನಿಮ್ಮ ಆಹಾರ ಕಲ್ಪನೆಯನ್ನು 15 ವಿಶೇಷ ಸೇವೆಗಳ (R&D, ಫಾರ್ಮುಲೇಶನ್, ಪರೀಕ್ಷೆ, FSSAI ಲೇಬಲಿಂಗ್, ಪ್ಯಾಕೇಜಿಂಗ್ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್) ಮೂಲಕ ಮಾರುಕಟ್ಟೆ-ಸಿದ್ಧ ಉತ್ಪನ್ನವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ. ನೀವು ಯಾವ ಆಹಾರ ವರ್ಗದ (ಉದಾ. ಸ್ನ್ಯಾಕ್ಸ್, ಪಾನೀಯಗಳು, ಹೆಲ್ತ್ ಫುಡ್ಸ್) ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೀರಿ? ಉಚಿತ ಸಮಾಲೋಚನೆಗೆ +91 8762784848 ಗೆ WhatsApp ಮಾಡಿ.";
  }

  return "NB INNOVATION helps food entrepreneurs go from Idea to Market under one roof—covering 15 services across Food R&D, Formulation, Testing Support, Machinery Guidance, FSSAI Labelling, and Packaging. Ask me about 'services', 'FSSAI', 'testing', 'machinery', or book a free consultation at +91 8762784848!";
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const rl = checkRateLimit(`chat:${ip}`, 25, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    const { message, sessionId, language } = parsed.data;

    let session = sessionId
      ? await prisma.chatSession.findUnique({ where: { id: sessionId } })
      : null;

    if (!session) {
      session = await prisma.chatSession.create({
        data: { visitorId: ip, language },
      });
    }

    await prisma.chatMessage.create({
      data: { sessionId: session.id, role: "user", content: message },
    });

    let reply = "";
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    {
                      text: `${SYSTEM_PROMPT}\nRespond in language code: ${language}.\n\nUser question: ${message}`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
        }
      } catch {
        // Fallback below
      }
    } else if (openaiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: `${SYSTEM_PROMPT} Respond in ${language}.` },
              { role: "user", content: message },
            ],
            max_tokens: 350,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          reply = data?.choices?.[0]?.message?.content?.trim() || "";
        }
      } catch {
        // Fallback below
      }
    }

    if (!reply) {
      reply = getGroundedReply(message, language);
    }

    await prisma.chatMessage.create({
      data: { sessionId: session.id, role: "assistant", content: reply },
    });

    return NextResponse.json({
      sessionId: session.id,
      reply,
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: "Unable to process chat message." },
      { status: 500 }
    );
  }
}
