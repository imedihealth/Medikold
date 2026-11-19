"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, Activity, Shield, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import your own components — adjust paths as needed
import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import InquiryModal from "../components/equipment/InquiryModal";
import { SchemaScript } from "../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
  generateBreadcrumbSchema,
  generateItemListSchema,
  generateWebPageSchema,
} from "@/lib/schema";
import { toAbsoluteUrl } from "@/lib/seo-metadata";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const partners = [
  {
    id: "01",
    name: "Zeugma",
    tagline: "Monoplace Hyperbaric Oxygen Chamber",
    logo: "https://www.hpotech.com/wp-content/uploads/2026/02/HpoTech-Logo-Text.png.webp",
    description:
      "Futuristic, medical-grade monoplace hyperbaric oxygen chambers operating at 2.4 ATA. Medikold is proud to be the exclusive and sole importer of Zeugma technology in India.",
    flagship: "Zeugma 2.4ATA",
    category: "Hyperbaric Oxygen Therapy",
    image: "https://www.hpotech.com/wp-content/uploads/2024/02/zeugma-hyperbaric-chamber-2.webp",
  },
  {
    id: "02",
    name: "EMA Aesthetics",
    tagline: "Precision Facial Rejuvenation",
    logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png",
    description:
      "The global gold standard in advanced facial technology. EMA combines multi-technology platforms with proprietary cosmeceuticals to set the clinical benchmark.",
    flagship: "Préime DermaFacial",
    category: "5-in-1 Facial Platform",
    image: "https://endlessbeauty.clinic/wp-content/uploads/2025/02/prieme.png",
  },
  {
    id: "03",
    name: "BTL Industries",
    tagline: "Pioneering Biomedical Innovation",
    logo: "https://www.btlnet.com/btl-logo.png",
    description:
      "Global leaders in non-invasive body contouring and muscle stimulation, specialising in bridge technologies that redefine clinical outcomes.",
    flagship: "Emsculpt Neo",
    category: "Body Contouring",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=85",
  },
  {
    id: "04",
    name: "InBody",
    tagline: "Clinical Grade Analysis",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s",
    description:
      "The world leader in body composition analysis. Trusted by elite researchers for unparalleled accuracy and segmental phase angle data.",
    flagship: "InBody 770",
    category: "Body Composition Analyzer",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&q=85",
  },
  {
    id: "05",
    name: "ExoCoBio",
    tagline: "Regenerative Exosome Therapy",
    logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg",
    description:
      "Pioneers in exosome-based regenerative aesthetics, unlocking stem cell communication for intensive, visible skin repair with minimal downtime.",
    flagship: "ASCE+ SRLV",
    category: "Regenerative Aesthetics",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=85",
  },
];

const certifications = ["Manufacturer Specs", "Site Readiness", "Installation Support", "Operator Training"];

const trainingItems = [
  "Direct Clinical Mentorship",
  "Peer-to-Peer Training Hubs",
  "Continuous Technical Refreshers",
];

const metrics = [
  { label: "Catalog Systems", val: "25" },
  { label: "Partner Brands", val: "14" },
  { label: "HBOT Pressure", val: "2.4 ATA" },
  { label: "Technical Support", val: "On-Site" },
];

const equipmentCategories = [
  {
    title: "Diagnostic Equipment",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&q=85",
    items: ["Body Composition Analyzers", "ECG Monitors", "Ultrasound Units"],
  },
  {
    title: "Aesthetic Devices",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=85",
    items: ["Facial Platforms", "Body Contouring", "Laser Systems"],
  },
  {
    title: "Regenerative Therapy",
    img: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=85",
    items: ["Exosome Kits", "PRP Systems", "Microneedling RF"],
  },
];

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function MedicalEquipmentPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [activePartner, setActivePartner] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".bmw-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 1, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const pageUrl = `${BUSINESS_URL}/medical-equipment`;
  const pageDescription =
    "Explore Medikold medical equipment partners, diagnostic devices, aesthetic platforms, regenerative therapy systems, and clinical technology support.";
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Medical Equipment", url: pageUrl },
  ]);
  const collectionPageSchema = generateWebPageSchema({
    name: "Medical Equipment",
    url: pageUrl,
    description: pageDescription,
    pageType: "CollectionPage",
    isPartOf: {
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
  });
  const equipmentItemListSchema = generateItemListSchema(
    "Medikold Medical Equipment Partners",
    partners.map((partner) => ({
      name: `${partner.name} - ${partner.flagship}`,
      url: `${BUSINESS_URL}/equipment/${partner.id}`,
      description: partner.description,
      image: toAbsoluteUrl(partner.image),
    }))
  );

  return (
    <PageShell headerVariant="transparent">
      <main>
        <SchemaScript
          id="medical-equipment-schema"
          schema={[breadcrumbSchema, collectionPageSchema, equipmentItemListSchema]}
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');

          :root {
            --primary: #2563EB;
            --dark: #0F172A;
            --light: #F8FAFC;
            --border: rgba(226, 232, 240, 0.8);
          }

          * { box-sizing: border-box; }

          .eq-page {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background: #fff;
            color: var(--dark);
            overflow-x: hidden;
          }

          /* ─── HERO ─── */
          .hero-wrap {
            padding: 160px 24px 80px;
            background: radial-gradient(circle at 10% 20%, #eff6ff 0%, #ffffff 90%);
          }
          .hero-grid {
            max-width: 1240px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 60px;
            align-items: center;
          }
          .hero-h1 {
            font-family: 'Playfair Display', serif;
            font-size: clamp(40px, 6vw, 82px);
            font-weight: 600;
            line-height: 0.95;
            letter-spacing: -0.04em;
            margin: 0 0 24px;
          }
          .hero-h1 span { color: var(--primary); font-style: italic; }
          .hero-p {
            font-size: clamp(16px, 2vw, 20px);
            color: #64748B;
            margin-bottom: 40px;
            max-width: 520px;
            line-height: 1.6;
          }
          .btn-primary {
            background: var(--dark);
            color: #fff;
            padding: 16px 32px;
            border-radius: 100px;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 12px;
            transition: 0.3s;
            text-decoration: none;
            font-size: 15px;
          }
          .btn-primary:hover {
            background: var(--primary);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2);
          }

          /* ─── STATS ─── */
          .stats-dark { background: var(--dark); color: #fff; padding: clamp(60px, 8vw, 100px) 24px; }
          .stats-grid {
            max-width: 1240px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
          }
          .stat-item { text-align: center; }
          .stat-val {
            font-size: clamp(36px, 5vw, 56px);
            font-weight: 700;
            display: block;
            margin-bottom: 12px;
            color: #fff;
            letter-spacing: -0.02em;
          }
          .stat-lbl {
            color: #94A3B8;
            font-size: 13px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.15em;
          }

          /* ─── BENTO GRID ─── */
          .bento-section { padding: clamp(60px, 10vw, 120px) 24px; background: var(--light); }
          .bento-grid {
            max-width: 1240px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
          }
          .bento-card {
            background: #fff;
            border-radius: 32px;
            overflow: hidden;
            border: 1px solid var(--border);
            transition: 0.5s cubic-bezier(0.2, 1, 0.2, 1);
            display: flex;
            flex-direction: column;
          }
          .bento-card:hover {
            transform: translateY(-12px);
            box-shadow: 0 40px 80px rgba(15, 23, 42, 0.08);
            border-color: var(--primary);
          }
          .card-img {
            width: 100%;
            height: 260px;
            object-fit: cover;
            display: block;
            flex-shrink: 0;
          }
          .card-content { padding: 36px; flex: 1; display: flex; flex-direction: column; }

          /* ─── RESPONSIVE BREAKPOINTS ─── */
          @media (max-width: 1024px) {
            .hero-grid { grid-template-columns: 1fr; text-align: center; gap: 40px; }
            .hero-p { margin-left: auto; margin-right: auto; }
            .hero-grid > div:last-child { display: none; }
            .bento-grid { grid-template-columns: repeat(2, 1fr); }
            .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; }
          }

          @media (max-width: 640px) {
            .hero-wrap { padding: 120px 20px 60px; }
            .bento-grid { grid-template-columns: 1fr; }
            .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 32px; }
            .card-img { height: 220px; }
          }
        `}</style>

        <div className="eq-page">

          {/* ══ HERO ═══════════════════════════════════════════════════════ */}
          <section className="hero-wrap" ref={heroRef}>
            <div className="hero-grid">
              <div>
                <h1 className="hero-h1">
                  Clinical Grade <span>Gear</span> for Modern Care.
                </h1>
                <p className="hero-p">
                  Explore professional medical equipment, partner technologies,
                  and clinic-grade care systems in one place.
                </p>
                <Link href="/equipment" className="btn-primary">
                  Start Browsing <ShoppingBag size={20} />
                </Link>
              </div>
              {/* Hero right side — decorative metrics card (hidden on mobile) */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: 24,
                  padding: "40px 36px",
                  border: "1px solid var(--border)",
                  boxShadow: "0 20px 60px rgba(15,23,42,0.06)",
                }}
              >
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "20px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#757575",
                      }}
                    >
                      {m.label}
                    </span>
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: "var(--dark)",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {m.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ STATS ══════════════════════════════════════════════════════ */}
          <section className="stats-dark">
            <div className="stats-grid">
              {metrics.map((m) => (
                <div key={m.label} className="stat-item">
                  <span className="stat-val">{m.val}</span>
                  <span className="stat-lbl">{m.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ══ PARTNER SHOWCASE ═══════════════════════════════════════════ */}
          <section
            id="partners"
            className="grid grid-cols-1 lg:grid-cols-[280px_1fr] border-b border-[#262626]/[0.12]"
          >
            {/* Sidebar */}
            <div className="lg:sticky lg:top-0 lg:self-start flex flex-row lg:flex-col flex-wrap gap-2 lg:gap-0 px-[clamp(20px,4vw,24px)] lg:px-12 py-[clamp(24px,4vw,40px)] lg:py-20 border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12]">
              <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#757575] mb-6 lg:mb-8 w-full">
                Partner Index
              </div>
              {partners.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActivePartner(i)}
                  className={`bg-transparent border-none border-b border-[#262626]/[0.12] cursor-pointer py-[14px] lg:py-[18px] text-left text-sm leading-[1.3] w-full transition-all duration-200 flex items-center gap-[10px] ${activePartner === i
                    ? "text-[#262626] font-bold"
                    : "text-[#757575] font-normal hover:text-[#262626]"
                    }`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-[0.1em] min-w-[24px] transition-colors duration-200 ${activePartner === i ? "text-[#1c69d4]" : "text-[#bbbbbb]"
                      }`}
                  >
                    {p.id}
                  </span>
                  <div className="flex-1">
                    {p.name}
                    <span
                      className={`block h-[2px] bg-[#1c69d4] origin-left transition-transform duration-300 ease-[cubic-bezier(.76,0,.24,1)] mt-1 ${activePartner === i ? "scale-x-100" : "scale-x-0"
                        }`}
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Detail panel */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePartner}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2"
              >
                {/* Text */}
                <div className="flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12] px-[clamp(28px,6vw,64px)] py-[clamp(40px,8vw,80px)]">
                  <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#1c69d4] mb-6">
                    {partners[activePartner].category}
                  </div>
                  <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(24px,3.5vw,52px)] text-[#262626] mb-7 max-w-[380px]">
                    {partners[activePartner].flagship}
                  </h2>
                  <p className="text-[15px] leading-[1.75] text-[#757575] font-light max-w-[360px] mb-12">
                    {partners[activePartner].description}
                  </p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-[6px] text-[11px] font-bold tracking-[0.13em] uppercase text-[#1c69d4] border-none bg-transparent cursor-pointer border-b border-[#1c69d4] pb-[2px] transition-colors duration-200 hover:text-[#0653b6] w-fit p-0"
                  >
                    Enquire Now
                    <ArrowUpRight size={12} />
                  </button>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden" style={{ minHeight: "clamp(320px, 45vw, 520px)" }}>
                  <motion.img
                    key={partners[activePartner].image}
                    src={partners[activePartner].image}
                    alt={partners[activePartner].flagship}
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      filter: "grayscale(15%) contrast(1.06)",
                    }}
                  />
                  {/* Logo badge */}
                  <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-5 py-3 border-l-[3px] border-[#1c69d4]">
                    <img
                      src={partners[activePartner].logo}
                      alt={partners[activePartner].name}
                      style={{ height: 32, objectFit: "contain", filter: "grayscale(1)", display: "block", maxWidth: 150 }}
                    />
                  </div>
                  {/* Number overlay */}
                  <div className="absolute bottom-5 right-5 text-[72px] font-black text-white/[0.08] leading-none tracking-[-0.04em] pointer-events-none select-none">
                    {partners[activePartner].id}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* ══ TRAINING ═══════════════════════════════════════════════════ */}
          <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#141414] border-b border-white/[0.08]">
            {/* Image pair */}
            <div
              className="grid grid-cols-2 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]"
              style={{ minHeight: "clamp(260px, 40vw, 560px)" }}
            >
              <div className="overflow-hidden border-r border-white/[0.08]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                  alt="Clinical training"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.6) grayscale(20%)",
                  }}
                />
              </div>
              <div className="overflow-hidden flex items-end">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80"
                  alt="Scientific training"
                  style={{
                    width: "100%",
                    height: "80%",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.6) grayscale(20%)",
                  }}
                />
              </div>
            </div>

            {/* Text */}
            <div className="bmw-fade flex flex-col justify-center px-[clamp(28px,6vw,88px)] py-[clamp(48px,8vw,112px)]">
              <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#bbbbbb] mb-7">
                HANDS-ON MASTERY
              </div>
              <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(28px,4vw,60px)] text-white mb-7 max-w-[440px]">
                Clinical<br />
                Certification<br />
                &amp; Workshops.
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#bbbbbb] font-light max-w-[380px] mb-12">
                Advanced clinical technology requires structured onboarding. Medikold coordinates
                on-site operator training, workflow guidance, and technical refreshers with manufacturer product specialists.
              </p>
              <div className="border-t border-white/10 mb-12">
                {trainingItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 py-[18px] border-b border-white/[0.08] text-sm font-normal text-white"
                  >
                    <span className="w-1.5 h-1.5 bg-[#1c69d4] shrink-0 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
              <a
                href="/contact"
                className="inline-flex items-center gap-[10px] px-8 py-[15px] bg-transparent text-white text-base font-bold no-underline border border-white/40 transition-all duration-200 hover:bg-white hover:text-[#262626] self-start"
              >
                Join Next Workshop
                <ArrowUpRight size={14} />
              </a>
            </div>
          </section>

          {/* ══ EQUIPMENT CATEGORIES ═══════════════════════════════════════ */}
          <section className="bento-section">
            <div style={{ textAlign: "center", marginBottom: "clamp(48px,8vw,80px)" }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(36px,5vw,56px)",
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                Essential Care
              </h2>
              <p style={{ color: "#64748B", fontSize: "clamp(15px,1.5vw,18px)", marginTop: 12 }}>
                Select a category to view available technologies and partner systems.
              </p>
            </div>

            <div className="bento-grid">
              {equipmentCategories.map((cat, i) => (
                <div key={i} className="bento-card">
                  <img
                    src={cat.img}
                    className="card-img"
                    alt={cat.title}
                    loading="lazy"
                  />
                  <div className="card-content">
                    <h3 style={{ fontSize: "clamp(20px,2vw,28px)", fontWeight: 700, marginBottom: 20, marginTop: 0 }}>
                      {cat.title}
                    </h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", flex: 1 }}>
                      {cat.items.map((item, j) => (
                        <li
                          key={j}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            marginBottom: 14,
                            color: "#475569",
                            fontWeight: 500,
                            fontSize: 15,
                          }}
                        >
                          <CheckCircle2 size={18} color="#2563EB" style={{ flexShrink: 0 }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        color: "#2563EB",
                        fontWeight: 700,
                        textDecoration: "none",
                        fontSize: 15,
                      }}
                    >
                      Request Setup <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ══ COMPLIANCE ═════════════════════════════════════════════════ */}
          <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#1a1a1a] border-b border-white/[0.08]">
            {/* Text */}
            <div className="flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/[0.08] px-[clamp(28px,6vw,88px)] py-[clamp(48px,8vw,112px)]">
              <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#bbbbbb] mb-6">
                TECHNICAL DOCUMENTATION
              </div>
              <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(24px,3.5vw,52px)] text-white mb-7">
                Documented to<br />
                <span className="text-[#1c69d4]">Manufacturer</span><br />
                Specifications.
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#bbbbbb] font-light max-w-[400px]">
                Each platform in Medikold&apos;s catalog is supplied with its manufacturer-issued
                technical documentation, model-specific regulatory classifications, and site-preparation
                guidelines. Contact our team to review applicable certifications for each individual model.
              </p>
            </div>

            {/* Certifications */}
            <div className="flex flex-col justify-center gap-10 px-[clamp(28px,6vw,88px)] py-[clamp(48px,8vw,112px)]">
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert}
                    className="inline-flex items-center justify-center px-6 py-3 bg-transparent border border-white/15 text-[11px] font-bold tracking-[0.14em] uppercase text-white transition-colors duration-200 cursor-default hover:border-[#1c69d4] hover:text-[#1c69d4]"
                  >
                    {cert}
                  </div>
                ))}
              </div>
              <div className="border-t border-white/[0.08] pt-8">
                {[
                  { label: "Model Documentation", value: "Per System" },
                  { label: "Site Assessment", value: "Included" },
                  { label: "Operator Handover", value: "Guided" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center py-4 border-b border-white/[0.06]"
                  >
                    <span className="text-[13px] text-[#757575]">{item.label}</span>
                    <span className="text-xl font-light text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ CTA ════════════════════════════════════════════════════════ */}
          <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#141414] text-white overflow-hidden">
            {/* Left */}
            <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08] px-[clamp(28px,6vw,88px)] py-[clamp(48px,8vw,112px)]">
              <div className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#bbbbbb]">
                Medikold © 2026
              </div>
              <div className="mt-12 lg:mt-0">
                <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(24px,4vw,60px)] text-white mb-10">
                  Elevate Your<br />
                  Practice.
                </h2>
                <div className="flex gap-6 flex-wrap">
                  {[
                    { label: "Instagram", href: "https://www.instagram.com/medikoldjodhpur/" },
                    { label: "LinkedIn", href: "https://www.linkedin.com/company/medikold/" },
                    { label: "Twitter / X", href: "https://x.com/medikold" },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-white/40 tracking-[0.14em] uppercase no-underline transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col justify-center px-[clamp(28px,6vw,88px)] py-[clamp(48px,8vw,112px)]">
              <p className="text-[clamp(15px,1.6vw,20px)] max-w-[380px] mb-[52px] leading-[1.55] font-light text-[#bbbbbb]">
                Inquire about integrating Medikold technologies into your clinical workflow.
              </p>
              <motion.div whileHover={{ x: 10 }} transition={{ type: "spring", stiffness: 400 }}>
                <Link
                  href="/contact"
                  className="flex items-center gap-5 text-[clamp(18px,2.5vw,36px)] font-light text-white no-underline border-b border-white/25 pb-4 w-fit leading-[1.2] uppercase tracking-[0.01em]"
                >
                  Request a Consultation
                  <ArrowUpRight size={24} strokeWidth={1} />
                </Link>
              </motion.div>
              <div className="mt-16 text-[11px] font-normal tracking-[0.14em] uppercase text-white/25 leading-[2]">
                MEDIKOLD HEADQUARTERS<br />
                Pratap Nagar, Jodhpur, Rajasthan 342003
              </div>
            </div>
          </section>

          <Newsletter />
          <InquiryModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            equipmentName={partners[activePartner].flagship}
          />
        </div>
      </main>
    </PageShell>
  );
}
