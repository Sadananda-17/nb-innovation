import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding NB INNOVATION database...");

  // 1. Admin User
  const adminPassword = await bcrypt.hash("NBAdmin@2026!", 12);

  await prisma.user.upsert({
    where: { email: "nandanbandal123@gmail.com" },
    update: {},
    create: {
      fullName: "Nandan Bandal",
      username: "nandan",
      email: "nandanbandal123@gmail.com",
      mobile: "8762784848",
      passwordHash: adminPassword,
      role: "ADMIN",
      emailVerified: true,
    },
  });

  // 2. 15 Services
  const services = [
    {
      slug: "food-product-research-and-development",
      title: "Food Product Research & Development",
      shortDesc:
        "End-to-end scientific R&D to transform food concepts into commercially viable, shelf-stable products.",
      fullDesc:
        "Our Food Product R&D service bridges culinary creativity and food science. We evaluate ingredient interactions, processing parameters, sensory profiles, and shelf-life behavior to build a repeatable commercial blueprint.",
      importance:
        "Without structured R&D, home or kitchen recipes fail during scale-up due to separation, spoilage, or inconsistent taste.",
      whoNeeds:
        "Food startups, D2C brands, restaurants expanding to retail, and established manufacturers launching new lines.",
      stages: [
        "Concept & Feasibility Study",
        "Literature & Ingredient Mapping",
        "Bench-Top Lab Trials",
        "Sensory & Stability Evaluation",
        "Pilot Scale-Up Blueprint",
      ],
      icon: "FlaskConical",
    },
    {
      slug: "new-product-development",
      title: "New Product Development (NPD)",
      shortDesc:
        "Structured concept-to-shelf creation for innovative snacks, beverages, functional foods, and condiments.",
      fullDesc:
        "We manage the complete New Product Development lifecycle—from market white-space analysis and ideation to prototype iteration, packaging alignment, and launch readiness.",
      importance:
        "Speed and differentiation win retail shelf space. A disciplined NPD pipeline reduces costly trial-and-error.",
      whoNeeds:
        "Entrepreneurs entering FMCG, health-food founders, and brands expanding into new categories.",
      stages: [
        "Market & Category Discovery",
        "Product Architecture",
        "Prototype Formulation",
        "Consumer & Sensory Validation",
        "Commercial Launch Readiness",
      ],
      icon: "Sparkles",
    },
    {
      slug: "recipe-development",
      title: "Recipe Development",
      shortDesc:
        "Precision culinary and food-tech recipe creation tailored for taste, nutrition, and repeatability.",
      fullDesc:
        "We craft signature recipes balanced for flavor, texture, cost-per-unit, and manufacturing consistency across batches.",
      importance:
        "Commercial food brands require exact weight-by-weight, standardized recipes rather than approximate kitchen measurements.",
      whoNeeds:
        "Cloud kitchens, bakeries, snack brands, sauce makers, and culinary entrepreneurs.",
      stages: [
        "Flavor Profile Brief",
        "Base Recipe Creation",
        "Texture & Mouthfeel Tuning",
        "Batch Standardization",
        "Final Recipe Dossier",
      ],
      icon: "ChefHat",
    },
    {
      slug: "food-formulation",
      title: "Food Formulation",
      shortDesc:
        "Scientific formulation balancing functional ingredients, clean labels, stabilizers, and nutritional targets.",
      fullDesc:
        "We engineer precise ingredient matrices covering protein fortification, sugar reduction, emulsion stability, moisture control, and clean-label preservation.",
      importance:
        "Accurate formulation ensures your product holds its texture, taste, and safety throughout distribution.",
      whoNeeds:
        "Functional food brands, beverage startups, dairy-alternative makers, and supplement brands.",
      stages: [
        "Nutritional & Functional Target",
        "Ingredient Matrix Design",
        "Lab Formulation Trials",
        "Shelf-Life & pH/Aw Optimization",
        "Master Formulation Sheet",
      ],
      icon: "Atom",
    },
    {
      slug: "ingredient-selection",
      title: "Ingredient Selection",
      shortDesc:
        "Strategic sourcing and functional evaluation of raw materials, natural extracts, and clean-label additives.",
      fullDesc:
        "We help you select the right grade of flours, proteins, hydrocolloids, natural sweeteners, spices, and functional actives that balance quality and unit economics.",
      importance:
        "Raw material variability is the #1 cause of batch failure. Choosing the right functional grade saves cost and protects brand consistency.",
      whoNeeds:
        "Founders facing high COGS, clean-label transitions, or supply consistency issues.",
      stages: [
        "Specification Audit",
        "Alternative Ingredient Screening",
        "Cost vs. Performance Benchmarking",
        "Trial Validation",
        "Approved Vendor Specification",
      ],
      icon: "Wheat",
    },
    {
      slug: "product-improvement",
      title: "Product Improvement",
      shortDesc:
        "Reformulation of existing products to enhance taste, extend shelf life, reduce cost, or clean up labels.",
      fullDesc:
        "Already selling a product? We diagnose texture defects, oil separation, clumping, short shelf life, or high production cost and engineer targeted improvements.",
      importance:
        "Continuous product refinement protects repeat purchase rates and improves gross margins.",
      whoNeeds:
        "Existing food brands, bakeries, pickle/sauce manufacturers, and snack producers.",
      stages: [
        "Defect & Sensory Audit",
        "Root-Cause Food Science Analysis",
        "Reformulation Trials",
        "Comparative Testing",
        "Updated Production SOP",
      ],
      icon: "SlidersHorizontal",
    },
    {
      slug: "food-testing-and-quality-support",
      title: "Food Testing & Quality Support",
      shortDesc:
        "Guidance on analytical parameters, shelf-life evaluation, moisture, pH, viscosity, and quality SOPs.",
      fullDesc:
        "We support quality verification using key food-tech parameters—moisture, water activity, Brix, pH, viscosity, texture, and packaging seal integrity—and coordinate accredited lab testing where required.",
      importance:
        "Verified quality data builds buyer confidence and prevents costly market recalls.",
      whoNeeds:
        "Brands preparing for modern retail, e-commerce, exports, or third-party manufacturing.",
      stages: [
        "Quality Parameter Mapping",
        "In-House Preliminary Checks",
        "Accelerated Shelf-Life Planning",
        "External Accredited Lab Coordination",
        "QC Checklist & SOP",
      ],
      icon: "Microscope",
    },
    {
      slug: "manufacturing-consultation",
      title: "Manufacturing & White-Label Consultation",
      shortDesc:
        "Practical guidance on white-label & private-label contract manufacturing, co-packers, pilot production, plant layout, and scale-up readiness.",
      fullDesc:
        "Transitioning from lab samples to commercial batches or launching a white-label / private-label food brand requires process alignment. We guide you on contract manufacturing, co-packer selection, batch sizing, hygiene workflows, and plant readiness for snacks, kurkure, juices, frozen foods, spices, and functional foods.",
      importance:
        "Bridges the dangerous gap between a successful lab sample and a 500 kg commercial run.",
      whoNeeds:
        "Startups ready to scale and brands setting up small-to-medium production units.",
      stages: [
        "Capacity & Budget Assessment",
        "Process Flow Design",
        "Co-Packer / Plant Readiness",
        "Trial Batch Supervision Guidance",
        "Commercial Scale-Up Sign-Off",
      ],
      icon: "Factory",
    },
    {
      slug: "food-processing-guidance",
      title: "Food Processing Guidance",
      shortDesc:
        "Technical advisory on thermal processing, extrusion, dehydration, homogenization, and preservation.",
      fullDesc:
        "We advise on selecting the right processing parameters—temperature, time, pressure, shear, and cooling—so nutrients, color, and flavor stay intact.",
      importance:
        "Wrong processing temperatures can destroy flavor or compromise microbial safety.",
      whoNeeds:
        "Beverage, snack, dairy-alternative, spice, and ready-to-eat food producers.",
      stages: [
        "Process Requirement Study",
        "Equipment & Parameter Mapping",
        "Thermal / Mechanical Optimization",
        "Yield & Wastage Review",
        "Processing SOP",
      ],
      icon: "Cog",
    },
    {
      slug: "branding-and-brand-identity",
      title: "Branding & Brand Identity",
      shortDesc:
        "Memorable food brand strategy, naming, visual identity, typography, and storytelling that stand out.",
      fullDesc:
        "Great products deserve unforgettable brands. We craft your positioning, brand story, logo direction, color psychology, and visual language tailored to your target consumer.",
      importance:
        "Consumers buy with their eyes first. Strong brand identity commands trust and premium pricing.",
      whoNeeds:
        "New food startups and legacy food businesses seeking a modern rebrand.",
      stages: [
        "Audience & Positioning Strategy",
        "Brand Story & Messaging",
        "Visual Identity & Logo System",
        "Color & Typography Guidelines",
        "Brand Kit Delivery",
      ],
      icon: "Palette",
    },
    {
      slug: "food-packaging-design",
      title: "Food Packaging Design",
      shortDesc:
        "Shelf-stopping packaging concepts, material barrier guidance, pouches, jars, cartons, and print readiness.",
      fullDesc:
        "We combine structural packaging awareness (moisture/oxygen barriers, food-grade films) with high-impact graphic design so your product stays fresh and commands attention.",
      importance:
        "Packaging protects shelf life and acts as your silent salesperson on retail shelves and e-commerce thumbnails.",
      whoNeeds:
        "D2C food brands, FMCG startups, and retail-focused food entrepreneurs.",
      stages: [
        "Format & Barrier Selection",
        "Dieline & Structural Layout",
        "Visual & Typography Design",
        "3D Mockup Preview",
        "Print-Ready Artwork Files",
      ],
      icon: "Package",
    },
    {
      slug: "food-labelling-support",
      title: "Food Labelling & FSSAI Support",
      shortDesc:
        "Guidance on FSSAI registration readiness, white-label & private-label artwork compliance, ingredient lists, allergen declarations, and nutrition panels.",
      fullDesc:
        "We help structure compliant front-of-pack and back-of-pack labels—including ingredient ordering, allergen warnings, veg/non-veg symbols, batch/date coding, white-label marketer/manufacturer declarations, and FSSAI license display.",
      importance:
        "Non-compliant labels risk fines, marketplace rejection, and consumer distrust.",
      whoNeeds:
        "Every packaged food business launching in India or upgrading existing packaging.",
      stages: [
        "FSSAI Category Identification",
        "Ingredient & Additive Declaration Review",
        "Nutrition Panel Structuring",
        "Claim & Allergen Check",
        "Label Compliance Sign-Off",
      ],
      icon: "ShieldCheck",
    },
    {
      slug: "marketing-consultation",
      title: "Marketing Consultation",
      shortDesc:
        "Go-to-market positioning, digital storytelling, D2C funnel strategy, and retail pitch readiness.",
      fullDesc:
        "We help you articulate your product’s unique value proposition across social media, marketplaces, and retail buyer decks.",
      importance:
        "Even the best-formulated food product needs clear positioning to drive first-time trial and repeat orders.",
      whoNeeds:
        "Founders preparing for D2C launch, exhibitions, or distributor onboarding.",
      stages: [
        "Value Proposition Sharpening",
        "Channel Strategy (D2C / Retail)",
        "Content & Visual Direction",
        "Launch Campaign Roadmap",
        "Growth Review",
      ],
      icon: "Megaphone",
    },
    {
      slug: "product-launch-support",
      title: "Product Launch Support",
      shortDesc:
        "Coordinated launch execution from pilot batch sign-off and sample kits to expo & marketplace debut.",
      fullDesc:
        "We support your transition from final packaging print to market debut—ensuring sample kits, product storytelling, and operational checklists are aligned.",
      importance:
        "A coordinated launch creates momentum with early adopters, distributors, and industry expos.",
      whoNeeds:
        "First-time food founders and brands unveiling new product lines.",
      stages: [
        "Pre-Launch Readiness Checklist",
        "Sample & Media Kit Prep",
        "Soft Launch & Feedback Loop",
        "Channel Rollout Support",
        "Post-Launch Iteration",
      ],
      icon: "Rocket",
    },
    {
      slug: "business-consultation",
      title: "Business Consultation",
      shortDesc:
        "Practical founder-to-founder advisory on unit economics, pricing, MOQs, and food business strategy.",
      fullDesc:
        "Drawing on hands-on experience across 100+ client engagements and industry expos, we help you avoid costly early mistakes in pricing, margins, and vendor selection.",
      importance:
        "Food businesses succeed when culinary passion is backed by sound unit economics and realistic execution.",
      whoNeeds:
        "Aspiring food entrepreneurs, solo founders, and growing food SMEs.",
      stages: [
        "Idea & Budget Alignment",
        "Costing & Margin Structuring",
        "Risk & Bottleneck Mapping",
        "Execution Roadmap",
        "Ongoing Advisory",
      ],
      icon: "Briefcase",
    },
  ];

  for (let i = 0; i < services.length; i++) {
    const s = services[i];
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        title: s.title,
        shortDesc: s.shortDesc,
        fullDesc: s.fullDesc,
        importance: s.importance,
        whoNeeds: s.whoNeeds,
        stagesJson: JSON.stringify(s.stages),
        icon: s.icon,
        order: i + 1,
        published: true,
      },
      create: {
        slug: s.slug,
        title: s.title,
        shortDesc: s.shortDesc,
        fullDesc: s.fullDesc,
        importance: s.importance,
        whoNeeds: s.whoNeeds,
        stagesJson: JSON.stringify(s.stages),
        icon: s.icon,
        order: i + 1,
        published: true,
      },
    });
  }

  // 3. 10 Product Categories & Products (mapped to extracted images)
  const categories = [
    {
      slug: "snacks",
      name: "Snacks & Savouries",
      description:
        "Extruded puffs, roasted snacks, vacuum-cooked chips, and millet-based savouries engineered for crunch and shelf stability.",
      imageUrl: "/images/products/snacks and savouries/chips and wafers.jpeg",
      examples: ["Potato & Millet Chips", "Extruded Puffs & Kurkure", "Baked & Roasted Savouries"],
      possibilities:
        "Clean-label seasoning adherence, oil-reduction profiling, nitrogen-flushed barrier packaging.",
      relatedServices: ["food-formulation", "food-packaging-design", "food-processing-guidance"],
      products: [
        {
          name: "Artisanal Chips & Wafers",
          description: "Crispy potato, banana, and millet wafers with uniform seasoning adhesion.",
          imageUrl: "/images/products/snacks and savouries/chips and wafers.jpeg",
        },
        {
          name: "Extruded Puffs & Kurkure",
          description: "High-expansion corn and pulse-based extruded snacks with custom spice coatings.",
          imageUrl: "/images/products/snacks and savouries/extruded puffs and kurkure.jpeg",
        },
      ],
    },
    {
      slug: "functional-foods",
      name: "Health & Functional Foods",
      description:
        "High-protein mixes, millet nutrition blends, and fortified daily foods designed for modern wellness consumers.",
      imageUrl: "/images/products/health and functional foods/millet health mixes.jpeg",
      examples: ["Protein Powders", "Millet Health Mixes", "Fortified Functional Foods"],
      possibilities:
        "Bioavailable fortification, taste masking of plant proteins, FSSAI-aligned nutritional claims.",
      relatedServices: ["food-product-research-and-development", "food-formulation", "food-labelling-support"],
      products: [
        {
          name: "Fortified Functional Foods",
          description: "Targeted micronutrient and gut-health formulations for daily nutrition.",
          imageUrl: "/images/products/health and functional foods/fortified foods.jpeg",
        },
        {
          name: "Millet Health Mixes",
          description: "Traditional super-grain blends standardized for instant solubility and rich taste.",
          imageUrl: "/images/products/health and functional foods/millet health mixes.jpeg",
        },
        {
          name: "Protein Powder Blends",
          description: "Whey and plant-protein formulations with smooth mouthfeel and zero chalkiness.",
          imageUrl: "/images/products/health and functional foods/protien powder.jpeg",
        },
      ],
    },
    {
      slug: "pickles-and-sauces",
      name: "Pickles, Sauces & Condiments",
      description:
        "Authentic regional pickles, gourmet chutneys, dips, and commercial ketchups balanced for pH and shelf life.",
      imageUrl: "/images/products/pickles-sauces/tomoto ketchup.jpeg",
      examples: ["Mango & Lemon Pickles", "Chutneys & Dips", "Tomato & Gourmet Ketchup"],
      possibilities:
        "Water activity & pH control, natural preservation, viscosity stabilization without syneresis.",
      relatedServices: ["recipe-development", "food-testing-and-quality-support", "food-packaging-design"],
      products: [
        {
          name: "Gourmet Chutneys & Dips",
          description: "Shelf-stable herb, tamarind, and spicy dips for retail and foodservice.",
          imageUrl: "/images/products/pickles-sauces/chutneys and dips.jpeg",
        },
        {
          name: "Traditional Mango & Lemon Pickles",
          description: "Authentic spice-cured pickles standardized for oil balance and long shelf life.",
          imageUrl: "/images/products/pickles-sauces/mango and lemon pickles.jpeg",
        },
        {
          name: "Tomato Ketchup & Sauces",
          description: "Rich Brix-balanced ketchups and culinary sauces with smooth flow properties.",
          imageUrl: "/images/products/pickles-sauces/tomoto ketchup.jpeg",
        },
      ],
    },
    {
      slug: "bakery-products",
      name: "Bakery & Confectionery",
      description:
        "Cookies, artisanal chocolates, functional biscuits, and modernized traditional sweets built for retail.",
      imageUrl: "/images/products/bakery and confectionery/biscuits and cookies.jpeg",
      examples: ["Millet Biscuits & Cookies", "Artisanal Chocolates", "Traditional Sweets & Candies"],
      possibilities:
        "Fat & sugar replacement, crispness retention, tempering stability, and premium gift packaging.",
      relatedServices: ["recipe-development", "ingredient-selection", "branding-and-brand-identity"],
      products: [
        {
          name: "Biscuits & Cookies",
          description: "Crunchy, melt-in-mouth cookies including millet, multigrain, and butter variants.",
          imageUrl: "/images/products/bakery and confectionery/biscuits and cookies.jpeg",
        },
        {
          name: "Artisanal Chocolates",
          description: "Tempered dark, milk, and functional inclusion chocolates.",
          imageUrl: "/images/products/bakery and confectionery/chocolates.jpeg",
        },
        {
          name: "Traditional Sweets & Candies",
          description: "Modern shelf-stable Indian confections and fruit/herb candies.",
          imageUrl: "/images/products/bakery and confectionery/traditional sweets and candies.jpeg",
        },
      ],
    },
    {
      slug: "beverages",
      name: "Beverages & RTD Drinks",
      description:
        "Fruit juices, protein shakes, functional tonics, and ready-to-drink beverages formulated for clarity and stability.",
      imageUrl: "/images/products/beverages/ready to drink beverages.jpeg",
      examples: ["Cold-Pressed & Fruit Juices", "Protein Beverages", "Ready-to-Drink Tonics"],
      possibilities:
        "Pasteurization & retort guidance, Brix-acid ratio balancing, suspension stability.",
      relatedServices: ["food-formulation", "food-processing-guidance", "food-packaging-design"],
      products: [
        {
          name: "Fruit Juices & Nectars",
          description: "Vibrant fruit blends balanced for natural sweetness and color retention.",
          imageUrl: "/images/products/beverages/fruit juices.jpeg",
        },
        {
          name: "Protein Beverages",
          description: "Smooth, non-gritty RTD protein drinks for fitness and active lifestyles.",
          imageUrl: "/images/products/beverages/protien beverages.jpeg",
        },
        {
          name: "Ready-to-Drink Beverages",
          description: "Refreshing botanical, sparkling, and functional RTD formats.",
          imageUrl: "/images/products/beverages/ready to drink beverages.jpeg",
        },
      ],
    },
    {
      slug: "ready-to-eat-foods",
      name: "Ready-to-Eat & Instant Foods",
      description:
        "Instant dosa/idli mixes, gourmet instant noodles, and soup powders engineered for 3-minute convenience.",
      imageUrl: "/images/products/ready to eat and instant food/insant dosa and idli mixes.jpeg",
      examples: ["Instant Dosa & Idli Mixes", "Instant Noodles", "Dry Soup Powders"],
      possibilities:
        "Rehydration kinetics, fermentation-profile replication, clean-label seasoning sachets.",
      relatedServices: ["new-product-development", "manufacturing-consultation", "food-labelling-support"],
      products: [
        {
          name: "Instant Dosa & Idli Mixes",
          description: "Consistent batter aeration and authentic fermented notes in an instant dry mix.",
          imageUrl: "/images/products/ready to eat and instant food/insant dosa and idli mixes.jpeg",
        },
        {
          name: "Instant Noodles",
          description: "Non-fried and millet-based noodle blocks with custom taste-maker sachets.",
          imageUrl: "/images/products/ready to eat and instant food/instant noodles.jpeg",
        },
        {
          name: "Instant Soup Powders",
          description: "Creamy and clear dehydrated soup formulations with real vegetable bits.",
          imageUrl: "/images/products/ready to eat and instant food/soup powders.jpeg",
        },
      ],
    },
    {
      slug: "spices-and-seasonings",
      name: "Spices & Seasonings",
      description:
        "Aromatic masala powders, snack sprinklers, and regional spice blends with volatile-oil preservation.",
      imageUrl: "/images/products/spices and seasonings/masala powders.jpeg",
      examples: ["Regional Masala Powders", "Gourmet Spice Blends", "Snack Seasonings"],
      possibilities:
        "Cryogenic grinding guidance, anti-caking optimization, moisture-barrier pouch specs.",
      relatedServices: ["ingredient-selection", "product-improvement", "food-packaging-design"],
      products: [
        {
          name: "Masala Powders",
          description: "Authentic, aroma-locked spice powders standardized for heat and color.",
          imageUrl: "/images/products/spices and seasonings/masala powders.jpeg",
        },
        {
          name: "Specialty Spice Blends",
          description: "Custom seasoning blends for retail packs, QSRs, and snack manufacturers.",
          imageUrl: "/images/products/spices and seasonings/spice blends.jpeg",
        },
      ],
    },
    {
      slug: "dairy-alternatives",
      name: "Dairy & Dairy Alternatives",
      description:
        "Flavoured milk, paneer, curd, and plant-based dairy innovations with creamy mouthfeel and stability.",
      imageUrl: "/images/products/dairy and dairy alternatives/flavoured milk.jpeg",
      examples: ["Flavoured Milk", "Paneer & Cheese", "Yogurt & Curd"],
      possibilities:
        "Emulsion stability, culture selection, cold-chain shelf-life extension.",
      relatedServices: ["food-formulation", "food-testing-and-quality-support", "food-processing-guidance"],
      products: [
        {
          name: "Flavoured Milk",
          description: "Sterilized and chilled flavoured milk beverages with zero sedimentation.",
          imageUrl: "/images/products/dairy and dairy alternatives/flavoured milk.jpeg",
        },
        {
          name: "Paneer & Cheese",
          description: "Soft, high-yield paneer and specialty cheese formulations.",
          imageUrl: "/images/products/dairy and dairy alternatives/paneer and cheese.jpeg",
        },
        {
          name: "Yogurt & Curd",
          description: "Thick, creamy set and stirred yogurts including probiotic variants.",
          imageUrl: "/images/products/dairy and dairy alternatives/yogurt and curd.jpeg",
        },
      ],
    },
    {
      slug: "sweeteners",
      name: "Sweeteners & Sugar Alternatives",
      description:
        "Natural jaggery powders, stevia blends, and sugar-free confectionery without bitter aftertaste.",
      imageUrl: "/images/products/sweetners and sugar alternatives/jaggery powder.jpeg",
      examples: ["Organic Jaggery Powder", "Stevia-Based Sweeteners", "Sugar-Free Confectionery"],
      possibilities:
        "Sweetness synergy, bulking agent replacement, glycemic-conscious formulation.",
      relatedServices: ["food-formulation", "ingredient-selection", "food-labelling-support"],
      products: [
        {
          name: "Free-Flowing Jaggery Powder",
          description: "Non-caking, hygienic jaggery powder with natural mineral retention.",
          imageUrl: "/images/products/sweetners and sugar alternatives/jaggery powder.jpeg",
        },
        {
          name: "Stevia-Based Sweeteners",
          description: "Clean-tasting zero-calorie sweetener blends with zero bitter aftertaste.",
          imageUrl: "/images/products/sweetners and sugar alternatives/stevia based sweetners.jpeg",
        },
        {
          name: "Sugar-Free Confectionery",
          description: "Guilt-free candies and sweets crafted with polyols and natural sweeteners.",
          imageUrl: "/images/products/sweetners and sugar alternatives/sugarfree confectionery.jpeg",
        },
      ],
    },
    {
      slug: "frozen-foods",
      name: "Frozen Foods",
      description:
        "Frozen parathas, ready meals, and IQF snacks engineered to survive freeze-thaw cycles.",
      imageUrl: "/images/products/frozen food/frozen parathas.jpeg",
      examples: ["Frozen Parathas", "Frozen Ready Meals", "Frozen Snacks"],
      possibilities:
        "Ice-crystal control, par-cooking optimization, freezer-grade packaging.",
      relatedServices: ["food-processing-guidance", "manufacturing-consultation", "food-packaging-design"],
      products: [
        {
          name: "Frozen Layered Parathas",
          description: "Flaky, soft parathas that cook evenly straight from the freezer.",
          imageUrl: "/images/products/frozen food/frozen parathas.jpeg",
        },
        {
          name: "Frozen Ready Meals",
          description: "Chef-crafted gravies and meal bowls stabilized for IQF freezing.",
          imageUrl: "/images/products/frozen food/frozen ready meals.jpeg",
        },
        {
          name: "Frozen Appetizer Snacks",
          description: "Crispy coated snacks formulated for air-fryer and deep-fry performance.",
          imageUrl: "/images/products/frozen food/frozen snacks.jpeg",
        },
      ],
    },
  ];

  for (let i = 0; i < categories.length; i++) {
    const c = categories[i];
    const cat = await prisma.productCategory.upsert({
      where: { slug: c.slug },
      update: {
        name: c.name,
        description: c.description,
        imageUrl: c.imageUrl,
        examplesJson: JSON.stringify(c.examples),
        possibilities: c.possibilities,
        relatedServicesJson: JSON.stringify(c.relatedServices),
        order: i + 1,
        published: true,
      },
      create: {
        slug: c.slug,
        name: c.name,
        description: c.description,
        imageUrl: c.imageUrl,
        examplesJson: JSON.stringify(c.examples),
        possibilities: c.possibilities,
        relatedServicesJson: JSON.stringify(c.relatedServices),
        order: i + 1,
        published: true,
      },
    });

    await prisma.product.deleteMany({ where: { categoryId: cat.id } });
    for (const p of c.products) {
      await prisma.product.create({
        data: {
          categoryId: cat.id,
          name: p.name,
          description: p.description,
          imageUrl: p.imageUrl,
          published: true,
        },
      });
    }
  }

  // 4. 12 Machinery Items (100% visually verified against uploaded photos)
  await prisma.machinery.deleteMany({});
  const machineryList = [
    {
      slug: "ro-water-purification-system",
      name: "RO Water Purification System",
      purpose: "Multi-stage water purification (Sand, Activated Carbon, 5µm Micron & RO) for food and beverage processing.",
      workingPrinciple: "Pressurized reverse osmosis membranes paired with sand and carbon pre-filtration remove dissolved solids, chlorine, and impurities.",
      application: "Beverages, fruit juices, dairy processing, ice/bakery dough, and hygienic plant CIP water.",
      supportedCategories: "Beverages, Dairy Alternatives, Bakery & Confectionery",
      imageUrl: "/images/machinery/1image.jpeg",
    },
    {
      slug: "automatic-pet-blow-molding-machine",
      name: "Automatic PET Blow Molding Machine (PET Blower)",
      purpose: "High-speed heating and stretch-blow molding of food-grade PET preforms into clear retail bottles.",
      workingPrinciple: "Infrared heaters soften PET preforms before high-pressure sterile air expands them inside precision bottle molds.",
      application: "Fruit juices, RTD beverages, flavoured milk, edible oils, and packaged drinking water.",
      supportedCategories: "Beverages, Dairy Alternatives, Pickles & Sauces",
      imageUrl: "/images/machinery/2.jpeg",
    },
    {
      slug: "commercial-food-dehydrator",
      name: "Commercial Food Dehydrator (Stainless Steel Tray Dryer)",
      purpose: "Controlled low-temperature hot-air dehydration to preserve natural color, nutrients, and extend shelf life.",
      workingPrinciple: "Thermostatically controlled heated air circulates evenly across perforated stainless-steel trays at set time and temperature.",
      application: "Dehydrated fruits, vegetable slices, herbs, spice raw materials, and fruit snacks.",
      supportedCategories: "Snacks, Spices & Seasonings, Health & Functional Foods",
      imageUrl: "/images/machinery/3.jpeg",
    },
    {
      slug: "heat-pump-dryer",
      name: "Industrial Heat Pump Dryer",
      purpose: "Energy-efficient closed-loop drying at gentle temperatures for heat-sensitive food ingredients.",
      workingPrinciple: "Heat pump dehumidification recycles thermal energy while removing moisture without scorching delicate flavors or pigments.",
      application: "Spices, leafy greens, sliced fruits, mushrooms, and functional food ingredients.",
      supportedCategories: "Spices & Seasonings, Health & Functional Foods, Snacks",
      imageUrl: "/images/machinery/4.jpeg",
    },
    {
      slug: "freeze-dryer-lyophilizer",
      name: "Freeze Dryer (Lyophilizer)",
      purpose: "Sublimation-based vacuum drying that preserves 95%+ of original shape, color, aroma, and bioactives.",
      workingPrinciple: "Food is deep-frozen and placed under high vacuum so ice sublimates directly from solid to vapor without liquid phase.",
      application: "Freeze-dried fruits, instant soup/meal ingredients, probiotics, coffee, and premium snacks.",
      supportedCategories: "Health & Functional Foods, Snacks, Ready-to-Eat Foods",
      imageUrl: "/images/machinery/5.jpeg",
    },
    {
      slug: "twin-screw-food-extruder",
      name: "Twin Screw Extruder",
      purpose: "High-temperature, short-time (HTST) cooking, shearing, and shaping of puffed snacks and cereals.",
      workingPrinciple: "Co-rotating twin screws convey, cook, and force starch-protein blends through precision dies for instant expansion.",
      application: "Extruded puffs, kurkure-style snacks, breakfast cereals, and textured plant protein.",
      supportedCategories: "Snacks & Savouries, Ready-to-Eat Foods",
      imageUrl: "/images/machinery/6.jpeg",
    },
    {
      slug: "rotary-coating-machine",
      name: "Rotary Coating Machine (Pan Coater)",
      purpose: "Uniform spray or dust coating of glazes, chocolate, sugar syrups, or spice slurries onto food pieces.",
      workingPrinciple: "Tilted rotating stainless-steel drum tumbles products gently under atomized spray nozzles for even surface coverage.",
      application: "Coated nuts, confectionery, puffed snacks, and seasoned savoury bites.",
      supportedCategories: "Snacks & Savouries, Bakery & Confectionery",
      imageUrl: "/images/machinery/7.jpeg",
    },
    {
      slug: "industrial-freezing-unit",
      name: "Industrial Freezing Unit (Walk-In, Blast & IQF Freezer)",
      purpose: "Rapid core-temperature freezing (-18°C to -40°C) to lock in freshness and prevent large ice-crystal damage.",
      workingPrinciple: "High-velocity cold air (Blast/IQF) freezes individual food pieces rapidly before Walk-In cold storage.",
      application: "Frozen parathas, frozen ready meals, IQF vegetables/berries, and frozen appetizers.",
      supportedCategories: "Frozen Foods, Dairy Alternatives",
      imageUrl: "/images/machinery/8.jpeg",
    },
    {
      slug: "htst-pasteurizer-system",
      name: "HTST Pasteurizer System",
      purpose: "High-Temperature Short-Time thermal treatment to eliminate spoilage microbes while preserving fresh taste.",
      workingPrinciple: "Plate heat exchanger rapidly heats liquid food to pasteurization temperature, holds briefly, and regeneratively cools.",
      application: "Milk, flavoured milk, fruit juices, RTD beverages, and liquid dairy bases.",
      supportedCategories: "Beverages, Dairy Alternatives",
      imageUrl: "/images/machinery/9.jpeg",
    },
    {
      slug: "high-pressure-homogenizer",
      name: "High-Pressure Homogenizer",
      purpose: "Micron-level particle and fat-globule size reduction for smooth, non-separating liquid foods.",
      workingPrinciple: "High-pressure plunger pump forces liquid through a narrow homogenizing valve, creating intense shear and cavitation.",
      application: "Flavoured milk, plant-based milks, fruit nectars, ketchups, and creamy sauces.",
      supportedCategories: "Dairy Alternatives, Beverages, Pickles & Sauces",
      imageUrl: "/images/machinery/10.jpeg",
    },
    {
      slug: "retort-sterilizer-autoclave",
      name: "Retort Sterilizer / Autoclave",
      purpose: "Commercial pressurized sterilization of sealed pouches, cans, and jars for ambient shelf stability.",
      workingPrinciple: "Steam/water-spray sterilization under counter-pressure eliminates spores without chemical preservatives.",
      application: "Ready-to-eat curries, retort meal pouches, canned foods, and sterilized milk.",
      supportedCategories: "Ready-to-Eat Foods, Beverages, Dairy Alternatives",
      imageUrl: "/images/machinery/WhatsApp Image 2026-12-26 at 09.05.47.jpeg",
    },
    {
      slug: "integrated-spice-processing-unit",
      name: "Integrated Spice Processing Unit",
      purpose: "Complete line for cleaning, grading, grinding/milling, sieving, blending, and pouch packing of spices.",
      workingPrinciple: "Sequential mechanical cleaning, pulverizer milling, vibro-sieving, V-cone/tumbler blending, and FFS pouch packaging.",
      application: "Turmeric, chilli, coriander, regional masala powders, and custom seasoning blends.",
      supportedCategories: "Spices & Seasonings, Ready-to-Eat Foods",
      imageUrl: "/images/machinery/WhatsApp Image 2026-12-26 at 09.05.48.jpeg",
    },
  ];

  for (let i = 0; i < machineryList.length; i++) {
    const m = machineryList[i];
    await prisma.machinery.upsert({
      where: { slug: m.slug },
      update: { ...m, order: i + 1, published: true },
      create: { ...m, order: i + 1, published: true },
    });
  }

  // 5. 13 Testing Equipment Items (100% visually verified against uploaded photos)
  await prisma.testingEquipment.deleteMany({});
  const testingList = [
    {
      slug: "laboratory-benchtop-centrifuge",
      name: "Laboratory Benchtop Centrifuge",
      category: "Separation & Stability",
      purpose: "High-speed centrifugal separation of emulsions, milk fat, juice pulp, and suspended solids.",
      description: "Used to evaluate beverage cloud stability, emulsion separation resistance, and sediment levels.",
      imageUrl: "/images/testing/1.jpeg",
    },
    {
      slug: "soxhlet-fat-extraction-unit",
      name: "Soxhlet Fat Extraction Unit (VELP SER)",
      category: "Proximate & Fat Analysis",
      purpose: "Quantitative determination of crude fat and oil content in snacks, bakery, and dairy foods.",
      description: "Essential for verifying fat percentage for nutrition panels and snack oil-absorption control.",
      imageUrl: "/images/testing/2.jpeg",
    },
    {
      slug: "dietary-fiber-analyzer",
      name: "Dietary & Crude Fiber Analyzer (VELP FIWE)",
      category: "Nutritional Profiling",
      purpose: "Automated acid-alkali digestion and filtration to measure crude and dietary fiber.",
      description: "Supports accurate fiber claims in millet mixes, functional foods, and multigrain bakery items.",
      imageUrl: "/images/testing/3.jpeg",
    },
    {
      slug: "laminar-air-flow-cabinet",
      name: "Laminar Air Flow Cabinet (BIOBASE)",
      category: "Microbiological Prep",
      purpose: "HEPA-filtered sterile workspace for aseptic sample handling and microbiological plating.",
      description: "Protects samples from airborne contamination during hygiene and shelf-life evaluations.",
      imageUrl: "/images/testing/4.jpeg",
    },
    {
      slug: "analytical-micro-balance",
      name: "High-Precision Analytical Balance",
      category: "Formulation Accuracy",
      purpose: "Sub-milligram precision weighing for micro-ingredients, vitamins, flavours, and lab reagents.",
      description: "Ensures exact formulation repeatability and analytical gravimetric accuracy during R&D.",
      imageUrl: "/images/testing/5.jpeg",
    },
    {
      slug: "digital-colorimeter",
      name: "Digital Colorimeter (µC Colorimeter 115)",
      category: "Optical & Color QC",
      purpose: "Measures optical absorbance and color intensity in liquid extracts, beverages, and spices.",
      description: "Maintains uniform visual color consistency across commercial food batches.",
      imageUrl: "/images/testing/6.jpeg",
    },
    {
      slug: "kjeldahl-protein-unit",
      name: "Kjeldahl Protein Digestion & Distillation Unit",
      category: "Protein & Nitrogen QC",
      purpose: "Standardized nitrogen and crude protein determination for food nutrition profiling.",
      description: "Validates protein content in protein powders, dairy alternatives, pulses, and functional mixes.",
      imageUrl: "/images/testing/7.jpeg",
    },
    {
      slug: "halogen-moisture-analyzer",
      name: "Halogen Moisture Analyzer (Precisa EM 120-HR)",
      category: "Moisture & Stability",
      purpose: "Rapid thermogravimetric moisture percentage analysis in raw ingredients and finished foods.",
      description: "Critical for preventing mold growth, caking in spice powders, and loss of crispness in snacks.",
      imageUrl: "/images/testing/8.jpeg",
    },
    {
      slug: "laboratory-muffle-furnace",
      name: "Laboratory Muffle Furnace (Total Ash)",
      category: "Mineral & Ash Analysis",
      purpose: "High-temperature ashing (up to 900°C+) to determine total ash and acid-insoluble ash.",
      description: "Essential quality check for spices, flours, jaggery, and mineral fortification.",
      imageUrl: "/images/testing/9.jpeg",
    },
    {
      slug: "laboratory-hot-air-oven",
      name: "Laboratory Hot Air Oven",
      category: "Moisture & Stability",
      purpose: "Precision thermal drying, glassware sterilization, and accelerated shelf-life stability trials.",
      description: "Supports AOAC oven-moisture determination and thermal stability verification.",
      imageUrl: "/images/testing/10.jpeg",
    },
    {
      slug: "texture-analyzer",
      name: "Food Texture Analyzer (TA.XT plusC)",
      category: "Rheology & Texture",
      purpose: "Quantifies hardness, crunchiness, chewiness, fracturability, and spreadability.",
      description: "Translates subjective sensory bite and softness feedback into repeatable engineering data.",
      imageUrl: "/images/testing/11.jpeg",
    },
    {
      slug: "digital-brix-refractometer",
      name: "Digital Brix Refractometer (0–95 °Brix)",
      category: "Beverage & Syrup QC",
      purpose: "Measures Total Soluble Solids (°Brix) in fruit juices, ketchups, jams, and syrups.",
      description: "Guarantees batch-to-batch sweetness, solids concentration, and flavor consistency.",
      imageUrl: "/images/testing/12.jpeg",
    },
    {
      slug: "benchtop-digital-ph-meter",
      name: "Benchtop Digital pH Meter (HANNA)",
      category: "Chemical & Safety",
      purpose: "High-accuracy pH and temperature measurement for sauces, pickles, beverages, and dairy.",
      description: "Ensures microbial safety thresholds and consistent tangy/balanced flavor profiles.",
      imageUrl: "/images/testing/13.jpeg",
    },
  ];

  for (let i = 0; i < testingList.length; i++) {
    const t = testingList[i];
    await prisma.testingEquipment.upsert({
      where: { slug: t.slug },
      update: { ...t, order: i + 1, published: true },
      create: { ...t, order: i + 1, published: true },
    });
  }

  // 6. Portfolio Projects (clearly labelled illustrative examples)
  const portfolioList = [
    {
      slug: "millet-crunch-functional-snack",
      title: "Millet Crunch — Baked Functional Snack Concept",
      category: "Snacks & Functional Foods",
      clientType: "D2C Startup Concept (Illustrative Case Study)",
      isIllustrative: true,
      description:
        "Developed a high-fiber, baked millet-pulse snack concept with zero palm oil, nitrogen-flushed barrier pouch specs, and FSSAI-structured nutritional panel.",
      stages: [
        "Market White-Space",
        "Millet-Pulse Formulation",
        "Texture & Moisture Testing",
        "3D Pouch Branding",
        "FSSAI Label Readiness",
      ],
      imageUrl: "/images/products/snacks and savouries/extruded puffs and kurkure.jpeg",
    },
    {
      slug: "botanical-rtd-protein-elixir",
      title: "Plant-Protein & Botanical RTD Beverage",
      category: "Beverages & Functional Foods",
      clientType: "Wellness Brand Concept (Illustrative Case Study)",
      isIllustrative: true,
      description:
        "Engineered a smooth, non-chalky plant-protein beverage balanced with natural stevia and thermal pasteurization guidance for ambient distribution.",
      stages: [
        "Protein Solubility R&D",
        "Brix & Viscosity Tuning",
        "Pasteurization Profile",
        "Bottle & Sleeve Design",
      ],
      imageUrl: "/images/products/beverages/protien beverages.jpeg",
    },
    {
      slug: "heritage-gourmet-condiment-line",
      title: "Heritage Artisanal Chutney & Pickle Line",
      category: "Pickles, Sauces & Condiments",
      clientType: "Restaurant-to-Retail Concept (Illustrative Case Study)",
      isIllustrative: true,
      description:
        "Translated a restaurant's signature chutney into a 9-month shelf-stable retail jar through pH/Aw optimization and induction-sealed glass packaging.",
      stages: [
        "Recipe Standardization",
        "pH & Aw Stabilization",
        "Jar & Label Compliance",
        "Retail Launch Kit",
      ],
      imageUrl: "/images/products/pickles-sauces/chutneys and dips.jpeg",
    },
  ];

  for (let i = 0; i < portfolioList.length; i++) {
    const p = portfolioList[i];
    await prisma.portfolioProject.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        category: p.category,
        clientType: p.clientType,
        isIllustrative: p.isIllustrative,
        description: p.description,
        stagesJson: JSON.stringify(p.stages),
        imageUrl: p.imageUrl,
        order: i + 1,
        published: true,
      },
      create: {
        slug: p.slug,
        title: p.title,
        category: p.category,
        clientType: p.clientType,
        isIllustrative: p.isIllustrative,
        description: p.description,
        stagesJson: JSON.stringify(p.stages),
        imageUrl: p.imageUrl,
        order: i + 1,
        published: true,
      },
    });
  }

  // 7. Curated Gallery Items (Uniformly displayed with category filters)
  const existingGalleryCount = await prisma.galleryItem.count();
  if (existingGalleryCount === 0) {
    const galleryItems = [
      { title: "Food R&D Studio & Formulation", category: "Lab & Studio", imageUrl: "/images/gallery/1.jpeg", caption: "Bench-top food science and sensory formulation trials." },
      { title: "Product Innovation & Quality Review", category: "Lab & Studio", imageUrl: "/images/gallery/2.jpeg", caption: "Evaluating texture, appearance, and commercial readiness." },
      { title: "Packaging & Brand Presentation", category: "Lab & Studio", imageUrl: "/images/gallery/3.jpeg", caption: "From lab prototype to retail-ready consumer packaging." },
      { title: "FSSAI Compliance & Labelling Desk", category: "FSSAI Compliance", imageUrl: "/images/fssai/1.jpeg", caption: "Structured FSSAI licensing and nutritional label verification." },
      { title: "Halogen Moisture Testing", category: "Testing Equipment", imageUrl: "/images/testing/1.jpeg", caption: "Precision moisture analysis for shelf-life assurance." },
      { title: "Water Activity & Stability Lab", category: "Testing Equipment", imageUrl: "/images/testing/2.jpeg", caption: "Predicting microbial stability in packaged foods." },
      { title: "Texture & Rheology Evaluation", category: "Testing Equipment", imageUrl: "/images/testing/6.jpeg", caption: "Quantifying crunch, snap, and mouthfeel." },
      { title: "Packaging Seal Integrity Check", category: "Testing Equipment", imageUrl: "/images/testing/10.jpeg", caption: "Vacuum leak testing for zero-spoilage transit." },
      { title: "Twin-Screw Extrusion Line", category: "Machinery", imageUrl: "/images/machinery/1image.jpeg", caption: "Commercial snack extrusion and shaping technology." },
      { title: "High-Shear Homogenizer", category: "Machinery", imageUrl: "/images/machinery/4.jpeg", caption: "Smooth emulsion processing for sauces and beverages." },
      { title: "Automatic FFS Pouch Packaging", category: "Machinery", imageUrl: "/images/machinery/6.jpeg", caption: "Nitrogen-flushed hermetic pouch packaging." },
      { title: "Liquid Filling & Capping Line", category: "Machinery", imageUrl: "/images/machinery/10.jpeg", caption: "Automated hygienic bottling for RTD beverages." },
      { title: "Millet Health Mixes", category: "Food Products", imageUrl: "/images/products/health and functional foods/millet health mixes.jpeg", caption: "Functional nutrition formulated for daily wellness." },
      { title: "Gourmet Tomato Ketchup", category: "Food Products", imageUrl: "/images/products/pickles-sauces/tomoto ketchup.jpeg", caption: "Brix-balanced condiment formulation." },
      { title: "Ready-to-Drink Beverages", category: "Food Products", imageUrl: "/images/products/beverages/ready to drink beverages.jpeg", caption: "Shelf-stable RTD beverage innovation." },
      { title: "Artisanal Cookies & Biscuits", category: "Food Products", imageUrl: "/images/products/bakery and confectionery/biscuits and cookies.jpeg", caption: "Crispness-retained commercial bakery development." },
    ];

    for (let i = 0; i < galleryItems.length; i++) {
      await prisma.galleryItem.create({
        data: { ...galleryItems[i], order: i + 1, published: true },
      });
    }
  }

  // 8. SiteContent defaults
  const siteContents = [
    {
      key: "contact",
      valueJson: JSON.stringify({
        email: "nandanbandal123@gmail.com",
        mobile: "+91 8762784848",
        whatsapp: "918762784848",
        instagram: "https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0",
        address: "India (Address to be updated by NB INNOVATION)",
      }),
    },
    {
      key: "founder",
      valueJson: JSON.stringify({
        name: "Nandan Bandal",
        role: "Founder – NB INNOVATION",
        bio: "A passionate entrepreneur and brand builder driven by the vision of turning innovative ideas into successful brands. With hands-on experience across food product innovation, R&D, production, manufacturing, packaging and labelling, he brings practical industry knowledge and a creative mindset to every project. Having collaborated with startups, delivered freelance projects, participated in industry expos and served 100+ clients, his mission is to make food innovation and brand building easier for every aspiring entrepreneur.",
        quote: "Every great brand begins with an idea. Let's turn yours into reality.",
        imageUrl: "/images/founder/nandan-bandal.jpg",
      }),
    },
  ];

  for (const sc of siteContents) {
    await prisma.siteContent.upsert({
      where: { key: sc.key },
      update: { valueJson: sc.valueJson },
      create: sc,
    });
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
