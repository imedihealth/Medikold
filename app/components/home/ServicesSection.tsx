"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

const services = [
  {
    img: "https://cdn.who.int/media/images/default-source/topics/medicines-medical-devices-and-medical-care/medicines/medicines-in-kasur.jpg?sfvrsn=5d6340d6_17",
    title: "Pharmacy",
    subtitle: "Medicine Delivery",
    desc: "Prescriptions and over-the-counter medicines delivered within the hour — verified, sealed and handled by licensed pharmacists.",
    tag: "Fast Delivery",
    accent: "#1a1a2e",
    pill: "#e8e8f4",
    pillText: "#1a1a2e",
    num: "01",
    href: "/pharmacy",
  },
  {
    img: "https://5.imimg.com/data5/SELLER/Default/2023/12/371236194/HQ/RB/UX/196087558/hospital-equipment-rental-services.jpg",
    title: "Healthcare Equipment",
    subtitle: "Rent & Purchase",
    desc: "Clinic-grade wheelchairs, oxygen concentrators, hospital beds and vital monitors — available to rent or buy with same-day setup.",
    tag: "Same Day",
    accent: "#b5440f",
    pill: "#fceee8",
    pillText: "#b5440f",
    num: "02",
    href: "/medical-equipment",
  },
  {
    img: "https://acharyahealth.com/wp-content/uploads/2025/02/lucknow-kanpur-meta.webp",
    title: "Nursing & Home Care",
    subtitle: "Round-the-Clock",
    desc: "Qualified nurses and trained caregivers for post-surgery recovery, elder care and chronic illness management — at home, 24/7.",
    tag: "24 / 7",
    accent: "#0f5e3a",
    pill: "#e6f5ed",
    pillText: "#0f5e3a",
    num: "03",
    href: "/homecare",
  },
];

export default function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.children[index] as HTMLElement;
    if (card) {
      container.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
      setActiveIndex(index);
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = (container.children[0] as HTMLElement)?.offsetWidth + 16;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, services.length - 1));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');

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
          margin-bottom: clamp(48px, 7vw, 88px);
        }
        @media (max-width: 600px) {
          .sv-header {
            grid-template-columns: 1fr;
          }
          .sv-header-right { display: none; }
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
          max-width: 220px;
          text-align: right;
          font-weight: 300;
        }

        /* ── DESKTOP GRID ── */
        .sv-grid {
          display: none;
        }
        @media (min-width: 640px) {
          .sv-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1px;
            background: var(--border);
            border: 1px solid var(--border);
            border-radius: 20px;
            overflow: hidden;
          }
        }

        /* ── MOBILE CAROUSEL ── */
        .sv-carousel-outer {
          display: block;
        }
        @media (min-width: 640px) {
          .sv-carousel-outer { display: none; }
        }
        .sv-carousel {
          display: flex;
          gap: 14px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding: 0 24px 4px;
          margin: 0 -24px;
        }
        .sv-carousel::-webkit-scrollbar { display: none; }
        .sv-carousel .sv-card {
          flex: 0 0 78vw;
          max-width: 300px;
          scroll-snap-align: start;
          border-radius: 16px;
          border: 1px solid var(--border);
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
            <p className="sv-sub">
              Everything you need, delivered with care — right in Jodhpur.
            </p>
          </motion.div>

          {/* ── DESKTOP GRID ── */}
          <div className="sv-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="sv-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <CardInner s={s} />
              </motion.div>
            ))}
          </div>

          {/* ── MOBILE CAROUSEL ── */}
          <div className="sv-carousel-outer">
            <div
              className="sv-carousel"
              ref={scrollRef}
              onScroll={handleScroll}
            >
              {services.map((s, i) => (
                <div key={i} className="sv-card">
                  <CardInner s={s} />
                </div>
              ))}
            </div>
            <div className="sv-dots">
              {services.map((_, i) => (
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
            <Link href="/service" className="sv-btn">
              All Services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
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
          alt={s.title}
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
            Learn more
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}