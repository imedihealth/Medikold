export interface Equipment {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  partner: string;
  logo: string;
  fullDescription?: string;
  specifications?: { label: string; value: string }[];
  features?: string[];
  isExclusive?: boolean;
  badge?: string;
  images?: string[];
}

export const equipmentMockData: Equipment[] = [
  {
    id: "01",
    partner: "Zeugma",
    name: "Zeugma 2.4ATA",
    tagline: "Monoplace Hyperbaric Oxygen Chamber",
    logo: "https://www.hpotech.com/wp-content/uploads/2026/02/HpoTech-Logo-Text.png.webp",
    description: "Sleek, medical-grade monoplace hyperbaric oxygen chamber designed with a futuristic focus on patient comfort, ergonomics, and safety. Operating at 2.4 ATA with automatic emergency operations, it represents the absolute pinnacle of clinical-grade hyperbaric therapy.",
    fullDescription: "The Zeugma 2.4ATA is a state-of-the-art monoplace hyperbaric oxygen chamber that seamlessly balances engineering precision with a refined human-centric design. Engineered for clinical excellence, the chamber operates at a safe and powerful 2.4 ATA pressure, providing optimal Hyperbaric Oxygen Therapy (HBOT). The futuristic design prioritizes the patient experience, offering an expansive interior upholstered in premium faux leather, a comfortable adjustable leather seat, and highly insulating viewports—featuring a 20mm clear acrylic front window and 30mm dome-shaped side windows. To deliver a premium, stress-free clinical session, Zeugma is equipped with an integrated touchpad PC software for fully automated pressure, temperature, and humidity profiling. The system incorporates top-tier safety mechanisms, including automated depressurization (2.4 ATA to 1 ATA in 90 seconds) and detachable components to fit narrow passageways. Medikold is proud to be the sole and exclusive importer of Zeugma hyperbaric chambers in India, bringing this global standard in regenerative and clinical medicine directly to elite Indian healthcare practices.",
    image: "https://static.wixstatic.com/media/7f4142_f211a88251954aafa60cde1f352b398b~mv2.webp/v1/fill/w_640,h_740,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7f4142_f211a88251954aafa60cde1f352b398b~mv2.webp",
    isExclusive: true,
    badge: "Exclusive Indian Importer",
    images: [
      "https://www.hpotech.com/wp-content/uploads/2024/02/zeugma-hyperbaric-chamber-2.webp",
      "https://static.wixstatic.com/media/7f4142_f211a88251954aafa60cde1f352b398b~mv2.webp/v1/fill/w_640,h_740,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7f4142_f211a88251954aafa60cde1f352b398b~mv2.webp",
      "https://www.theicebath.co/cdn/shop/collections/IMG_9196.jpg?v=1767872493",
      "https://cdn.sanity.io/images/z6e8dfa2/production/66c7a39e9e7b5e570bfc5ca4ed7036e532fcdef8-1024x683.webp?q=85&auto=format"
    ],
    specifications: [
      { label: "Operating Pressure", value: "2.4 ATA" },
      { label: "Capacity", value: "Accommodates 1 Patient (up to 200kg)" },
      { label: "Dimensions", value: "Length: 142 cm | Width: 185 cm | Height: 186 cm" },
      { label: "Internal Diameter", value: "166 cm" },
      { label: "Ventilation Rate", value: "350 LPM" },
      { label: "Emergency Depressurization", value: "2.4 ATA to 1 ATA in 90 seconds" },
      { label: "Safety Systems", value: "Dual emergency operation, automatic pressure balancing" },
      { label: "Patient Comfort", value: "Interior faux leather upholstery, 50cm adjustable seat" },
      { label: "Aesthetic Features", value: "12-color RGB LED Light therapy, integrated entertainment system" },
    ],
    features: [
      "Exclusive Indian Import — Medikold is the sole distributor in India",
      "Automated Hyperbaric Software for absolute precision and remote sessions control",
      "Advanced PMMA clear viewport (20mm front window and 30mm dome side window)",
      "Premium interior with high-quality faux leather upholstery and adjustable footrest",
      "Safe closed-system breathing with Overboard Dumping and BIBS regulator",
      "Medical-grade UVC light sterilization between patient sessions",
    ],
  },
  {
    id: "02",
    partner: "EMA Aesthetics",
    name: "Préime DermaFacial",
    tagline: "Precision Facial Rejuvenation",
    logo: "/EMA Aesthetics.jpeg",
    description: "The global gold standard in advanced facial technology. EMA combines multi-technology platforms with proprietary cosmeceuticals to set the clinical benchmark.",
    fullDescription: "Introducing the Préime DermaFacial by EMA Aesthetics—a revolutionary 5-in-1 platform that redefines the gold standard in non-invasive facial rejuvenation. This state-of-the-art system seamlessly integrates five synergistic technologies—Aquafacial, Radiofrequency, Ultrasound, Microcurrent, and CO2 Bohr effect—into one elegant, ergonomic design. Each modality is engineered to optimize skin health and cellular rejuvenation through distinct yet complementary mechanisms. The proprietary Aquafacial utilizes vortex suction and specialized solutions to deeply cleanse and exfoliate, while Radiofrequency delivers controlled thermal energy to tighten skin and stimulate collagen. High-frequency Ultrasound ensures deep penetration of active ingredients, and Microcurrent technology provides muscle-toning and lifting effects. Finally, the Bohr effect naturally enhances oxygenation and vitality. Together, these technologies create a comprehensive treatment ecosystem that addresses a wide spectrum of aesthetic concerns, from acne and hyperpigmentation to fine lines and laxity, delivering unparalleled versatility and measurable clinical results.",
    image: "/Préime DermaFacial.webp",
    images: ["/Préime DermaFacial.webp"],
    specifications: [
      { label: "Technology", value: "5-in-1 Platform" },
      { label: "Modality", value: "Aquafacial, RF, Ultrasound, Microcurrent" },
      { label: "Power Range", value: "100-240V AC" },
      { label: "Certifications", value: "CE, ISO 13485" },
    ],
    features: [
      "Customizable treatment protocols",
      "Real-time biofeedback and monitoring",
      "Ergonomic, lightweight handpieces",
      "Proprietary cosmeceutical integration",
    ],
  },
  {
    id: "03",
    partner: "BTL Industries",
    name: "Emsculpt Neo",
    tagline: "Pioneering Biomedical Innovation",
    logo: "/btl logo.png",
    description: "Global leaders in non-invasive body contouring and muscle stimulation, specialising in bridge technologies that redefine clinical outcomes.",
    fullDescription: "Emsculpt Neo builds off the legacy of its predecessor, simultaneously emitting both radiofrequency (RF) and high-intensity electromagnetic (HIFEM+) energies. The RF heating prepares muscles for exposure to stress, much like a warm-up activity, while simultaneously destroying subcutaneous fat cells through apoptosis. Concurrently, the HIFEM+ energy contracts the muscle fibers at intensities unachievable during voluntary workouts. This combined therapy results in more fat reduction and muscle growth than any single gold standard procedure, cementing BTL Industries as the undeniable leader in body shaping tech.",
    image: "/station-emsculpt-neo-1200x800-1.jpg",
    images: ["/station-emsculpt-neo-1200x800-1.jpg"],
    specifications: [
      { label: "Technology", value: "RF + HIFEM+" },
      { label: "Fat Reduction", value: "Up to 30% on average" },
      { label: "Muscle Growth", value: "Up to 25% on average" },
      { label: "Treatment Time", value: "30 minutes per session" },
    ],
    features: [
      "Dual energy delivery system",
      "Non-invasive with zero downtime",
      "Targeted apoptosis of fat cells",
      "Intensive supramaximal contractions",
    ],
  },
  {
    id: "04",
    partner: "InBody",
    name: "InBody 770",
    tagline: "Clinical Grade Analysis",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s",
    description: "The world leader in body composition analysis. Trusted by elite researchers for unparalleled accuracy and segmental phase angle data.",
    fullDescription: "The InBody 770 goes beyond traditional body composition analysis by providing highly detailed, segment-specific data on muscle, fat, and fluid dynamics. Utilizing direct segmental multi-frequency bioelectrical impedance analysis (DSM-BIA), it generates highly accurate intracellular and extracellular water breakdowns. Researchers and elite medical practitioners trust the 770 for its patented Phase Angle evaluation—a critical metric for cellular integrity and overall patient vitality, making it an indispensable asset in longevity clinics and sports medicine.",
    image: "/inbody-7701.avif",
    images: ["/inbody-7701.avif"],
    specifications: [
      { label: "Analysis Method", value: "DSM-BIA" },
      { label: "Frequencies", value: "1, 5, 50, 250, 500, 1000 kHz" },
      { label: "Test Duration", value: "60 Seconds" },
      { label: "Key Metrics", value: "Phase Angle, ECW/TBW, Visceral Fat Area" },
    ],
    features: [
      "No empirical estimations required",
      "Segmental muscle and fat analysis",
      "Intracellular and extracellular water tracking",
      "Cloud-enabled data management",
    ],
  },
  {
    id: "05",
    partner: "ExoCoBio",
    name: "ASCE+ SRLV",
    tagline: "Regenerative Exosome Therapy",
    logo: "/ExoCoBio.png",
    description: "Pioneers in exosome-based regenerative aesthetics, unlocking stem cell communication for intensive, visible skin repair with minimal downtime.",
    fullDescription: "ASCE+ SRLV by ExoCoBio is a lyophilized exosome powder that harnesses the communicative power of stem cell-derived exosomes to stimulate remarkable skin regeneration. With billions of pure exosomes per vial, it deeply influences the synthesis of collagen, elastin, and fibroblasts at the cellular level. This groundbreaking biotherapy significantly accelerates tissue repair, drastically reduces inflammation, and comprehensively restores the skin barrier, positioning it as the ultimate complement to laser therapy and microneedling.",
    image: "/ ASCE+ SRLV.jpg",
    images: ["/ ASCE+ SRLV.jpg"],
    specifications: [
      { label: "Formulation", value: "Lyophilized Exosome Powder" },
      { label: "Purity", value: "Over 5 billion exosomes per vial" },
      { label: "Source", value: "Stem cell-derived" },
      { label: "Application", value: "Topical / Post-procedure" },
    ],
    features: [
      "Accelerated tissue repair and healing",
      "Significant reduction in inflammation",
      "Enhanced collagen and elastin synthesis",
      "Optimal synergist for microneedling and lasers",
    ],
  }
];
