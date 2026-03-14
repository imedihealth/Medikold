"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.27.jpeg",
    title: "Immediate Care",
    desc: "Round-the-clock emergency care at your doorstep — rapid response, no waiting rooms.",
    tag: "24/7",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg",
    title: "Diagnostic Center",
    desc: "Clinic-grade ECG, blood tests and full diagnostics done at home. Reports shared digitally.",
    tag: "At Home",
    accent: "#FF6B54",
    tagBg: "#FFEBE7",
    tagColor: "#C94B35",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg",
    title: "Pediatric Services",
    desc: "Specialist child care brought to your home — gentle, expert and stress-free for your little ones.",
    tag: "Specialist",
    accent: "#16a34a",
    tagBg: "#DCFCE7",
    tagColor: "#16a34a",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg",
    title: "Nursing Home Care",
    desc: "Professional nurses available around the clock to support recovery and daily health needs.",
    tag: "Nursing",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.40.jpeg",
    title: "Doctor Home Visits",
    desc: "Qualified doctors at your door within 15 minutes — full consultation and follow-up included.",
    tag: "15 min",
    accent: "#FF6B54",
    tagBg: "#FFEBE7",
    tagColor: "#C94B35",
  },
];

export default function ServicesSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mks-section {
          background: #F5F3EE;
          padding: clamp(72px, 10vw, 128px) clamp(20px, 5vw, 60px);
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }
        .mks-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #c8c5ba 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.28; pointer-events: none;
        }
        .mks-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* ── HEADER ── */
        .mks-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 72px);
        }
        .mks-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 18px;
          border: 1px solid #D4D8FF;
        }
        .mks-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(34px, 5vw, 62px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 14px;
        }
        .mks-title em { color: #4B55FB; font-style: italic; }
        .mks-subtitle {
          font-size: clamp(14px, 1.2vw, 16px);
          color: #6B6B7B; max-width: 400px;
          margin: 0 auto; line-height: 1.7;
        }

        /* ── BENTO GRID ── */
        /* 
          Row 1: 3 equal cards
          Row 2: 2 wide cards (each 50%)
          On mobile: all single column
        */
        .mks-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 640px) {
          .mks-grid {
            grid-template-columns: repeat(6, 1fr);
          }
          /* First 3 cards: 2 cols each = 3 equal */
          .mks-card:nth-child(1),
          .mks-card:nth-child(2),
          .mks-card:nth-child(3) {
            grid-column: span 2;
          }
          /* Last 2 cards: 3 cols each = 2 equal wide */
          .mks-card:nth-child(4),
          .mks-card:nth-child(5) {
            grid-column: span 3;
          }
        }

        /* ── CARD ── */
        .mks-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid #EEEEF5;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
          display: flex; flex-direction: column;
        }
        .mks-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.09);
        }

        /* Image */
        .mks-img-wrap {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #EEF0FF;
        }
        /* wider cards (row 2) get a taller image */
        .mks-card:nth-child(4) .mks-img-wrap,
        .mks-card:nth-child(5) .mks-img-wrap {
          aspect-ratio: 16 / 8;
        }
        .mks-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.55s ease;
        }
        .mks-card:hover .mks-img-wrap img {
          transform: scale(1.05);
        }
        .mks-img-tag {
          position: absolute; top: 14px; left: 14px;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 4px 10px; border-radius: 100px;
        }
        .mks-img-ph {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          font-size: 36px;
        }

        /* Body */
        .mks-body {
          padding: clamp(18px, 2vw, 26px);
          display: flex; flex-direction: column;
          gap: 8px; flex: 1;
        }
        /* wider cards: horizontal layout */
        @media (min-width: 640px) {
          .mks-card:nth-child(4) .mks-body,
          .mks-card:nth-child(5) .mks-body {
            flex-direction: row;
            align-items: center;
            gap: 20px;
          }
          .mks-card:nth-child(4) .mks-body-text,
          .mks-card:nth-child(5) .mks-body-text {
            flex: 1;
          }
        }

        .mks-card-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(18px, 1.6vw, 22px);
          color: #111118; font-weight: 400;
          letter-spacing: -0.01em; line-height: 1.1;
          margin: 0; text-decoration: none;
          transition: color 0.18s;
          display: block;
        }
        .mks-card-title:hover { color: #4B55FB; }
        .mks-card-desc {
          font-size: clamp(12px, 0.9vw, 14px);
          color: #7A7A8C; line-height: 1.65; margin: 0;
        }
        .mks-divider {
          height: 1px; background: #F0F0F8; margin: 2px 0;
        }
        .mks-read-more {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; font-weight: 600;
          text-decoration: none;
          transition: gap 0.2s;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .mks-read-more:hover { gap: 10px; }
        .mks-read-more-arrow {
          width: 20px; height: 20px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; flex-shrink: 0;
        }

        /* Footer */
        .mks-footer {
          text-align: center;
          margin-top: clamp(36px, 5vw, 56px);
        }
        .mks-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: #4B55FB; color: white;
          border-radius: 100px; font-weight: 600;
          font-size: clamp(14px, 1vw, 15px);
          padding: 15px clamp(28px, 3vw, 44px);
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(75,85,251,0.25);
          transition: transform 0.15s, box-shadow 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mks-btn:hover {
          transform: scale(1.04);
          box-shadow: 0 12px 32px rgba(75,85,251,0.34);
        }
      `}</style>

      <section className="mks-section">
        <div className="mks-dotgrid" aria-hidden />
        <div className="mks-inner">

          {/* Header */}
          <motion.div
            className="mks-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mks-eyebrow">
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
              Our Services
            </div>
            <h2 className="mks-title">
              Best <em>medical</em>
              <br />services at home
            </h2>
            <p className="mks-subtitle">
              Everything you need, delivered with care — right at your doorstep in Jodhpur.
            </p>
          </motion.div>

          {/* Bento grid */}
          <div className="mks-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="mks-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Image */}
                <div className="mks-img-wrap">
                  <img
                    src={s.img}
                    alt={s.title}
                    onError={e => {
                      e.currentTarget.style.display = "none";
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        const ph = parent.querySelector(".mks-img-ph") as HTMLElement | null;
                        if (ph) ph.style.display = "flex";
                      }
                    }}
                  />
                  <div className="mks-img-ph" style={{ display: "none" }}>🏥</div>
                  <div
                    className="mks-img-tag"
                    style={{ background: s.tagBg, color: s.tagColor }}
                  >
                    {s.tag}
                  </div>
                </div>

                {/* Body */}
                <div className="mks-body">
                  <div className="mks-body-text">
                    <Link href="/service-details" className="mks-card-title">
                      {s.title}
                    </Link>
                    <p className="mks-card-desc">{s.desc}</p>
                  </div>
                  <div className="mks-divider" />
                  <Link
                    href="/service-details"
                    className="mks-read-more"
                    style={{ color: s.accent }}
                  >
                    Read More
                    <span
                      className="mks-read-more-arrow"
                      style={{ background: `${s.accent}18`, color: s.accent }}
                    >→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer CTA */}
          <motion.div
            className="mks-footer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <Link href="/service" className="mks-btn">
              View All Services →
            </Link>
          </motion.div>

        </div>
      </section>
    </>
  );
}