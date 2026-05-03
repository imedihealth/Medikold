"use client";

import React, { useState, useEffect, useRef } from "react";
import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, Activity, Shield, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InquiryModal from "../components/equipment/InquiryModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── DATA ───────────────────────────────────────────────────────────────────

const partners = [
  {
    id: "01",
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
    id: "02",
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
    id: "03",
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
    id: "04",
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

const clinics = [
  "Harrods Wellness",
  "The Clinics Riyadh",
  "London Aesthetic",
  "Mayo Clinic Partner",
  "Cleveland Medical",
  "Singapore Wellness",
  "Dubai Health Hub",
  "Berlin Aesthetics",
];

const metrics = [
  { label: "Clinical Accuracy", val: "99.8%" },
  { label: "Practice Growth", val: "3.5×" },
  { label: "Patient Retention", val: "92%" },
  { label: "System Uptime", val: "99.9%" },
];

const support = [
  {
    icon: <Cpu size={16} strokeWidth={1.5} />,
    title: "IoT Remote Monitoring",
    desc: "Systems self-diagnose and alert our engineers before a component fails — before it affects a single patient session.",
  },
  {
    icon: <Activity size={16} strokeWidth={1.5} />,
    title: "24h Priority Support",
    desc: "Dedicated local engineering teams ensuring clinical continuity, day and night, at every facility we serve.",
  },
  {
    icon: <Shield size={16} strokeWidth={1.5} />,
    title: "AMC / CMC Programs",
    desc: "Comprehensive maintenance contracts, purpose-built for high-volume clinical environments and demanding throughput.",
  },
];

const certifications = ["ISO 13485", "CE Mark", "FDA Cleared", "IEC 60601"];

const trainingItems = [
  "Direct Clinical Mentorship",
  "Peer-to-Peer Training Hubs",
  "Continuous Technical Refreshers",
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
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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

  return (
    <PageShell headerVariant="transparent">
      {/* ── STYLES ───────────────────────────────────────── */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
        
        .font-inter { font-family: 'Inter', Helvetica, Arial, sans-serif; }
        
        /* ── MARQUEE ── */
        @keyframes bmw-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .bmw-marquee-track {
          display: flex;
          width: max-content;
          animation: bmw-marquee 60s linear infinite;
        }
        .bmw-marquee-track:hover { animation-play-state: paused; }
      `}} />

      <div className="bg-white text-[#262626] overflow-x-hidden font-inter text-base antialiased">

        {/* ══ HERO — DARK CINEMATIC ═══════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative min-h-screen bg-[#141414] overflow-hidden flex flex-col justify-end"
        >
          {/* Full-bleed background image with parallax */}
          <motion.div className="absolute inset-0" style={{ y: imgY }}>
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&q=90"
              alt="Medical Equipment Hero"
              className="w-full h-[110%] object-cover block brightness-[0.35] contrast-110"
            />
          </motion.div>

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/30 to-transparent pointer-events-none" />

          {/* Hero content */}
          <div className="relative z-10 px-[clamp(24px,5vw,80px)] py-[clamp(64px,8vw,100px)] pt-[clamp(80px,10vw,140px)]">
            {/* Eyebrow */}
            <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#bbbbbb] leading-[1.3] mb-8">
              MEDITEK — MEDICAL EQUIPMENT DIVISION
            </div>

            {/* Main headline */}
            <h1 className="font-light leading-[1.15] uppercase tracking-[-0.01em] text-[clamp(40px,6.5vw,96px)] text-white max-w-[900px] mb-10">
              Clinical Precision.<br />
              <span className="text-[#1c69d4]">Engineered</span> for Excellence.
            </h1>

            <p className="text-[clamp(15px,1.5vw,18px)] font-light leading-[1.55] text-[#bbbbbb] max-w-[520px] mb-14">
              The world's most advanced medical equipment platforms.
              Precision-selected for clinical environments where outcomes define reputation.
            </p>

            <div className="flex gap-5 flex-wrap items-center">
              <a
                href="#partners"
                className="inline-flex items-center gap-[10px] px-8 py-[15px] bg-transparent text-white text-base font-bold leading-[1.2] no-underline border-b border-white transition-colors duration-200 cursor-pointer rounded-none hover:bg-white hover:text-[#262626]"
              >
                Explore Equipment
                <ChevronRight size={16} strokeWidth={2} />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-[6px] text-xs font-bold tracking-[0.13em] uppercase text-[#bbbbbb] no-underline border-b border-white/30 pb-[2px] transition-colors duration-200 rounded-none hover:text-[#0653b6] hover:border-[#0653b6]"
              >
                Request Consultation
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>

          {/* Bottom border line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.12]" />
        </section>

        {/* ══ MARQUEE — TRUSTED CLINICS ════════════════════════════════════ */}
        <div className="bg-white border-b border-[#262626]/[0.12] overflow-hidden py-5">
          <div className="bmw-marquee-track">
            {[...clinics, ...clinics, ...clinics].map((c, i) => (
              <div key={i} className="flex items-center gap-8 px-10 shrink-0">
                <span className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#757575] leading-[1.3] whitespace-nowrap">
                  {c}
                </span>
                <span className="w-1 h-1 bg-[#1c69d4] shrink-0 rounded-none" />
              </div>
            ))}
          </div>
        </div>

        {/* ══ METRICS — WHITE SECTION ════════════════════════════════════ */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#262626]/[0.12]">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="bmw-fade px-[clamp(28px,4vw,60px)] py-[72px] border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12] last:border-r-0"
            >
              <div className="text-[clamp(40px,4.5vw,72px)] font-light leading-none text-[#262626] mb-4 tracking-[-0.02em]">
                {m.val}
              </div>
              <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#757575] leading-[1.3]">
                {m.label}
              </div>
            </div>
          ))}
        </section>

        {/* ══ PARTNER SHOWCASE — WHITE SECTION ══════════════════════════ */}
        <section id="partners" className="grid grid-cols-1 lg:grid-cols-[280px_1fr] border-b border-[#262626]/[0.12]">
          {/* Sidebar */}
          <div className="lg:sticky lg:top-0 lg:self-start lg:min-h-[70vh] flex flex-row lg:flex-col flex-wrap gap-2 lg:gap-0 px-[clamp(20px,4vw,24px)] lg:px-12 py-[clamp(32px,5vw,40px)] pt-0 lg:py-20 border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12]">
            <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#757575] leading-[1.3] mb-8 w-full">
              Partner Index
            </div>
            {partners.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActivePartner(i)}
                className={`bg-none border-none border-b border-[#262626]/[0.12] cursor-pointer py-[18px] text-left text-sm font-inter leading-[1.3] w-full transition-colors transition-font duration-200 flex items-center gap-[10px] rounded-none group ${activePartner === i ? "text-[#262626] font-bold" : "text-[#757575] font-normal hover:text-[#262626]"}`}
              >
                <span className={`text-[10px] font-bold tracking-[0.1em] min-w-[24px] transition-colors duration-200 ${activePartner === i ? "text-[#1c69d4]" : "text-[#bbbbbb]"}`}>
                  {p.id}
                </span>
                <div className="flex-1">
                  {p.name}
                  <span className={`block h-[2px] bg-[#1c69d4] origin-left transition-transform duration-300 ease-[cubic-bezier(.76,0,.24,1)] mt-1 ${activePartner === i ? "scale-x-100" : "scale-x-0"}`} />
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePartner}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Text */}
              <div className="flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12] px-[clamp(32px,6vw,64px)] py-[clamp(48px,8vw,80px)]">
                <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#1c69d4] leading-[1.3] mb-6">
                  {partners[activePartner].category}
                </div>
                <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(28px,3.5vw,52px)] text-[#262626] mb-7 max-w-[380px]">
                  {partners[activePartner].flagship}
                </h2>
                <p className="text-[15px] leading-[1.75] text-[#757575] font-light max-w-[360px] mb-12">
                  {partners[activePartner].description}
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-[6px] text-[11px] font-bold tracking-[0.13em] uppercase text-[#1c69d4] no-underline border-b border-[#1c69d4] pb-[2px] transition-colors transition-border duration-200 rounded-none hover:text-[#0653b6] hover:border-[#0653b6] w-fit"
                >
                  Enquire Now
                  <ArrowUpRight size={12} />
                </button>
              </div>

              {/* Image */}
              <div className="overflow-hidden relative min-h-[520px]">
                <motion.img
                  key={partners[activePartner].image}
                  src={partners[activePartner].image}
                  alt={partners[activePartner].flagship}
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover block grayscale-[15%] contrast-[1.06]"
                />
                {/* Logo badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-5 py-2.5 border-l-[3px] border-[#1c69d4]">
                  <img
                    src={partners[activePartner].logo}
                    alt={partners[activePartner].name}
                    className="h-[18px] object-contain grayscale"
                  />
                </div>
                {/* Partner number overlay */}
                <div className="absolute bottom-6 right-6 text-[72px] font-black text-white/[0.08] leading-none tracking-[-0.04em] pointer-events-none select-none">
                  {partners[activePartner].id}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ══ TRAINING — DARK SECTION ════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#141414] border-b border-white/[0.08]">
          {/* Image pair */}
          <div className="grid grid-cols-2 overflow-hidden min-h-[340px] lg:min-h-[560px]">
            <div className="overflow-hidden border-r border-white/[0.08]">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                className="w-full h-full object-cover block filter brightness-60 grayscale-[20%]"
                alt="Clinical training"
              />
            </div>
            <div className="overflow-hidden self-end">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80"
                className="w-full h-[80%] object-cover block filter brightness-60 grayscale-[20%]"
                alt="Scientific training"
              />
            </div>
          </div>

          {/* Text */}
          <div className="bmw-fade flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/[0.08] px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
            <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#bbbbbb] leading-[1.3] mb-7">
              HANDS-ON MASTERY
            </div>
            <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(32px,4vw,60px)] text-white mb-7 max-w-[440px]">
              Clinical<br />
              Certification<br />
              &amp; Workshops.
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#bbbbbb] font-light max-w-[380px] mb-12">
              Elite technology demands elite training. Meditek delivers comprehensive
              on-site certification and regional workshops led by international clinical professors.
            </p>

            <div className="border-t border-white/10 mb-12">
              {trainingItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-[18px] border-b border-white/[0.08] text-sm font-normal text-white leading-[1.3]">
                  <span className="w-1.5 h-1.5 bg-[#1c69d4] shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <a href="/contact" className="inline-flex items-center gap-[10px] px-8 py-[15px] bg-transparent text-white text-base font-bold leading-[1.2] no-underline border-b border-white transition-colors duration-200 cursor-pointer rounded-none hover:bg-white hover:text-[#262626] self-start">
              Join Next Workshop
              <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        {/* ══ SUPPORT — WHITE SECTION ════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-[320px_1fr] border-b border-[#262626]/[0.12]">
          {/* Label column */}
          <div className="flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12] px-[clamp(28px,4vw,56px)] py-[clamp(48px,6vw,80px)]">
            <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#757575] leading-[1.3] mb-5">
              SYSTEM RESILIENCE
            </div>
            <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(28px,3.2vw,48px)] text-[#262626]">
              Zero<br />Downtime.<br />
              <span className="text-[#1c69d4]">Maximum</span><br />
              Throughput.
            </h2>
          </div>

          {/* Support items */}
          <div className="px-[clamp(28px,5vw,72px)] py-[clamp(48px,6vw,80px)]">
            {support.map((s, i) => (
              <div
                key={i}
                className="border-t border-[#262626]/[0.12] py-8 lg:py-11 transition-all duration-200 hover:bg-[#1c69d4]/[0.04] hover:pl-0 lg:hover:pl-3 group"
              >
                <div className="flex items-start flex-wrap sm:flex-nowrap gap-4 sm:gap-7">
                  {/* Icon box */}
                  <div className="w-10 h-10 border border-[#262626]/[0.12] flex items-center justify-center shrink-0 text-[#1c69d4]">
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-base font-bold mb-2.5 leading-[1.3] text-[#262626]">
                      {s.title}
                    </div>
                    <p className="text-[13px] sm:text-sm leading-[1.75] text-[#757575] font-light max-w-[520px]">
                      {s.desc}
                    </p>
                  </div>
                  <div className="text-[10px] font-black tracking-[0.12em] text-[#1c69d4] shrink-0 basis-full sm:basis-auto text-right sm:text-left mt-[-30px] sm:mt-0">
                    0{i + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ COMPLIANCE — DARK SECTION ══════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#1a1a1a] border-b border-white/[0.08]">
          {/* Text */}
          <div className="flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/[0.08] px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
            <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#bbbbbb] leading-[1.3] mb-6">
              GLOBAL VALIDATION
            </div>
            <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(28px,3.5vw,52px)] text-white mb-7">
              Certified to the<br />
              <span className="text-[#1c69d4]">Highest</span><br />
              Standards.
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#bbbbbb] font-light max-w-[400px]">
              Meditek products adhere to the most stringent international standards —
              FDA Clearance, CE Certification, and ISO 13485 Clinical Quality Management.
              Every device we deploy has been validated across the world's most demanding
              regulatory environments.
            </p>
          </div>

          {/* Certifications */}
          <div className="flex flex-col justify-center gap-12 px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent border border-white/15 text-[11px] font-bold tracking-[0.14em] uppercase text-white transition-colors duration-200 cursor-default rounded-none hover:border-[#1c69d4] hover:text-[#1c69d4]"
                >
                  {cert}
                </div>
              ))}
            </div>

            {/* Supporting detail */}
            <div className="border-t border-white/[0.08] pt-10">
              {[
                { label: "Countries Certified", value: "47+" },
                { label: "Regulatory Bodies", value: "12" },
                { label: "Audit Cycles Passed", value: "100%" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center py-4 border-b border-white/[0.06]"
                >
                  <span className="text-[13px] text-[#757575] font-normal leading-[1.3]">
                    {item.label}
                  </span>
                  <span className="text-xl font-light text-white leading-[1.15]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ CTA — FULL DARK ════════════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh] bg-[#141414] text-white overflow-hidden">
          {/* Left */}
          <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08] px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
            <div className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#bbbbbb] leading-[1.3]">
              MEDITEK © 2026
            </div>

            <div className="mt-12 lg:mt-0">
              <h2 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(28px,4vw,60px)] text-white mb-10">
                Elevate Your<br />
                Practice.
              </h2>
              <div className="flex gap-8 flex-wrap">
                {["Instagram", "LinkedIn", "Vimeo"].map((link) => (
                  <a
                    key={link}
                    href={`#${link}`}
                    className="text-[10px] text-white/40 tracking-[0.14em] uppercase font-normal no-underline transition-colors duration-200 hover:text-white"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>

<<<<<<< HEAD
          <section className="bento-section">
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '56px', letterSpacing: '-0.02em' }}>Essential Care</h2>
              <p style={{ color: '#64748B', fontSize: '18px', marginTop: '10px' }}>Select a category to view available units for rent or purchase.</p>
            </div>
            
            <div className="bento-grid">
              {equipmentCategories.map((cat, i) => (
                <div key={i} className="bento-card">
                  <img src={cat.img} className="card-img" alt={cat.title} />
                  <div className="card-content">
                    <h3 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px' }}>{cat.title}</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                      {cat.items.map((item, j) => (
                        <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', color: '#475569', fontWeight: 500 }}>
                          <CheckCircle2 size={18} color="#2563EB" /> {item}
                        </li>
                      ))}
                    </ul>
                    <Link href="/about" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#2563EB', fontWeight: 700, textDecoration: 'none', fontSize: '16px' }}>
                      Request Setup <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
=======
          {/* Right — call to action */}
          <div className="flex flex-col justify-center px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
            <p className="text-[clamp(15px,1.6vw,20px)] max-w-[380px] mb-[52px] leading-[1.55] font-light text-[#bbbbbb]">
              Inquire about integrating Meditek technologies into your clinical workflow.
            </p>
>>>>>>> 712f8f5 (feat: rebuild equipment showcase UI, add detailed specifications page, and add navbar link)

            <motion.div whileHover={{ x: 10 }} transition={{ type: "spring", stiffness: 400 }}>
              <Link
                href="/contact"
                className="flex items-center gap-5 text-[clamp(22px,2.5vw,36px)] font-light text-inherit no-underline border-b border-white/25 pb-4 w-fit leading-[1.2] uppercase tracking-[0.01em]"
              >
                Request a Consultation
                <ArrowUpRight size={24} strokeWidth={1} />
              </Link>
            </motion.div>

            <div className="mt-20 text-[11px] font-normal tracking-[0.14em] uppercase text-white/25 leading-[2]">
              GLOBAL HEADQUARTERS<br />
              6426 ZURICH, SWITZERLAND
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
    </PageShell>
  );
}