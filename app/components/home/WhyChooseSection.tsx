"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const items = [
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.27.jpeg",
    title: "More Experience",
    desc: "Decades of combined medical expertise delivered right to your doorstep — trusted care when and where you need it.",
    n: "01",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg",
    title: "Innovation with Impact",
    desc: "From ECG at home to real-time diagnostics, we bring the latest medical technology to every Jodhpur family.",
    n: "02",
    accent: "#FF6B54",
    tagBg: "#FFEBE7",
    tagColor: "#C94B35",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg",
    title: "The Right Answers",
    desc: "Clear, honest medical guidance from qualified professionals — so you always know what's best for your health.",
    n: "03",
    accent: "#16a34a",
    tagBg: "#DCFCE7",
    tagColor: "#16a34a",
  },
  {
    img: "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg",
    title: "You Come First",
    desc: "Every care plan is built around you — 24/7 availability, 15-minute response, zero compromise on quality.",
    n: "04",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
  },
];

const partners = [
  { name: "BTL", img: "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg" },
  { name: "InBody", img: "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg" },
  { name: "Excobio", img: "/WhatsApp Image 2026-03-12 at 21.54.40.jpeg" },
  { name: "EMA Aesthetics", img: "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg" },
];

export default function WhyChooseSection() {
  const [active, setActive] = useState(0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mkw-section {
          background: #fff;
          padding: clamp(72px, 10vw, 128px) clamp(20px, 5vw, 60px);
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }
        .mkw-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #dddbd4 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.22; pointer-events: none;
        }
        .mkw-inner {
          max-width: 1100px; margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* ── LAYOUT: sidebar + cards ── */
        .mkw-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(40px, 6vw, 80px);
          align-items: start;
        }
        @media (min-width: 960px) {
          .mkw-grid { grid-template-columns: 360px 1fr; }
        }

        /* ── SIDEBAR ── */
        .mkw-sidebar { }
        @media (min-width: 960px) {
          .mkw-sidebar { position: sticky; top: 120px; }
        }
        .mkw-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 18px;
          border: 1px solid #D4D8FF;
        }
        .mkw-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(32px, 4vw, 52px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 16px;
        }
        .mkw-title em { color: #4B55FB; font-style: italic; }
        .mkw-desc {
          font-size: clamp(14px, 1.1vw, 16px);
          color: #6B6B7B; line-height: 1.75;
          margin: 0 0 32px; max-width: 340px;
        }
        .mkw-cta-row {
          display: flex; align-items: center;
          gap: 16px; flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .mkw-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: #4B55FB; color: white;
          border-radius: 100px; font-weight: 600;
          font-size: 14px; padding: 13px 28px;
          box-shadow: 0 8px 24px rgba(75,85,251,0.25);
          text-decoration: none; white-space: nowrap;
          transition: transform 0.15s, box-shadow 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mkw-btn:hover { transform: scale(1.04); box-shadow: 0 12px 32px rgba(75,85,251,0.34); }
        .mkw-phone {
          display: flex; align-items: center; gap: 9px;
        }
        .mkw-phone-ring {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1.5px solid #E2E2E8; background: #F9F9FC;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
        }
        .mkw-phone a {
          font-size: 15px; font-weight: 700; color: #111118;
          text-decoration: none; transition: color 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mkw-phone a:hover { color: #4B55FB; }

        /* ── PARTNERS block in sidebar ── */
        .mkw-partners-label {
          font-size: 10px; font-weight: 700;
          color: #AAAABB; letter-spacing: 0.13em;
          text-transform: uppercase; margin: 0 0 12px;
        }
        .mkw-partners-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .mkw-partner-card {
          border-radius: 16px; overflow: hidden;
          border: 1px solid #EEEEF5;
          aspect-ratio: 3/2;
          position: relative;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .mkw-partner-card:hover {
          transform: scale(1.03);
          box-shadow: 0 8px 24px rgba(0,0,0,0.10);
        }
        .mkw-partner-card img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .mkw-partner-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%);
          display: flex; align-items: flex-end; padding: 10px;
        }
        .mkw-partner-name {
          font-size: 11px; font-weight: 700;
          color: white; letter-spacing: 0.04em;
        }
        .mkw-partner-ph {
          width: 100%; height: 100%;
          background: #F0F1FF;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: #4B55FB;
        }

        /* ── RIGHT: 2×2 cards ── */
        .mkw-cards {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }
        @media (min-width: 560px) {
          .mkw-cards { grid-template-columns: repeat(2, 1fr); }
        }

        .mkw-card {
          border-radius: 22px;
          border: 1px solid #EEEEF5;
          overflow: hidden;
          background: white;
          cursor: pointer;
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s;
          display: flex; flex-direction: column;
        }
        .mkw-card.active {
          border-color: #4B55FB;
          box-shadow: 0 16px 48px rgba(75,85,251,0.14);
        }
        .mkw-card:not(.active):hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.08);
          border-color: #D4D8FF;
        }

        .mkw-card-img {
          aspect-ratio: 16/9;
          overflow: hidden; position: relative;
          background: #EEF0FF;
        }
        .mkw-card-img img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.55s ease;
        }
        .mkw-card:hover .mkw-card-img img,
        .mkw-card.active .mkw-card-img img {
          transform: scale(1.05);
        }
        .mkw-card-img-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 50%, rgba(17,17,24,0.35) 100%);
          pointer-events: none;
        }
        .mkw-card-num {
          position: absolute; bottom: 12px; right: 14px;
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 36px; font-weight: 400;
          color: white; opacity: 0.6; line-height: 1;
        }
        .mkw-card-ph {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px;
        }

        .mkw-card-body {
          padding: 18px 20px;
          display: flex; flex-direction: column; gap: 8px; flex: 1;
        }
        .mkw-card-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(17px, 1.5vw, 20px);
          color: #111118; font-weight: 400;
          letter-spacing: -0.01em; margin: 0; line-height: 1.15;
        }
        .mkw-card.active .mkw-card-title { color: #4B55FB; }
        .mkw-card-desc {
          font-size: clamp(12px, 0.9vw, 13px);
          color: #7A7A8C; line-height: 1.65; margin: 0; flex: 1;
        }
        .mkw-card-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 10px; border-top: 1px solid #F0F0F8;
        }
        .mkw-card-link {
          font-size: 12px; font-weight: 600;
          text-decoration: none; transition: gap 0.2s;
          display: inline-flex; align-items: center; gap: 6px;
        }
        .mkw-card-link:hover { gap: 10px; }
        .mkw-card-arrow {
          width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px;
          transition: background 0.18s, color 0.18s;
        }
      `}</style>

      <section className="mkw-section">
        <div className="mkw-dotgrid" aria-hidden />
        <div className="mkw-inner">
          <div className="mkw-grid">

            {/* ── SIDEBAR ── */}
            <motion.div
              className="mkw-sidebar"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mkw-eyebrow">
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
                Why Us
              </div>
              <h2 className="mkw-title">
                Why choose
                <br /><em>Medikold?</em>
              </h2>
              <p className="mkw-desc">
                We combine speed, technology, and compassionate care to deliver medical services that feel personal — every single time.
              </p>

              <div className="mkw-cta-row">
                <Link href="/appointment" className="mkw-btn">
                  Book Appointment →
                </Link>
                <div className="mkw-phone">
                  <div className="mkw-phone-ring">📞</div>
                  <a href="tel:+911234567890">+91 123 456 7890</a>
                </div>
              </div>

              {/* Partners */}
              <p className="mkw-partners-label">Our key partners</p>
              <div className="mkw-partners-grid">
                {partners.map((p, i) => (
                  <motion.div
                    key={i}
                    className="mkw-partner-card"
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      onError={e => {
                        e.currentTarget.style.display = "none";
                        const sibling = e.currentTarget.nextSibling as HTMLElement | null;
                        if (sibling) sibling.style.display = "flex";
                      }}
                    />
                    <div className="mkw-partner-ph" style={{ display: "none" }}>{p.name}</div>
                    <div className="mkw-partner-overlay">
                      <span className="mkw-partner-name">{p.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── CARDS ── */}
            <div className="mkw-cards">
              {items.map((item, i) => (
                <motion.div
                  key={i}
                  className={`mkw-card${active === i ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Image */}
                  <div className="mkw-card-img">
                    <img
                      src={item.img}
                      alt={item.title}
                      onError={e => {
                        e.currentTarget.style.display = "none";
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const ph = parent.querySelector(".mkw-card-ph") as HTMLElement | null;
                          if (ph) ph.style.display = "flex";
                        }
                      }}
                    />
                    <div className="mkw-card-ph" style={{ display: "none" }}>🏥</div>
                    <div className="mkw-card-img-scrim" />
                    <span className="mkw-card-num">{item.n}</span>
                  </div>

                  {/* Body */}
                  <div className="mkw-card-body">
                    <h4 className="mkw-card-title">{item.title}</h4>
                    <p className="mkw-card-desc">{item.desc}</p>
                    <div className="mkw-card-footer">
                      <Link
                        href="/appointment"
                        className="mkw-card-link"
                        style={{ color: item.accent }}
                        onClick={e => e.stopPropagation()}
                      >
                        Learn More
                        <span
                          className="mkw-card-arrow"
                          style={{ background: `${item.accent}18`, color: item.accent }}
                        >→</span>
                      </Link>
                      {active === i && (
                        <span style={{
                          fontSize: "10px", fontWeight: 700,
                          color: item.tagColor, background: item.tagBg,
                          padding: "3px 10px", borderRadius: "100px",
                          letterSpacing: "0.06em",
                        }}>SELECTED</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}