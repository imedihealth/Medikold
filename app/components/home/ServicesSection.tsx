"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop",
    title: "Pharmacy",
    subtitle: "Online Medicine Orders",
    desc: "Jodhpur's reliable pharmacy with affordable medicines, digital ordering, and prompt doorstep delivery support.",
    tag: "25000+ Products",
    accent: "#1a1a2e",
    pill: "#e8e8f4",
    pillText: "#1a1a2e",
    num: "01",
    href: "/jodhpur/online-pharmacy",
    cta: "Explore online pharmacy in Jodhpur",
  },
  {
    img: "/homenursing.jpeg",
    title: "Home Nursing",
    subtitle: "Nurse at Home Jodhpur",
    desc: "From nursing attendants and injections to post-operative dressing, we bring clinical care directly to your home in Jodhpur.",
    tag: "24/7 Support",
    accent: "#b5440f",
    pill: "#fceee8",
    pillText: "#b5440f",
    num: "02",
    href: "/jodhpur/home-nursing-services",
    cta: "Explore home nursing in Jodhpur",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZZTR2IejXlsWsDbX9FUgj-A9L4pGHw6SzKg&s",
    title: "Lab Tests",
    subtitle: "Book Tests & Checkups",
    desc: "Book home diagnostics and preventive packages with timely sample collection and trusted reporting in Jodhpur.",
    tag: "Home Collection",
    accent: "#0f5e3a",
    pill: "#e6f5ed",
    pillText: "#0f5e3a",
    num: "03",
    href: "/jodhpur/lab-tests-jodhpur",
    cta: "Explore lab tests at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1666214280391-c9ef08d09da8?q=80&w=1200&auto=format&fit=crop",
    title: "X-ray at Home",
    subtitle: "Portable Imaging Support",
    desc: "Book portable X-ray coordination at home in Jodhpur for elderly, bedridden, post-injury, and mobility-limited patients.",
    tag: "Home Imaging",
    accent: "#4338ca",
    pill: "#eef2ff",
    pillText: "#4338ca",
    num: "04",
    href: "/jodhpur/x-ray-at-home-jodhpur",
    cta: "Explore X-ray at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
    title: "Doctor at Home",
    subtitle: "Home Visit Consultation",
    desc: "Book doctor home visits in Jodhpur for fever care, follow-ups, elderly patients, and medical care planning.",
    tag: "Home Visit",
    accent: "#0f766e",
    pill: "#ccfbf1",
    pillText: "#0f766e",
    num: "05",
    href: "/jodhpur/doctor-at-home",
    cta: "Explore doctor at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1725859189283-eaeb03a0a1c9?q=80&w=1200&auto=format&fit=crop",
    title: "ECG at Home",
    subtitle: "Cardiac Screening",
    desc: "Portable ECG support at home with trained visit coordination for cardiac screening and report follow-up.",
    tag: "Heart Care",
    accent: "#be123c",
    pill: "#ffe4e6",
    pillText: "#be123c",
    num: "06",
    href: "/jodhpur/ecg-at-home",
    cta: "Explore ECG at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1622878179314-0b25f2ad50e4?q=80&w=1200&auto=format&fit=crop",
    title: "Physiotherapy",
    subtitle: "Rehab at Home",
    desc: "Home physiotherapy for pain relief, mobility recovery, post-surgery rehab, and senior rehabilitation needs.",
    tag: "Recovery",
    accent: "#7c2d12",
    pill: "#ffedd5",
    pillText: "#7c2d12",
    num: "07",
    href: "/jodhpur/physiotherapy-jodhpur",
    cta: "Explore physiotherapy at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1579154341184-22069e4614d2?q=80&w=1200&auto=format&fit=crop",
    title: "Blood Test",
    subtitle: "Home Collection",
    desc: "Book blood tests at home in Jodhpur with sample collection support for routine and preventive diagnostics.",
    tag: "Diagnostics",
    accent: "#991b1b",
    pill: "#fee2e2",
    pillText: "#991b1b",
    num: "08",
    href: "/jodhpur/blood-test-jodhpur",
    cta: "Explore blood test at home in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1627881960266-52ffbc47aaa9?q=80&w=1200&auto=format&fit=crop",
    title: "Oxygen Cylinder",
    subtitle: "Rental Support",
    desc: "Coordinate oxygen cylinder rental in Jodhpur for home recovery, respiratory support, and short-term care needs.",
    tag: "Rental",
    accent: "#0369a1",
    pill: "#e0f2fe",
    pillText: "#0369a1",
    num: "09",
    href: "/jodhpur/oxygen-cylinder-rental",
    cta: "Explore oxygen cylinder rental in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1648224394463-4589e018f2c3?q=80&w=1200&auto=format&fit=crop",
    title: "Hospital Bed",
    subtitle: "Medical Bed Rental",
    desc: "Rent hospital beds for patient recovery at home with support for elderly, post-operative, and bedridden patients.",
    tag: "Equipment",
    accent: "#365314",
    pill: "#ecfccb",
    pillText: "#365314",
    num: "10",
    href: "/jodhpur/hospital-bed-rental",
    cta: "Explore hospital bed rental in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1619618691037-751d1e6c9ad1?q=80&w=1200&auto=format&fit=crop",
    title: "Senior Care",
    subtitle: "Elderly Support",
    desc: "Home healthcare coordination for senior citizens including nursing, doctor visits, diagnostics, and daily care support.",
    tag: "Elder Care",
    accent: "#854d0e",
    pill: "#fef3c7",
    pillText: "#854d0e",
    num: "11",
    href: "/jodhpur/senior-care-jodhpur",
    cta: "Explore senior care in Jodhpur",
  },
  {
    img: "https://images.unsplash.com/photo-1611689102192-1f6e0e52df0a?q=80&w=1200&auto=format&fit=crop",
    title: "Injection at Home",
    subtitle: "Nursing Visit",
    desc: "Book injection support at home in Jodhpur based on prescription guidance and patient care requirements.",
    tag: "Clinical Care",
    accent: "#6d28d9",
    pill: "#ede9fe",
    pillText: "#6d28d9",
    num: "12",
    href: "/jodhpur/injections-at-home",
    cta: "Explore injection at home in Jodhpur",
  },
];

export default function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxSlideIndex, setMaxSlideIndex] = useState(services.length - 1);

  const getMaxSlideIndex = () => {
    const container = scrollRef.current;
    const firstCard = container?.children[0] as HTMLElement | undefined;
    if (!container || !firstCard) return services.length - 1;

    const cardStep = firstCard.offsetWidth + 18;
    const scrollableWidth = Math.max(0, container.scrollWidth - container.clientWidth);
    const maxIndex = Math.floor((scrollableWidth + 2) / cardStep);
    return Math.max(0, Math.min(services.length - 1, maxIndex));
  };

  useEffect(() => {
    const updateSlides = () => {
      const nextMaxIndex = getMaxSlideIndex();
      setMaxSlideIndex(nextMaxIndex);
      setActiveIndex((current) => Math.min(current, nextMaxIndex));
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const targetIndex = Math.min(index, maxSlideIndex);
    const card = container.children[targetIndex] as HTMLElement;
    if (card) {
      container.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
      setActiveIndex(targetIndex);
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = (container.children[0] as HTMLElement)?.offsetWidth + 18;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, maxSlideIndex));
  };

  const moveCarousel = (direction: "prev" | "next") => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.children[0] as HTMLElement | undefined;
    const cardWidth = card ? card.offsetWidth + 18 : 320;

    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <>
      <style>{`
        :root {
          --ink: #111115;
          --ink-muted: #6b6b78;
          --ink-faint: #a8a8b4;
          --surface: #F7F5F0;
          --card: #ffffff;
          --border: #e8e6e1;
          --blue: #2d35c9;
        }

        .sv-root {
            background: var(--surface);
            font-family: 'Outfit', sans-serif;
            position: relative;
            /* Reduced: Mobile 40px -> Desktop 100px */
            padding: clamp(24px, 4vw, 48px) clamp(24px, 4vw, 48px);
            overflow: hidden;
  }

        /* Subtle grain overlay */
        .sv-root::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.022;
          pointer-events: none;
          z-index: 0;
        }

        /* Thin horizontal rule top */
        .sv-rule {
          width: 100%; height: 1px;
          background: var(--border);
          margin-bottom: clamp(48px, 6vw, 80px);
          position: relative; z-index: 1;
        }

        .sv-inner {
          max-width: 1160px;
          margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* ── HEADER ── */
        .sv-header {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: end;
          gap: 24px;
          margin-bottom: clamp(36px, 5vw, 64px);
        }
        @media (max-width: 600px) {
          .sv-header {
            grid-template-columns: 1fr;
          }
        }
        .sv-label {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--ink-muted);
          margin-bottom: 20px;
        }
        .sv-label-line {
          width: 32px; height: 1px;
          background: var(--ink-faint);
        }
        .sv-heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(42px, 5.5vw, 78px);
          font-weight: 300;
          color: var(--ink);
          line-height: 0.93;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .sv-heading em {
          font-style: italic;
          font-weight: 400;
          color: var(--blue);
        }
        .sv-sub {
          font-size: 14px;
          color: var(--ink-muted);
          line-height: 1.75;
          max-width: 250px;
          text-align: right;
          font-weight: 300;
        }
        .sv-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 18px;
        }
        .sv-header-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }
        .sv-view-all {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          min-height: 42px;
          padding: 0 18px;
          border-radius: 999px;
          background: var(--ink);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
          white-space: nowrap;
        }
        .sv-view-all:hover {
          background: var(--blue);
          transform: translateY(-1px);
          color: #fff;
        }
        .sv-nav-btn {
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: #fff;
          color: var(--ink);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .sv-nav-btn:hover {
          border-color: var(--blue);
          color: var(--blue);
          transform: translateY(-1px);
        }
        @media (max-width: 600px) {
          .sv-sub {
            max-width: 100%;
            text-align: left;
          }
          .sv-header-right {
            align-items: flex-start;
          }
          .sv-header-actions {
            width: 100%;
            justify-content: space-between;
          }
          .sv-nav-btn {
            display: none;
          }
        }

        /* ── SERVICES CAROUSEL ── */
        .sv-carousel {
          display: flex;
          gap: 18px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding: 2px 2px 8px;
          margin: 0;
        }
        .sv-carousel::-webkit-scrollbar { display: none; }
        .sv-carousel .sv-card {
          flex: 0 0 78vw;
          max-width: 300px;
          scroll-snap-align: start;
          border-radius: 16px;
          border: 1px solid var(--border);
        }
        @media (min-width: 640px) {
          .sv-carousel .sv-card {
            flex-basis: calc((100% - 18px) / 2);
            max-width: none;
          }
        }
        @media (min-width: 1024px) {
          .sv-carousel .sv-card {
            flex-basis: calc((100% - 36px) / 3);
          }
        }

        /* Dot indicators */
        .sv-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
        }
        .sv-dot {
          height: 2px;
          border-radius: 2px;
          background: var(--ink-faint);
          border: none; padding: 0; cursor: pointer;
          transition: background 0.25s, width 0.3s cubic-bezier(0.34,1.56,0.64,1);
          width: 18px;
        }
        .sv-dot.active {
          background: var(--ink);
          width: 40px;
        }

        /* ── CARD ── */
        .sv-card {
          background: var(--card);
          display: flex;
          flex-direction: column;
          transition: background 0.3s;
          position: relative;
          overflow: hidden;
        }
        .sv-card:hover {
          background: #fafafa;
        }

        /* Image */
        .sv-img {
          position: relative;
          aspect-ratio: 3 / 2;
          overflow: hidden;
          background: #e4e2dd;
        }
        .sv-img img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1), filter 0.4s;
          filter: saturate(0.85);
        }
        .sv-card:hover .sv-img img {
          transform: scale(1.04);
          filter: saturate(1);
        }

        /* Placeholder — no emoji, just a geometric shape */
        .sv-img-ph {
          width: 100%; height: 100%;
          display: none;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e8e6e1 0%, #d8d5ce 100%);
        }
        .sv-img-ph-cross {
          width: 40px; height: 40px;
          position: relative;
          opacity: 0.3;
        }
        .sv-img-ph-cross::before,
        .sv-img-ph-cross::after {
          content: '';
          position: absolute;
          background: var(--ink);
          border-radius: 2px;
        }
        .sv-img-ph-cross::before {
          width: 2px; height: 100%;
          left: 50%; top: 0;
          transform: translateX(-50%);
        }
        .sv-img-ph-cross::after {
          height: 2px; width: 100%;
          top: 50%; left: 0;
          transform: translateY(-50%);
        }

        /* Number badge */
        .sv-num {
          position: absolute;
          top: 16px; right: 16px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.9);
          background: rgba(0,0,0,0.28);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.15);
          padding: 4px 9px;
          border-radius: 100px;
        }

        /* Tag pill */
        .sv-pill {
          position: absolute;
          bottom: 14px; left: 14px;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 11px;
          border-radius: 100px;
        }

        /* Body */
        .sv-body {
          padding: 28px 28px 24px;
          display: flex;
          flex-direction: column;
          gap: 0;
          flex: 1;
        }
        .sv-subtitle {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-faint);
          margin: 0 0 10px;
        }
        .sv-card-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(22px, 2vw, 26px);
          font-weight: 400;
          color: var(--ink);
          line-height: 1.05;
          letter-spacing: -0.01em;
          margin: 0 0 14px;
          text-decoration: none;
          display: block;
          transition: color 0.2s;
        }
        .sv-card-title:hover { color: var(--blue); }
        .sv-desc {
          font-size: 13px;
          color: var(--ink-muted);
          line-height: 1.75;
          font-weight: 300;
          margin: 0 0 22px;
          flex: 1;
        }

        /* Bottom row */
        .sv-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 18px;
          border-top: 1px solid var(--border);
        }
        .sv-link {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          color: var(--ink);
          display: flex;
          align-items: center;
          gap: 8px;
          transition: gap 0.22s, color 0.2s;
        }
        .sv-link:hover {
          gap: 14px;
          color: var(--blue);
        }
        .sv-link svg {
          transition: transform 0.2s;
        }
        .sv-link:hover svg {
          transform: translateX(2px);
        }

        /* Footer */
        .sv-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: clamp(40px, 5vw, 64px);
          padding-top: clamp(24px, 3vw, 36px);
          border-top: 1px solid var(--border);
        }
        .sv-footer-note {
          font-size: 12px;
          color: var(--ink-faint);
          letter-spacing: 0.04em;
          font-weight: 300;
        }
        .sv-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--ink);
          color: #fff;
          border-radius: 100px;
          font-family: 'Outfit', sans-serif;
          font-weight: 500;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 14px 30px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .sv-btn:hover {
          background: var(--blue);
          transform: scale(1.02);
        }
        .sv-btn svg {
          transition: transform 0.2s;
        }
        .sv-btn:hover svg {
          transform: translateX(3px);
        }
      `}</style>

      <section className="sv-root">
        <div className="sv-inner">
          <div className="sv-rule" />

          {/* Header */}
          <motion.div
            className="sv-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div className="sv-label">
                <span className="sv-label-line" />
                Our Services
              </div>
              <h2 className="sv-heading">
                Medical care,<br />
                <em>at your door</em>
              </h2>
            </div>
            <div className="sv-header-right">
              <p className="sv-sub">
                Everything you need, delivered with care — right in Jodhpur.
              </p>
              <div className="sv-header-actions">
                <Link href="/jodhpur" className="sv-view-all">
                  View all services
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <button
                  type="button"
                  className="sv-nav-btn"
                  onClick={() => moveCarousel("prev")}
                  aria-label="Previous services"
                >
                  <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="sv-nav-btn"
                  onClick={() => moveCarousel("next")}
                  aria-label="Next services"
                >
                  <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Services carousel */}
          <div className="sv-carousel-outer">
            <div
              className="sv-carousel"
              ref={scrollRef}
              onScroll={handleScroll}
            >
              {services.map((s, i) => (
                <motion.div
                  key={s.href}
                  className="sv-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CardInner s={s} />
                </motion.div>
              ))}
            </div>
            <div className="sv-dots">
              {Array.from({ length: maxSlideIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  className={`sv-dot${activeIndex === i ? " active" : ""}`}
                  onClick={() => scrollToCard(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          <motion.div
            className="sv-footer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="sv-footer-note">Serving Jodhpur & surrounding areas</span>
            
          </motion.div>

        </div>
      </section>
    </>
  );
}

function CardInner({ s }: { s: typeof services[0] }) {
  return (
    <>
      <div className="sv-img">
        <img
          src={s.img}
          alt={`${s.title} service in Jodhpur`}
          onError={e => {
            e.currentTarget.style.display = "none";
            const ph = e.currentTarget.parentElement?.querySelector(".sv-img-ph") as HTMLElement | null;
            if (ph) ph.style.display = "flex";
          }}
        />
        <div className="sv-img-ph">
          <div className="sv-img-ph-cross" />
        </div>
        <span className="sv-num">{s.num}</span>
        <span className="sv-pill" style={{ background: s.pill, color: s.pillText }}>
          {s.tag}
        </span>
      </div>

      <div className="sv-body">
        <p className="sv-subtitle">{s.subtitle}</p>
        <Link href={s.href} className="sv-card-title">{s.title}</Link>
        <p className="sv-desc">{s.desc}</p>
        <div className="sv-card-foot">
          <Link href={s.href} className="sv-link">
            {s.cta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
