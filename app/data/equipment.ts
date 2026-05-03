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
}

export const equipmentMockData: Equipment[] = [
  {
    id: "01",
    partner: "EMA Aesthetics",
    name: "Préime DermaFacial",
    tagline: "Precision Facial Rejuvenation",
    logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png",
    description: "The global gold standard in advanced facial technology. EMA combines multi-technology platforms with proprietary cosmeceuticals to set the clinical benchmark.",
    fullDescription: "Introducing the Préime DermaFacial by EMA Aesthetics—a revolutionary 5-in-1 platform that redefines the gold standard in non-invasive facial rejuvenation. This state-of-the-art system seamlessly integrates five synergistic technologies—Aquafacial, Radiofrequency, Ultrasound, Microcurrent, and CO2 Bohr effect—into one elegant, ergonomic design. Each modality is engineered to optimize skin health and cellular rejuvenation through distinct yet complementary mechanisms. The proprietary Aquafacial utilizes vortex suction and specialized solutions to deeply cleanse and exfoliate, while Radiofrequency delivers controlled thermal energy to tighten skin and stimulate collagen. High-frequency Ultrasound ensures deep penetration of active ingredients, and Microcurrent technology provides muscle-toning and lifting effects. Finally, the Bohr effect naturally enhances oxygenation and vitality. Together, these technologies create a comprehensive treatment ecosystem that addresses a wide spectrum of aesthetic concerns, from acne and hyperpigmentation to fine lines and laxity, delivering unparalleled versatility and measurable clinical results.",
    image: "https://endlessbeauty.clinic/wp-content/uploads/2025/02/prieme.png",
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
    id: "02",
    partner: "BTL Industries",
    name: "Emsculpt Neo",
    tagline: "Pioneering Biomedical Innovation",
    logo: "https://www.btlnet.co.in/img/logo.png",
    description: "Global leaders in non-invasive body contouring and muscle stimulation, specialising in bridge technologies that redefine clinical outcomes.",
    fullDescription: "Emsculpt Neo builds off the legacy of its predecessor, simultaneously emitting both radiofrequency (RF) and high-intensity electromagnetic (HIFEM+) energies. The RF heating prepares muscles for exposure to stress, much like a warm-up activity, while simultaneously destroying subcutaneous fat cells through apoptosis. Concurrently, the HIFEM+ energy contracts the muscle fibers at intensities unachievable during voluntary workouts. This combined therapy results in more fat reduction and muscle growth than any single gold standard procedure, cementing BTL Industries as the undeniable leader in body shaping tech.",
    image: "https://bodybybtl.com/assets/Image-Elements/neo-device-img__ScaleWidthWzEwMjRd.jpg",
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
    id: "03",
    partner: "InBody",
    name: "InBody 770",
    tagline: "Clinical Grade Analysis",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s",
    description: "The world leader in body composition analysis. Trusted by elite researchers for unparalleled accuracy and segmental phase angle data.",
    fullDescription: "The InBody 770 goes beyond traditional body composition analysis by providing highly detailed, segment-specific data on muscle, fat, and fluid dynamics. Utilizing direct segmental multi-frequency bioelectrical impedance analysis (DSM-BIA), it generates highly accurate intracellular and extracellular water breakdowns. Researchers and elite medical practitioners trust the 770 for its patented Phase Angle evaluation—a critical metric for cellular integrity and overall patient vitality, making it an indispensable asset in longevity clinics and sports medicine.",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhm3aveVlntD5ZjEkU1BFjnmWghfCWtA66GLdOPkBGREYWCHyJqa83gwBjw6GNb_7UWwVbQXqFy4JnA2UYsdruVd2AKNWiYVzHudF8umsrXBfTcIG9TCOZsEtnRpn_iGf9TFDnmP2NTj92R/s1600/770+machine_02.jpg",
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
    id: "04",
    partner: "ExoCoBio",
    name: "ASCE+ SRLV",
    tagline: "Regenerative Exosome Therapy",
    logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg",
    description: "Pioneers in exosome-based regenerative aesthetics, unlocking stem cell communication for intensive, visible skin repair with minimal downtime.",
    fullDescription: "ASCE+ SRLV by ExoCoBio is a lyophilized exosome powder that harnesses the communicative power of stem cell-derived exosomes to stimulate remarkable skin regeneration. With billions of pure exosomes per vial, it deeply influences the synthesis of collagen, elastin, and fibroblasts at the cellular level. This groundbreaking biotherapy significantly accelerates tissue repair, drastically reduces inflammation, and comprehensively restores the skin barrier, positioning it as the ultimate complement to laser therapy and microneedling.",
    image: "https://laboderm-skin.com/wp-content/uploads/2021/07/asce-derma-signal-kit-exosome.jpg",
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
