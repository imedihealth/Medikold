"use client";

import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  type LDJsonSchema,
} from "@/lib/schema";

const careServices = [
  {
    title: "Post-Surgical Care",
    desc: "Wound dressing, suture monitoring, pain management, and recovery protocols delivered by trained post-op nurses.",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80",
  },
  {
    title: "Elder & Geriatric Care",
    desc: "Daily living assistance, mobility support, medication reminders and companionship for elderly family members.",
    img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80",
  },
  {
    title: "IV & Infusion Therapy",
    desc: "Intravenous fluids, antibiotics, and nutrition — administered safely at home by a qualified nurse.",
    img: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80",
  },
  {
    title: "Chronic Illness Management",
    desc: "Structured support for diabetes, COPD, cardiac conditions and other long-term conditions — from monitoring to daily care.",
    img: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
  },
  {
    title: "Palliative & End-of-Life",
    desc: "Compassionate, dignity-focused care for patients with terminal illness — at home, with family close by.",
    img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&q=80",
  },
  {
    title: "Paediatric Home Nursing",
    desc: "Specialist child nursing for infants and young patients post-discharge — gentle, experienced and reassuring.",
    img: "https://images.unsplash.com/photo-1567037782761-9f2aea4df38b?w=600&q=80",
  },
];

const stats = [
  { value: "24", unit: "/7", label: "By arrangement", sub: "Home nursing care by arrangement" },
  { value: "15", unit: "min", label: "Enquiry response", sub: "Fast coordinator callback in Jodhpur" },
  { value: "RN", unit: "s", label: "Registered nurses", sub: "Qualified & background-checked staff" },
  { value: "6", unit: "", label: "Core care areas", sub: "From post-surgical to elder care" },
];

const faqs = [
  {
    q: "Are the nurses qualified and registered?",
    a: "Yes, all our nursing staff are fully qualified, registered professionals who undergo rigorous background checks and continuous training before being assigned to any patient.",
  },
  {
    q: "Can I get a nurse for just a few hours a day?",
    a: "Absolutely. We offer flexible care plans ranging from 2-hour daily visits to full 24/7 live-in support, depending on your specific requirements and budget.",
  },
  {
    q: "How quickly can care start?",
    a: "We will discuss your needs and confirm the earliest available assessment and start date when you contact us.",
  },
  {
    q: "Do you handle specialised medical equipment at home?",
    a: "Yes. Our nurses are trained to operate ventilators, oxygen concentrators, feeding tubes, infusion pumps and a wide range of diagnostic equipment in the home setting.",
  },
  {
    q: "How is the care plan created?",
    a: "A senior nurse visits you for a comprehensive assessment, then builds a personalised care plan in consultation with you, your family and — where needed — your treating physician.",
  },
  {
    q: "What happens if there's a medical emergency?",
    a: "For a medical emergency, call local emergency services immediately. If nursing staff are on site, they can assist within their training while urgent care is arranged.",
  },
];

export default function HomecarePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pageUrl = `${BUSINESS_URL}/homecare`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Home Nursing Care", url: pageUrl },
  ]);
  const serviceSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Home Nursing Care in Jodhpur",
    serviceType: "Home Nursing Care",
    description:
      "Qualified, registered nurses and trained caregivers available 24/7 by arrangement for post-surgical recovery, elder care, IV therapy, chronic illness management, and palliative care at home in Jodhpur.",
    url: pageUrl,
    provider: {
      "@id": `${BUSINESS_URL}/#medicalbusiness`,
      "@type": "MedicalBusiness",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      telephone: BUSINESS_PHONE[0],
    },
    areaServed: {
      "@type": "City",
      name: "Jodhpur",
    },
  };
  const faqSchema = generateFAQSchema(
    faqs.map((item) => ({ question: item.q, answer: item.a }))
  );

  return (
    <PageShell headerVariant="transparent">
      <main>
        <SchemaScript
          id="homecare-page-schema"
          schema={[breadcrumbSchema, serviceSchema, faqSchema]}
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');

          :root {
            --ink: #0f0f13;
            --ink-2: #3d3d48;
            --ink-3: #7a7a88;
            --ink-4: #b4b4c0;
            --surface: #F7F5F0;
            --white: #ffffff;
            --border: #e4e2dc;
            --blue: #1e28b4;
          }

          .hc-page {
            font-family: 'Outfit', sans-serif;
            background: var(--surface);
            color: var(--ink);
          }

          /* ─── HERO ─── */
          .hc-hero {
            display: grid;
            grid-template-columns: 1fr 1fr;
            min-height: 92vh;
            overflow: hidden;
          }
          @media (max-width: 768px) {
            .hc-hero { grid-template-columns: 1fr; min-height: auto; }
          }

          /* Left dark panel */
          .hc-hero-left {
            background: var(--ink);
            padding: clamp(100px, 12vw, 160px) clamp(32px, 6vw, 80px) clamp(60px, 8vw, 100px);
            display: flex; flex-direction: column; justify-content: flex-end;
            position: relative; overflow: hidden;
          }
          .hc-hero-left::before {
            content: '';
            position: absolute; inset: 0;
            background-image:
              linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
            background-size: 44px 44px; pointer-events: none;
          }

          .hc-hero-tag {
            font-size: 10px; font-weight: 500;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: rgba(255,255,255,0.38);
            display: flex; align-items: center; gap: 10px;
            margin-bottom: 22px; position: relative;
          }
          .hc-hero-tag::before {
            content: ''; width: 24px; height: 1px; background: rgba(255,255,255,0.22);
          }

          .hc-hero-h1 {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(44px, 5.5vw, 80px); font-weight: 300;
            color: #fff; line-height: 0.92;
            letter-spacing: -0.025em; margin: 0 0 28px; position: relative;
          }
          .hc-hero-h1 em { font-style: italic; color: rgba(255,255,255,0.42); }

          .hc-hero-desc {
            font-size: clamp(14px, 1.1vw, 15px); font-weight: 300;
            color: rgba(255,255,255,0.52); line-height: 1.8;
            max-width: 360px; margin: 0 0 40px; position: relative;
          }

          .hc-hero-btns {
            display: flex; align-items: center; gap: 16px;
            flex-wrap: wrap; position: relative;
          }
          .hc-btn-primary {
            display: inline-flex; align-items: center; gap: 10px;
            background: #fff; color: var(--ink); border-radius: 100px;
            font-family: 'Outfit', sans-serif; font-weight: 500;
            font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;
            padding: 14px 28px; text-decoration: none;
            transition: background 0.2s, color 0.2s, transform 0.15s;
          }
          .hc-btn-primary:hover { background: var(--blue); color: #fff; transform: scale(1.02); }
          .hc-btn-primary svg { transition: transform 0.2s; }
          .hc-btn-primary:hover svg { transform: translateX(3px); }
          .hc-btn-ghost {
            font-size: 12px; font-weight: 500; letter-spacing: 0.08em;
            text-transform: uppercase; color: rgba(255,255,255,0.42);
            text-decoration: none; transition: color 0.2s;
          }
          .hc-btn-ghost:hover { color: #fff; }

          /* Right — stacked images */
          .hc-hero-right {
            display: grid;
            grid-template-rows: 1fr 1fr;
            overflow: hidden;
          }
          @media (max-width: 768px) { .hc-hero-right { min-height: 360px; grid-template-rows: 1fr; } }
          .hc-hero-img {
            position: relative; overflow: hidden;
            background: #e0ded8;
          }
          @media (max-width: 768px) { .hc-hero-img:last-child { display: none; } }
          .hc-hero-img img {
            width: 100%; height: 100%; object-fit: cover; display: block;
            filter: saturate(0.75);
            transition: transform 0.7s cubic-bezier(0.25,1,0.5,1), filter 0.4s;
          }
          .hc-hero-img:hover img { transform: scale(1.04); filter: saturate(1); }
          .hc-hero-img-sep {
            position: absolute; bottom: 0; left: 0; right: 0;
            height: 1px; background: rgba(255,255,255,0.25); z-index: 1;
          }

          /* Floating badge */
          .hc-hero-badge {
            position: absolute; bottom: 24px; left: 24px;
            background: rgba(255,255,255,0.94); backdrop-filter: blur(12px);
            border: 1px solid rgba(255,255,255,0.6); border-radius: 14px;
            padding: 14px 20px; display: flex; align-items: center; gap: 12px; z-index: 2;
          }
          .hc-badge-num {
            font-family: 'Cormorant Garamond', serif;
            font-size: 34px; font-weight: 300; color: var(--ink);
            line-height: 1; letter-spacing: -0.02em;
          }
          .hc-badge-num sup { font-size: 13px; color: var(--blue); }
          .hc-badge-txt { display: flex; flex-direction: column; gap: 2px; }
          .hc-badge-label { font-size: 12px; font-weight: 500; color: var(--ink); }
          .hc-badge-sub { font-size: 10.5px; font-weight: 300; color: var(--ink-3); }

          /* ─── STATS STRIP ─── */
          .hc-stats {
            background: var(--white); border-bottom: 1px solid var(--border);
          }
          .hc-stats-inner {
            max-width: 1160px; margin: 0 auto;
            padding: 0 clamp(24px, 6vw, 80px);
            display: grid; grid-template-columns: repeat(4, 1fr);
          }
          @media (max-width: 640px) { .hc-stats-inner { grid-template-columns: repeat(2, 1fr); } }

          .hc-stat {
            padding: clamp(26px, 3.2vw, 42px) clamp(18px, 2vw, 32px);
            border-right: 1px solid var(--border);
          }
          .hc-stat:first-child { padding-left: 0; }
          .hc-stat:last-child { border-right: none; }
          @media (max-width: 640px) {
            .hc-stat:nth-child(2) { border-right: none; }
            .hc-stat:nth-child(3) { border-right: 1px solid var(--border); border-top: 1px solid var(--border); }
            .hc-stat:nth-child(4) { border-top: 1px solid var(--border); border-right: none; }
          }
          .hc-stat-val {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(34px, 3.8vw, 50px); font-weight: 300;
            color: var(--ink); line-height: 1; letter-spacing: -0.02em; margin-bottom: 8px;
          }
          .hc-stat-val sup { font-size: 0.44em; color: var(--blue); vertical-align: super; }
          .hc-stat-label { font-size: 13px; font-weight: 500; color: var(--ink); margin-bottom: 3px; }
          .hc-stat-sub { font-size: 11px; font-weight: 300; color: var(--ink-3); line-height: 1.5; }

          /* ─── MAIN CONTENT ─── */
          .hc-content {
            max-width: 1160px; margin: 0 auto;
            padding: clamp(64px, 8vw, 112px) clamp(24px, 6vw, 80px);
          }

          /* Section label */
          .hc-label {
            font-size: 10px; font-weight: 500; letter-spacing: 0.18em;
            text-transform: uppercase; color: var(--ink-3);
            display: flex; align-items: center; gap: 10px; margin-bottom: 20px;
          }
          .hc-label::before { content: ''; width: 28px; height: 1px; background: var(--ink-4); }

          .hc-h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(34px, 4vw, 54px); font-weight: 300;
            color: var(--ink); line-height: 0.95; letter-spacing: -0.02em; margin: 0;
          }
          .hc-h2 em { font-style: italic; color: var(--blue); }

          /* ─── INTRO ─── */
          .hc-intro {
            display: grid; grid-template-columns: 1fr 1fr;
            gap: clamp(40px, 6vw, 88px); align-items: start;
            margin-bottom: clamp(64px, 8vw, 104px);
            padding-bottom: clamp(64px, 8vw, 104px);
            border-bottom: 1px solid var(--border);
          }
          @media (max-width: 768px) { .hc-intro { grid-template-columns: 1fr; } }
          .hc-intro-right p {
            font-size: 15px; font-weight: 300; color: var(--ink-2);
            line-height: 1.85; margin: 0 0 18px;
          }
          .hc-intro-right p:last-of-type { margin-bottom: 32px; }

          /* ─── SERVICES GRID ─── */
          .hc-services-head {
            display: flex; align-items: flex-end;
            justify-content: space-between; gap: 24px;
            margin-bottom: clamp(36px, 4vw, 56px); flex-wrap: wrap;
          }

          .hc-services-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            margin-bottom: clamp(64px, 8vw, 104px);
            padding-bottom: clamp(64px, 8vw, 104px);
            border-bottom: 1px solid var(--border);
          }
          @media (max-width: 860px) { .hc-services-grid { grid-template-columns: repeat(2, 1fr); } }
          @media (max-width: 520px) { .hc-services-grid { grid-template-columns: 1fr; } }

          .hc-service-card {
            border-radius: 20px; overflow: hidden;
            border: 1px solid var(--border); background: var(--white);
            display: flex; flex-direction: column;
            transition: transform 0.28s cubic-bezier(0.22,1,0.36,1),
                        box-shadow 0.28s, border-color 0.2s;
          }
          .hc-service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 48px rgba(0,0,0,0.09);
            border-color: #c8c6c0;
          }

          .hc-svc-img {
            aspect-ratio: 16/10; overflow: hidden;
            position: relative; background: #e4e2dc;
          }
          .hc-svc-img img {
            width: 100%; height: 100%; object-fit: cover; display: block;
            filter: saturate(0.72);
            transition: transform 0.65s cubic-bezier(0.25,1,0.5,1), filter 0.4s;
          }
          .hc-service-card:hover .hc-svc-img img {
            transform: scale(1.05); filter: saturate(1);
          }
          .hc-svc-img::after {
            content: ''; position: absolute; inset: 0;
            background: linear-gradient(to bottom, transparent 35%, rgba(10,10,18,0.52) 100%);
            pointer-events: none;
          }
          .hc-svc-img-title {
            position: absolute; bottom: 16px; left: 18px;
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(17px, 1.5vw, 20px); font-weight: 300; color: #fff;
            line-height: 1.1; z-index: 1; letter-spacing: -0.01em;
          }

          .hc-svc-body {
            padding: 18px 20px 22px;
            flex: 1; display: flex; flex-direction: column; gap: 12px;
          }
          .hc-svc-desc {
            font-size: 13px; font-weight: 300; color: var(--ink-3);
            line-height: 1.75; margin: 0; flex: 1;
          }
          .hc-svc-link {
            font-size: 10.5px; font-weight: 500; letter-spacing: 0.1em;
            text-transform: uppercase; color: var(--ink-3);
            text-decoration: none;
            display: flex; align-items: center; gap: 8px;
            transition: color 0.2s, gap 0.2s;
          }
          .hc-svc-link:hover { color: var(--ink); gap: 12px; }

          /* ─── FAQ ─── */
          .hc-faq-grid {
            display: grid; grid-template-columns: 5fr 7fr;
            gap: clamp(40px, 6vw, 88px); align-items: start;
          }
          @media (max-width: 860px) { .hc-faq-grid { grid-template-columns: 1fr; } }

          /* Sticky left */
          @media (min-width: 860px) {
            .hc-faq-left { position: sticky; top: 120px; }
          }
          .hc-faq-left p {
            font-size: 14px; font-weight: 300; color: var(--ink-3);
            line-height: 1.8; margin: 20px 0 32px;
          }

          /* FAQ items */
          .hc-faq-item {
            border-bottom: 1px solid var(--border);
          }
          .hc-faq-item:first-child { border-top: 1px solid var(--border); }

          .hc-faq-q {
            width: 100%; background: none; border: none; padding: 0; cursor: pointer;
            display: flex; align-items: center; justify-content: space-between; gap: 16px;
            padding: 20px 0;
            text-align: left;
          }
          .hc-faq-q-text {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(17px, 1.6vw, 20px); font-weight: 400;
            color: var(--ink); line-height: 1.2; letter-spacing: -0.01em;
          }
          .hc-faq-icon {
            width: 28px; height: 28px; border-radius: 50%;
            border: 1px solid var(--border); flex-shrink: 0;
            display: flex; align-items: center; justify-content: center;
            transition: background 0.2s, border-color 0.2s;
          }
          .hc-faq-item.open .hc-faq-icon {
            background: var(--ink); border-color: var(--ink);
          }
          .hc-faq-icon svg { transition: transform 0.25s; }
          .hc-faq-item.open .hc-faq-icon svg { transform: rotate(45deg); }

          .hc-faq-a {
            font-size: 13.5px; font-weight: 300; color: var(--ink-3);
            line-height: 1.8; padding-bottom: 20px; padding-right: 44px;
            overflow: hidden;
          }

          /* ─── CTA BAND ─── */
          .hc-cta {
            background: var(--ink);
            margin-top: clamp(64px, 8vw, 112px);
            padding: clamp(56px, 7vw, 96px) clamp(24px, 6vw, 80px);
            position: relative; overflow: hidden;
          }
          .hc-cta::before {
            content: ''; position: absolute; inset: 0;
            background-image:
              linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
            background-size: 44px 44px; pointer-events: none;
          }
          .hc-cta-inner {
            max-width: 1160px; margin: 0 auto;
            display: flex; align-items: center;
            justify-content: space-between; gap: 40px; flex-wrap: wrap;
            position: relative; z-index: 1;
          }
          .hc-cta-h {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(32px, 4vw, 56px); font-weight: 300;
            color: #fff; line-height: 0.95; letter-spacing: -0.02em; margin: 0;
          }
          .hc-cta-h em { font-style: italic; color: rgba(255,255,255,0.42); }
          .hc-cta-sub {
            font-size: 14px; font-weight: 300; color: rgba(255,255,255,0.48);
            margin: 12px 0 0; line-height: 1.75; max-width: 380px;
          }
          .hc-cta-btn {
            display: inline-flex; align-items: center; gap: 10px;
            background: #fff; color: var(--ink); border-radius: 100px;
            font-family: 'Outfit', sans-serif; font-weight: 500;
            font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;
            padding: 16px 32px; text-decoration: none; white-space: nowrap; flex-shrink: 0;
            transition: background 0.2s, color 0.2s, transform 0.15s;
          }
          .hc-cta-btn:hover { background: var(--blue); color: #fff; transform: scale(1.02); }
          .hc-cta-btn svg { transition: transform 0.2s; }
          .hc-cta-btn:hover svg { transform: translateX(3px); }
        `}</style>

        <div className="hc-page">

          {/* ── HERO ── */}
          <section className="hc-hero">
            {/* Left dark panel */}
            <div className="hc-hero-left">
              <div className="hc-hero-tag">Nursing & Home Care</div>
              <h1 className="hc-hero-h1">
                Expert nursing,<br />
                <em>in the comfort</em><br />
                of home
              </h1>
              <p className="hc-hero-desc">
                Qualified, registered nurses and trained caregivers — available 24/7 for post-surgical recovery, elder care, chronic illness and more.
              </p>
              <div className="hc-hero-btns">
                <Link href="/appointment" className="hc-btn-primary">
                  Request Care
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link href="/#services" className="hc-btn-ghost">All services →</Link>
              </div>
            </div>

            {/* Right — two stacked images */}
            <div className="hc-hero-right">
              <div className="hc-hero-img">
                <img
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&q=85"
                  alt="Nurse with elderly patient"
                />
                <div className="hc-hero-img-sep" />
                {/* Floating badge on top image */}
                <div className="hc-hero-badge">
                  <div className="hc-badge-num">24<sup>/7</sup></div>
                  <div className="hc-badge-txt">
                    <span className="hc-badge-label">Always available</span>
                    <span className="hc-badge-sub">Day, night, weekends</span>
                  </div>
                </div>
              </div>
              <div className="hc-hero-img">
                <img
                  src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=900&q=85"
                  alt="Home care nurse"
                />
              </div>
            </div>
          </section>

          {/* ── STATS ── */}
          <div className="hc-stats">
            <div className="hc-stats-inner">
              {stats.map((s, i) => (
                <div className="hc-stat" key={i}>
                  <div className="hc-stat-val">{s.value}<sup>{s.unit}</sup></div>
                  <div className="hc-stat-label">{s.label}</div>
                  <div className="hc-stat-sub">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CONTENT ── */}
          <div className="hc-content">

            {/* Intro */}
            <div className="hc-intro">
              <div>
                <div className="hc-label">About the service</div>
                <h2 className="hc-h2">
                  Care that comes<br />
                  <em>to you</em>
                </h2>
              </div>
              <div className="hc-intro-right">
                <p>
                  Recovering from surgery, managing a chronic illness, or caring for an elderly family member is always easier in a familiar environment. We provide qualified nurses and trained caregivers who deliver compassionate, clinical-grade care directly in your home.
                </p>
                <p>
                  Our 24/7 home nursing service can provide ongoing assistance by arrangement — reducing stress for both the patient and their loved ones, while maintaining the comfort and dignity of home.
                </p>
                <Link href="/appointment" className="hc-btn-primary" style={{ display: "inline-flex" }}>
                  Request Care
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <div className="hc-services-head">
                <div>
                  <div className="hc-label">What we provide</div>
                  <h2 className="hc-h2">
                    Our care<br /><em>services</em>
                  </h2>
                </div>
                <div className="hc-label" style={{ marginBottom: 0 }}>6 specialisations</div>
              </div>

              <div className="hc-services-grid">
                {careServices.map((svc, i) => (
                  <motion.div
                    key={i}
                    className="hc-service-card"
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="hc-svc-img">
                      <img src={svc.img} alt={svc.title} />
                      <span className="hc-svc-img-title">{svc.title}</span>
                    </div>
                    <div className="hc-svc-body">
                      <p className="hc-svc-desc">{svc.desc}</p>
                      <Link href="/appointment" className="hc-svc-link">
                        Request this service
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="hc-faq-grid">
              {/* Left sticky */}
              <div className="hc-faq-left">
                <div className="hc-label">Common questions</div>
                <h2 className="hc-h2">
                  Questions about<br /><em>home care</em>
                </h2>
                <p>
                  Understanding home care can be overwhelming. Here are the questions families ask us most often — and our honest answers.
                </p>
                <Link href="/contact" className="hc-btn-primary" style={{ display: "inline-flex" }}>
                  Ask us anything
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              {/* Right — FAQ accordion */}
              <div>
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className={`hc-faq-item${openFaq === i ? " open" : ""}`}
                  >
                    <button
                      className="hc-faq-q"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <span className="hc-faq-q-text">{faq.q}</span>
                      <span className="hc-faq-icon">
                        <svg
                          width="12" height="12" viewBox="0 0 12 12" fill="none"
                          stroke={openFaq === i ? "#fff" : "var(--ink-3)"}
                          strokeWidth="1.5" strokeLinecap="round"
                        >
                          <line x1="6" y1="1" x2="6" y2="11" />
                          <line x1="1" y1="6" x2="11" y2="6" />
                        </svg>
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === i && (
                        <motion.div
                          className="hc-faq-a"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ── CTA BAND ── */}
          <div className="hc-cta">
            <div className="hc-cta-inner">
              <div>
                <h2 className="hc-cta-h">
                  Ready to arrange<br />
                  <em>care at home?</em>
                </h2>
                <p className="hc-cta-sub">
                  We&apos;ll assess your needs and help schedule suitable nursing care at home.
                </p>
              </div>
              <Link href="/appointment" className="hc-cta-btn">
                Request Care Now
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          <Newsletter />
        </div>
      </main>
    </PageShell>
  );
}
