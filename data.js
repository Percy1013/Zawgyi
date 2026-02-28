/* Starter dataset (seeded into LocalStorage on first run)
   Admin can modify later; public pages always read from LocalStorage.
*/
window.ZP_SEED = {
  meta: {
    siteName: "Zawgyi's Pharmacy",
    lastSeededISO: new Date().toISOString()
  },

  announcements: [
    {
      id: "a1",
      title: "Free Pharmacist 상담 (Consultation) Weekend",
      message: "Meet our in-store pharmacist for OTC advice and safe medication guidance (Sat–Sun, 2–6pm).",
      dateISO: "2026-02-10"
    },
    {
      id: "a2",
      title: "New: Click & Collect (Demo)",
      message: "Browse products online and use the product pages to check details. (Static demo for coursework.)",
      dateISO: "2026-02-12"
    },
    {
      id: "a3",
      title: "Health Tips Updated Weekly",
      message: "Check our Health Tips section for practical self-care and prevention advice.",
      dateISO: "2026-02-15"
    }
  ],

  news: [
    {
      id: "n1",
      title: "Flu Season Reminder: Vaccination & Prevention",
      excerpt: "Simple routines like hand hygiene and adequate sleep reduce infection risk.",
      content: "As flu season approaches, prevention matters. Keep hands clean, avoid touching your face, and consider vaccination if suitable. If you have chronic conditions, consult a healthcare professional before taking new medications.",
      dateISO: "2026-02-18"
    },
    {
      id: "n2",
      title: "Understanding OTC Pain Relief Options",
      excerpt: "Paracetamol and ibuprofen are common, but each has precautions.",
      content: "OTC pain relief can help for mild to moderate pain. Always check the active ingredient, avoid double-dosing, and read warnings. Some products may not be suitable for certain stomach, kidney, or allergy conditions.",
      dateISO: "2026-02-16"
    },
    {
      id: "n3",
      title: "Skincare Basics: Gentle Routine for Sensitive Skin",
      excerpt: "A simple cleanser + moisturizer + sunscreen often works best.",
      content: "Sensitive skin may react to fragrance or harsh exfoliation. Use gentle products, patch test new items, and introduce changes one at a time. Sun protection is essential daily.",
      dateISO: "2026-02-14"
    },
    {
      id: "n4",
      title: "Vitamin D: When to Consider Supplementation",
      excerpt: "Lifestyle, diet, and sunlight exposure influence Vitamin D levels.",
      content: "Vitamin D supports bone health. If you have limited sunlight exposure, you may consider supplements. However, avoid excessive intake. Consult a professional if unsure.",
      dateISO: "2026-02-11"
    },
    {
      id: "n5",
      title: "Allergy Season: Tips to Reduce Symptoms",
      excerpt: "Reduce triggers at home and pick suitable OTC options carefully.",
      content: "Common triggers include dust mites and pollen. Wash bedding regularly, use air filters if needed, and check OTC antihistamine labels for possible drowsiness. Seek advice if symptoms persist.",
      dateISO: "2026-02-09"
    }
  ],

  events: [
    {
      id: "e1",
      title: "Medication Safety Workshop (Beginner-Friendly)",
      location: "Zawgyi’s Pharmacy (Demo Store)",
      dateISO: "2026-03-02",
      time: "18:30",
      description: "Learn how to read labels, avoid interactions, and store medicines safely."
    },
    {
      id: "e2",
      title: "Blood Pressure Screening Day",
      location: "Partner Clinic Booth",
      dateISO: "2026-03-05",
      time: "12:00",
      description: "Quick BP checks + guidance on healthy lifestyle habits (demo)."
    },
    {
      id: "e3",
      title: "Skincare Mini Consultation",
      location: "Derm Partner Counter",
      dateISO: "2026-03-08",
      time: "15:00",
      description: "Get routine suggestions for oily, dry, or sensitive skin (demo)."
    },
    {
      id: "e4",
      title: "Healthy Habits: Sleep & Recovery Talk",
      location: "Online Live (Demo)",
      dateISO: "2026-03-12",
      time: "20:00",
      description: "A short session on sleep hygiene, stress reduction, and recovery."
    },
    {
      id: "e5",
      title: "Allergy Care Q&A",
      location: "In-store Info Corner",
      dateISO: "2026-03-16",
      time: "19:00",
      description: "Ask common questions about allergy relief and trigger management."
    },
    {
      id: "e6",
      title: "Basic First Aid Essentials",
      location: "Zawgyi’s Pharmacy (Demo Store)",
      dateISO: "2026-03-20",
      time: "18:00",
      description: "What to keep in a home kit: antiseptics, bandages, and safe usage."
    }
  ],

  tenants: [
    {
      id: "t1",
      name: "GreenLeaf Clinic (Partner)",
      type: "Clinic",
      summary: "General practice consultations & basic health screening.",
      contact: "clinic@greenleaf-demo.com",
      hours: "Mon–Fri 10:00–19:00"
    },
    {
      id: "t2",
      name: "DermaCare Counter",
      type: "Skincare Partner",
      summary: "Sensitive-skin friendly recommendations & product matching (demo).",
      contact: "support@dermacare-demo.com",
      hours: "Daily 11:00–20:00"
    },
    {
      id: "t3",
      name: "NutriPlus Vitamins",
      type: "Brand",
      summary: "Vitamins and minerals for daily wellness.",
      contact: "hello@nutriplus-demo.com",
      hours: "Online support 24/7"
    },
    {
      id: "t4",
      name: "CareFirst First Aid",
      type: "Brand",
      summary: "First-aid essentials for home and travel.",
      contact: "care@carefirst-demo.com",
      hours: "Mon–Fri 09:00–18:00"
    },
    {
      id: "t5",
      name: "BreatheEasy Allergy",
      type: "Brand",
      summary: "Allergy care range and guidance materials (demo).",
      contact: "info@breatheeasy-demo.com",
      hours: "Mon–Sat 10:00–18:00"
    },
    {
      id: "t6",
      name: "SunGuard Skincare",
      type: "Brand",
      summary: "Daily sunscreens + gentle cleansers (demo).",
      contact: "hi@sunguard-demo.com",
      hours: "Daily 10:00–20:00"
    }
  ],

  products: [
    {
      id: "p1",
      name: "Paracetamol 500mg Tablets (10s)",
      category: "OTC Medicine",
      price: 3.90,
      short: "For fever and mild pain relief (read label; avoid double dosing).",
      details: "Contains paracetamol. Do not exceed recommended dose. If symptoms persist, consult a professional.",
      usage: "Adults: follow label directions.",
      warnings: "Avoid combining with other paracetamol-containing products."
    },
    {
      id: "p2",
      name: "Ibuprofen 200mg Tablets (10s)",
      category: "OTC Medicine",
      price: 4.50,
      short: "For inflammation-related pain (check stomach sensitivity).",
      details: "NSAID option for pain and inflammation. Take with food if needed.",
      usage: "Adults: follow label directions.",
      warnings: "Not suitable for some stomach, kidney, or allergy conditions."
    },
    {
      id: "p3",
      name: "Cough & Cold Syrup (100ml)",
      category: "OTC Medicine",
      price: 7.90,
      short: "Soothes cough; check drowsiness warning.",
      details: "Multi-symptom cough relief syrup. Read precautions for driving/operating machinery.",
      usage: "Use measuring cup; follow label directions.",
      warnings: "May cause drowsiness; avoid alcohol."
    },
    {
      id: "p4",
      name: "Antihistamine Tablets (10s)",
      category: "OTC Medicine",
      price: 5.80,
      short: "Allergy relief (some types may cause drowsiness).",
      details: "For sneezing, itchy eyes, runny nose. Check whether non-drowsy.",
      usage: "Follow label directions.",
      warnings: "Consult professional if pregnant or on other medications."
    },

    {
      id: "p5",
      name: "Vitamin C 1000mg (30s)",
      category: "Vitamins",
      price: 12.90,
      short: "Daily immune support (do not exceed stated intake).",
      details: "Vitamin C supplement for general wellness support.",
      usage: "Take 1 daily after meal (label guidance).",
      warnings: "Excessive intake may cause stomach discomfort."
    },
    {
      id: "p6",
      name: "Multivitamin Adults (30s)",
      category: "Vitamins",
      price: 15.90,
      short: "Broad-spectrum daily multivitamin.",
      details: "Supports general nutrition alongside a balanced diet.",
      usage: "Take 1 daily with food.",
      warnings: "Not a substitute for a balanced diet."
    },
    {
      id: "p7",
      name: "Omega-3 Fish Oil (60s)",
      category: "Vitamins",
      price: 22.90,
      short: "Supports heart and general wellness.",
      details: "Omega-3 supplement. Check for fish allergies.",
      usage: "Take as per label.",
      warnings: "Avoid if allergic to fish/seafood."
    },
    {
      id: "p8",
      name: "Vitamin D3 1000 IU (60s)",
      category: "Vitamins",
      price: 18.50,
      short: "Bone health support; avoid over-supplementation.",
      details: "Vitamin D3 supplement. Consider professional advice if unsure.",
      usage: "Take as per label.",
      warnings: "Do not exceed recommended intake."
    },

    {
      id: "p9",
      name: "Gentle Facial Cleanser (200ml)",
      category: "Skincare",
      price: 14.90,
      short: "Fragrance-free gentle cleanser for daily use.",
      details: "Suitable for sensitive skin; patch test recommended.",
      usage: "Use morning and night; rinse thoroughly.",
      warnings: "Stop use if irritation occurs."
    },
    {
      id: "p10",
      name: "Moisturizing Cream (100g)",
      category: "Skincare",
      price: 16.90,
      short: "Barrier-support moisturizer for dry skin.",
      details: "Helps reduce dryness and supports skin barrier.",
      usage: "Apply after cleansing.",
      warnings: "Avoid broken skin; discontinue if irritation occurs."
    },
    {
      id: "p11",
      name: "Sunscreen SPF50+ (50ml)",
      category: "Skincare",
      price: 19.90,
      short: "Broad spectrum UV protection for daily use.",
      details: "Apply generously and reapply regularly, especially outdoors.",
      usage: "Apply 15 minutes before sun exposure.",
      warnings: "Reapply after sweating/swimming."
    },
    {
      id: "p12",
      name: "Acne Spot Gel (15ml)",
      category: "Skincare",
      price: 11.90,
      short: "Targeted spot care; use sparingly.",
      details: "Helps with occasional blemishes; avoid overuse to reduce dryness.",
      usage: "Apply to affected area as directed.",
      warnings: "Avoid eyes; discontinue if irritation occurs."
    }
  ],

  healthTips: [
    {
      id: "h1",
      title: "How to Read OTC Labels Safely",
      summary: "Learn active ingredients, dosing, and warnings to avoid double-dosing.",
      content: "Check the active ingredient first. Avoid taking two products with the same ingredient (e.g., paracetamol). Review dosage, age limits, and warnings. If you take other medicines, ask a professional about interactions.",
      dateISO: "2026-02-08"
    },
    {
      id: "h2",
      title: "A Simple Skincare Routine (3 Steps)",
      summary: "Cleanse, moisturize, protect. Keep it consistent for best results.",
      content: "For most people: gentle cleanser, moisturizer, and daily sunscreen. Introduce new products one at a time and patch test to reduce irritation.",
      dateISO: "2026-02-10"
    },
    {
      id: "h3",
      title: "Hydration: What Actually Helps",
      summary: "Small habits like water reminders and balanced meals support hydration.",
      content: "Hydration isn’t only water—soups, fruits, and balanced electrolytes matter. Watch for excessive caffeine and adjust based on activity level.",
      dateISO: "2026-02-12"
    },
    {
      id: "h4",
      title: "Managing Seasonal Allergies",
      summary: "Reduce triggers at home and pick suitable OTC options carefully.",
      content: "Keep windows closed during high pollen times, wash bedding, and vacuum regularly. Some antihistamines can cause drowsiness—read labels before driving.",
      dateISO: "2026-02-14"
    },
    {
      id: "h5",
      title: "Sleep Hygiene for Better Recovery",
      summary: "Improve sleep with a consistent routine and reduced screen time.",
      content: "Set a consistent sleep schedule, reduce screens 60 minutes before bed, and keep your room cool and dark. If sleep issues persist, consult a professional.",
      dateISO: "2026-02-16"
    }
  ]
};