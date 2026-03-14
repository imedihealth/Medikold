"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    img: "/assets/imgs/user/user-01.png",
    name: "Alexsia Jorgina",
    role: "Director",
    location: "Jodhpur",
    rating: 5,
    text: "Medikold completely changed how our family approaches healthcare. The doctor arrived within 12 minutes and the care was exceptional — warm, professional, and thorough.",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
  },
  {
    img: "/assets/imgs/user/user-02.png",
    name: "Robert Wilson",
    role: "Patient",
    location: "Jodhpur",
    rating: 5,
    text: "I had an ECG done at home and the report was ready in two hours. No travel, no waiting. The team was incredibly kind and the whole experience felt so personal.",
    accent: "#FF6B54",
    tagBg: "#FFEBE7",
    tagColor: "#C94B35",
  },
  {
    img: "/assets/imgs/user/user-01.png",
    name: "Priya Sharma",
    role: "Parent",
    location: "Jodhpur",
    rating: 5,
    text: "The pediatric nurse who visited was absolutely wonderful with my daughter. Medikold makes stressful situations feel manageable — I can't recommend them enough.",
    accent: "#16a34a",
    tagBg: "#DCFCE7",
    tagColor: "#16a34a",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);

  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(a => (a + 1) % testimonials.length);

  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    startX.current = null;
  };

  const t = testimonials[active];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mkt-section {
          background: #F5F3EE;
          padding: clamp(72px, 10vw, 128px) clamp(20px, 5vw, 60px);
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }
        .mkt-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #c8c5ba 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.28; pointer-events: none;
        }
        .mkt-inner {
          max-width: 900px; margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* Header */
        .mkt-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }
        .mkt-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 18px;
          border: 1px solid #D4D8FF;
        }
        .mkt-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(32px, 4.5vw, 56px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0;
        }
        .mkt-title em { color: #4B55FB; font-style: italic; }

        /* Big card */
        .mkt-card {
          background: white;
          border-radius: 28px;
          padding: clamp(32px, 5vw, 56px);
          border: 1px solid #EEEEF5;
          position: relative;
          overflow: hidden;
          min-height: 260px;
        }

        /* Decorative quote mark */
        .mkt-quote-mark {
          position: absolute;
          top: clamp(24px, 4%, 40px);
          right: clamp(24px, 5%, 48px);
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(80px, 12vw, 140px);
          line-height: 1; color: #4B55FB;
          opacity: 0.06;
          pointer-events: none;
          user-select: none;
        }

        /* Stars */
        .mkt-stars {
          display: flex; gap: 4px;
          margin-bottom: 24px;
        }
        .mkt-star {
          font-size: 14px;
        }

        /* Quote text */
        .mkt-quote {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(18px, 2.2vw, 26px);
          color: #111118; line-height: 1.5;
          font-style: italic; font-weight: 400;
          margin: 0 0 32px;
          max-width: 680px;
        }

        /* Author row */
        .mkt-author {
          display: flex; align-items: center;
          justify-content: space-between;
          flex-wrap: wrap; gap: 16px;
        }
        .mkt-author-left {
          display: flex; align-items: center; gap: 14px;
        }
        .mkt-avatar {
          width: 52px; height: 52px; border-radius: 50%;
          overflow: hidden; flex-shrink: 0;
          border: 3px solid white;
          box-shadow: 0 4px 14px rgba(0,0,0,0.10);
          background: #EEF0FF;
        }
        .mkt-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .mkt-avatar-ph {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .mkt-name {
          font-size: clamp(15px, 1.3vw, 17px);
          font-weight: 700; color: #111118; margin: 0 0 2px;
        }
        .mkt-role {
          font-size: 12px; font-weight: 500;
          color: #9090A8; margin: 0;
          display: flex; align-items: center; gap: 5px;
        }

        /* Nav controls */
        .mkt-nav {
          display: flex; align-items: center; gap: 10px;
        }
        .mkt-nav-btn {
          width: 40px; height: 40px; border-radius: 50%;
          background: #F5F3EE; border: 1.5px solid #E2E2E8;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; cursor: pointer; color: #44445A;
          transition: background 0.15s, border-color 0.15s, transform 0.15s;
          flex-shrink: 0;
        }
        .mkt-nav-btn:hover {
          background: #4B55FB; color: white;
          border-color: #4B55FB; transform: scale(1.06);
        }

        /* Progress dots */
        .mkt-dots {
          display: flex; gap: 6px; align-items: center;
        }
        .mkt-dot {
          height: 4px; border-radius: 2px;
          border: none; cursor: pointer; padding: 0;
          transition: width 0.3s, background 0.3s;
        }

        /* Thumbnail row */
        .mkt-thumbs {
          display: flex; gap: 12px; justify-content: center;
          margin-top: 28px; flex-wrap: wrap;
        }
        .mkt-thumb {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 16px 8px 8px;
          border-radius: 100px;
          border: 1.5px solid transparent;
          background: white;
          cursor: pointer;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
        }
        .mkt-thumb.on {
          border-color: #4B55FB;
          box-shadow: 0 4px 16px rgba(75,85,251,0.15);
          transform: scale(1.03);
        }
        .mkt-thumb:not(.on):hover {
          border-color: #D4D8FF;
        }
        .mkt-thumb-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          overflow: hidden; flex-shrink: 0;
          background: #EEF0FF;
        }
        .mkt-thumb-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .mkt-thumb-name {
          font-size: 12px; font-weight: 600; color: #111118;
          white-space: nowrap;
        }
        .mkt-thumb-role {
          font-size: 10px; color: #9090A8; font-weight: 500;
        }
      `}</style>

      <section className="mkt-section">
        <div className="mkt-dotgrid" aria-hidden />
        <div className="mkt-inner">

          {/* Header */}
          <motion.div
            className="mkt-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mkt-eyebrow">
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
              Patients Say
            </div>
            <h2 className="mkt-title">
              What our <em>patients</em>
              <br />are saying
            </h2>
          </motion.div>

          {/* Big testimonial card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div
              className="mkt-card"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {/* Decorative quote */}
              <div className="mkt-quote-mark">"</div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Stars */}
                  <div className="mkt-stars">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} className="mkt-star" style={{ color: "#f59e0b" }}>★</span>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="mkt-quote">"{t.text}"</p>

                  {/* Author + nav */}
                  <div className="mkt-author">
                    <div className="mkt-author-left">
                      <div className="mkt-avatar">
                        <img
                          src={t.img}
                          alt={t.name}
                          onError={e => {
                            e.currentTarget.style.display = "none";
                            const sibling = e.currentTarget.nextSibling as HTMLElement | null;
                            if (sibling) sibling.style.display = "flex";
                          }}
                        />
                        <div className="mkt-avatar-ph" style={{ display: "none" }}>👤</div>
                      </div>
                      <div>
                        <p className="mkt-name">{t.name}</p>
                        <p className="mkt-role">
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: t.accent, display: "inline-block", flexShrink: 0 }} />
                          {t.role} · {t.location}
                        </p>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="mkt-nav">
                      {/* Dots */}
                      <div className="mkt-dots">
                        {testimonials.map((_, i) => (
                          <button
                            key={i}
                            className="mkt-dot"
                            style={{
                              width: active === i ? "24px" : "8px",
                              background: active === i ? t.accent : "#E0E0F0",
                            }}
                            onClick={() => setActive(i)}
                            aria-label={`Testimonial ${i + 1}`}
                          />
                        ))}
                      </div>
                      <button className="mkt-nav-btn" onClick={prev} aria-label="Previous">←</button>
                      <button className="mkt-nav-btn" onClick={next} aria-label="Next">→</button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Thumbnail row */}
          <motion.div
            className="mkt-thumbs"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {testimonials.map((item, i) => (
              <div
                key={i}
                className={`mkt-thumb${active === i ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="mkt-thumb-avatar">
                  <img
                    src={item.img}
                    alt={item.name}
                    onError={e => { e.currentTarget.style.display = "none"; }}
                  />
                </div>
                <div>
                  <p className="mkt-thumb-name">{item.name}</p>
                  <p className="mkt-thumb-role">{item.role}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>
    </>
  );
}