"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ── All 5 images ──────────────────────────────────────────────────────────────
const carouselImages = [
  "/WhatsApp Image 2026-03-12 at 21.54.27.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.40.jpeg",
];

const infoItems = [
  {
    title: "Qualified & Vetted Staff",
    desc: "Every nurse, caregiver and pharmacist on our platform is fully registered, background-checked, and trained for home care — so you can trust who walks through your door.",
    accent: "#4B55FB",
  },
  {
    title: "Technology-Powered Care",
    desc: "From ECG at home to real-time medicine tracking, Medikold uses modern tools to bring clinical-grade service to every Jodhpur household.",
    accent: "#FF6B54",
  },
];

export default function AboutSection() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startX = useRef<number | null>(null);

  // Auto-advance every 4s
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive(a => (a + 1) % carouselImages.length);
    }, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const go = (idx: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setActive(idx);
    timerRef.current = setInterval(() => {
      setActive(a => (a + 1) % carouselImages.length);
    }, 4000);
  };

  const handleDragEnd = (e: React.DragEvent | React.TouchEvent, info?: any) => {
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = (startX.current || 0) - endX;

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive(a => (a + 1) % carouselImages.length);
    }, 4000);
  };

  const prev = () => go((active - 1 + carouselImages.length) % carouselImages.length);
  const next = () => go((active + 1) % carouselImages.length);

  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    startX.current = null;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mka {
          background: #fff;
          padding: clamp(72px, 10vw, 140px) clamp(20px, 5vw, 60px);
          font-family: 'DM Sans', sans-serif;
        }
        .mka-wrap {
          max-width: 1080px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(48px, 7vw, 96px);
          align-items: center;
        }
        @media (min-width: 900px) {
          .mka-wrap { grid-template-columns: 1fr 1fr; }
        }

        /* ── CAROUSEL ── */
        .mka-carousel {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          border-radius: 24px;
          overflow: hidden;
          background: #F0F1FF;
          cursor: grab;
          user-select: none;
        }
        @media (min-width: 900px) {
          .mka-carousel {
            aspect-ratio: auto;
            height: clamp(480px, 52vw, 640px);
          }
        }
        .mka-carousel:active { cursor: grabbing; }

        /* Slide images */
        .mka-slide {
          position: absolute;
          inset: 0;
          width: 100%; height: 100%;
        }
        .mka-slide img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
        }

        /* Gradient overlay at bottom for dots readability */
        .mka-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(to top, rgba(0,0,0,0.38) 0%, transparent 100%);
          pointer-events: none;
          z-index: 10;
        }

        /* Prev / Next arrow buttons */
        .mka-arrow {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          z-index: 20;
          width: 38px; height: 38px;
          border-radius: 50%;
          background: rgba(255,255,255,0.92);
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; color: #111118;
          box-shadow: 0 4px 16px rgba(0,0,0,0.14);
          transition: background 0.15s, transform 0.15s;
        }
        .mka-arrow:hover {
          background: white;
          transform: translateY(-50%) scale(1.08);
        }
        .mka-arrow-prev { left: 14px; }
        .mka-arrow-next { right: 14px; }

        /* Dot indicators */
        .mka-dots {
          position: absolute;
          bottom: 16px; left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          display: flex; gap: 6px; align-items: center;
        }
        .mka-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255,255,255,0.5);
          border: none; cursor: pointer; padding: 0;
          transition: background 0.2s, transform 0.2s;
        }
        .mka-dot.on {
          background: white;
          transform: scale(1.5);
        }

        /* Thumbnail strip */
        .mka-thumbs {
          display: flex;
          gap: 8px;
          margin-top: 12px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 2px;
        }
        .mka-thumbs::-webkit-scrollbar { display: none; }
        .mka-thumb {
          width: 52px; height: 52px;
          border-radius: 10px;
          overflow: hidden;
          flex-shrink: 0;
          cursor: pointer;
          border: 2.5px solid transparent;
          transition: border-color 0.2s, transform 0.2s;
          opacity: 0.55;
        }
        .mka-thumb.on {
          border-color: #4B55FB;
          opacity: 1;
          transform: scale(1.06);
        }
        .mka-thumb img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }

        /* Badge */
        .mka-badge {
          position: absolute;
          top: 18px; left: 18px;
          background: white;
          border-radius: 14px;
          padding: 10px 16px;
          box-shadow: 0 8px 28px rgba(0,0,0,0.12);
          display: flex; align-items: center; gap: 10px;
          z-index: 20;
        }
        .mka-badge-icon {
          width: 32px; height: 32px; border-radius: 10px;
          background: #ECEEFF;
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; flex-shrink: 0;
        }

        /* ── CONTENT ── */
        .mka-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 20px;
          border: 1px solid #D4D8FF;
        }
        .mka-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(36px, 4.5vw, 58px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 20px;
        }
        .mka-title em { color: #4B55FB; font-style: italic; }
        .mka-body {
          font-size: clamp(14px, 1.2vw, 16px);
          color: #6B6B7B; line-height: 1.8;
          margin: 0 0 36px; max-width: 440px;
        }
        .mka-features {
          display: flex; flex-direction: column;
          gap: 14px; margin-bottom: 36px;
        }
        .mka-feat {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 18px 20px;
          background: #F9F9FC;
          border-radius: 16px;
          border: 1px solid #F0F0F8;
          transition: box-shadow 0.2s;
        }
        .mka-feat:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
        .mka-feat-dot {
          width: 8px; height: 8px; border-radius: 50%;
          margin-top: 6px; flex-shrink: 0;
        }
        .mka-feat-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(16px, 1.4vw, 19px);
          color: #111118; font-weight: 400;
          margin: 0 0 4px; line-height: 1.15;
        }
        .mka-feat-desc {
          font-size: clamp(12px, 0.9vw, 14px);
          color: #7A7A8C; line-height: 1.65; margin: 0;
        }
        .mka-cta {
          display: flex; align-items: center;
          gap: clamp(12px, 2vw, 24px); flex-wrap: wrap;
        }
        .mka-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: #4B55FB; color: white;
          border-radius: 100px; font-weight: 600;
          font-size: clamp(14px, 1vw, 15px);
          padding: 14px clamp(22px, 2vw, 32px);
          box-shadow: 0 8px 24px rgba(75,85,251,0.25);
          text-decoration: none;
          transition: transform 0.15s, box-shadow 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mka-btn:hover {
          transform: scale(1.04);
          box-shadow: 0 12px 32px rgba(75,85,251,0.34);
        }
        .mka-phone {
          display: flex; align-items: center; gap: 10px;
        }
        .mka-phone-ring {
          width: 42px; height: 42px; border-radius: 50%;
          border: 1.5px solid #E2E2E8;
          display: flex; align-items: center; justify-content: center;
          font-size: 17px; flex-shrink: 0; background: #F9F9FC;
        }
        .mka-phone a {
          font-size: clamp(15px, 1.3vw, 18px);
          font-weight: 700; color: #111118;
          text-decoration: none; transition: color 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mka-phone a:hover { color: #4B55FB; }
      `}</style>

      <section className="mka">
        <div className="mka-wrap">

          {/* ── LEFT: Carousel ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main carousel */}
            <div
              className="mka-carousel"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {/* Slides */}
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="mka-slide"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={carouselImages[active]}
                    alt={`Medikold ${active + 1}`}
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Gradient */}
              <div className="mka-overlay" />

              {/* Badge */}
              <div className="mka-badge">
                <div className="mka-badge-icon">🩺</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "13px", color: "#111118", lineHeight: 1 }}>500+ Families</p>
                  <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#9090A8" }}>trusted in Jodhpur</p>
                </div>
              </div>

              {/* Prev / Next */}
              <button className="mka-arrow mka-arrow-prev" onClick={prev} aria-label="Previous">←</button>
              <button className="mka-arrow mka-arrow-next" onClick={next} aria-label="Next">→</button>

              {/* Dot indicators */}
              <div className="mka-dots">
                {carouselImages.map((_, i) => (
                  <button
                    key={i}
                    className={`mka-dot${active === i ? " on" : ""}`}
                    onClick={() => go(i)}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail strip below carousel */}
            <div className="mka-thumbs">
              {carouselImages.map((src, i) => (
                <div
                  key={i}
                  className={`mka-thumb${active === i ? " on" : ""}`}
                  onClick={() => go(i)}
                >
                  <img src={src} alt={`Thumb ${i + 1}`} draggable={false} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mka-eyebrow">
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
              About Us
            </div>

            <h2 className="mka-title">
              Jodhpur's home
              <br /><em>healthcare</em>
              <br />partner
            </h2>

            <p className="mka-body">
              At Medikold, health is priceless. We bring the healing touch to your home with nursing, doctor consultation, ECG, injections, and pharmacy support, so care reaches you where you are in Jodhpur.
            </p>

            <div className="mka-features">
              {infoItems.map((item, i) => (
                <motion.div
                  key={i}
                  className="mka-feat"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                >
                  <span className="mka-feat-dot" style={{ background: item.accent }} />
                  <div>
                    <h4 className="mka-feat-title">{item.title}</h4>
                    <p className="mka-feat-desc">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mka-cta">
              <Link href="/about" className="mka-btn">
                Know More →
              </Link>
              <div className="mka-phone">
                <div className="mka-phone-ring">📞</div>
                <a href="tel:+919116146665">+91 91161 46665</a>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}