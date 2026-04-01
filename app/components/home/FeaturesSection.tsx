"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// ─── MOCK UIs (Fixed Layouts) ─────────────────────────────────────────────────

function VitalsMockup() {
  return (
    <div style={{ background: "white", borderRadius: "16px", padding: "16px", boxShadow: "0 8px 24px rgba(75, 85, 251, 0.06)", border: "1px solid #EDEDF5" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: "12px", color: "#111118" }}>Patient Vitals</p>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ width: "6px", height: "6px", background: "#4B55FB", borderRadius: "50%" }} />
          <span style={{ fontSize: "9px", color: "#4B55FB", fontWeight: 700 }}>LIVE</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <div style={{ background: "#F4F5FF", padding: "10px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: "9px", color: "#4B55FB", fontWeight: 600 }}>SPO2</p>
          <p style={{ margin: "2px 0 0", fontSize: "16px", fontWeight: 800, color: "#111118" }}>98%</p>
        </div>
        <div style={{ background: "#F4F5FF", padding: "10px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: "9px", color: "#4B55FB", fontWeight: 600 }}>TEMP</p>
          <p style={{ margin: "2px 0 0", fontSize: "16px", fontWeight: 800, color: "#111118" }}>98.4°F</p>
        </div>
      </div>
    </div>
  );
}

function KnowMoreMockup() {
  return (
    <div style={{ background: "white", borderRadius: "16px", padding: "16px", boxShadow: "0 8px 24px rgba(255, 107, 84, 0.06)", border: "1px solid #EDEDF5" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200" style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="Physician profile" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: "12px", color: "#111118", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Dr. Priya Mehra</p>
          <p style={{ margin: 0, fontSize: "10px", color: "#9090A8" }}>Physician</p>
        </div>
        <div style={{ background: "#FF6B54", color: "white", fontSize: "8px", fontWeight: 800, padding: "4px 8px", borderRadius: "100px", flexShrink: 0 }}>EN ROUTE</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
        <div style={{ background: "#FDF2F0", borderRadius: "10px", padding: "8px" }}>
          <p style={{ margin: 0, fontSize: "8px", color: "#C94B35", fontWeight: 700 }}>ETA</p>
          <p style={{ margin: 0, fontSize: "11px", color: "#111118", fontWeight: 700 }}>6 mins</p>
        </div>
        <div style={{ background: "#FDF2F0", borderRadius: "10px", padding: "8px" }}>
          <p style={{ margin: 0, fontSize: "8px", color: "#C94B35", fontWeight: 700 }}>LOC</p>
          <p style={{ margin: 0, fontSize: "11px", color: "#111118", fontWeight: 700 }}>Sector 5</p>
        </div>
      </div>
    </div>
  );
}

function ReportMockup() {
  return (
    <div style={{ background: "white", borderRadius: "16px", padding: "16px", boxShadow: "0 8px 24px rgba(22, 163, 74, 0.06)", border: "1px solid #EDEDF5" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: "12px", color: "#111118" }}>ECG Report</p>
        <span style={{ background: "#DCFCE7", color: "#16a34a", fontSize: "9px", fontWeight: 800, padding: "2px 8px", borderRadius: "100px" }}>NORMAL</span>
      </div>
      <div style={{ background: "#F0FDF4", borderRadius: "12px", padding: "12px", height: "40px", display: "flex", alignItems: "center" }}>
        <svg viewBox="0 0 260 40" style={{ width: "100%", height: "24px" }}>
          <motion.polyline
            points="0,20 20,20 30,20 35,4 40,36 45,20 60,20 80,20 90,20 95,4 100,36 105,20 120,20 260,20"
            fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" as const }}
          />
        </svg>
      </div>
    </div>
  );
}

const features = [
  {
    tag: "Home Care",
    title: "Nursing Home Care",
    desc: "Professional round-the-clock nursing care delivered in the comfort of your home.",
    accent: "#4B55FB",
    bg: "#F8F9FF",
    tagColor: "#4B55FB",
    tagBg: "#EEF0FF",
    Mockup: VitalsMockup,
  },
  {
    tag: "Doctor Visits",
    title: "Doctor Home Visits",
    desc: "Qualified doctors arriving at your doorstep within 15 minutes across Jodhpur.",
    accent: "#FF6B54",
    bg: "#FFF9F8",
    tagColor: "#C94B35",
    tagBg: "#FFF0EE",
    Mockup: KnowMoreMockup,
  },
  {
    tag: "Diagnostics",
    title: "ECG & Lab at Home",
    desc: "Clinic-grade diagnostic tests and ECG with instant digital report sharing.",
    accent: "#16a34a",
    bg: "#F9FFF9",
    tagColor: "#16a34a",
    tagBg: "#E8F9EE",
    Mockup: ReportMockup,
  },
];

export default function FeaturesSection() {
  const [index, setIndex] = useState(0);

  return (
    <>
      <style>{`
        .mkf-section { background: #FDFBF7; padding: 80px 0; font-family: 'DM Sans', sans-serif; overflow: hidden; }
        .mkf-inner { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .mkf-header { text-align: center; margin-bottom: 48px; }
        .mkf-title { font-family: 'DM Serif Display', serif; font-size: 38px; color: #111118; margin: 0; }

        /* FIX 1 — equal-height + centred cards */
        .mkf-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: stretch;
          justify-items: center;
        }

        .feature-card-wrapper {
          background: white;
          border-radius: 32px;
          padding: 32px 24px;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }

        .tag-pill {
          display: inline-block; font-size: 10px; font-weight: 800;
          padding: 6px 12px; border-radius: 100px; margin-bottom: 16px;
          text-transform: uppercase; letter-spacing: 0.05em;
        }

        .card-title { font-family: 'DM Serif Display', serif; font-size: 26px; color: #111118; margin: 0 0 12px; line-height: 1.2; }
        .card-desc { font-size: 14px; color: #64748b; line-height: 1.6; margin: 0 0 32px; }

        @media (max-width: 900px) {
          .mkf-grid { display: none; }
          .mobile-carousel { display: block; }
        }
        @media (min-width: 901px) {
          .mobile-carousel { display: none; }
        }

        /* FIX 2 — carousel viewport clips overflow & prevents scroll hijack */
        .carousel-viewport {
          overflow: hidden;
          padding: 10px;
          touch-action: pan-y;
        }

        .mkf-dots { display: flex; justify-content: center; gap: 8px; margin-top: 24px; }
        .mkf-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #E2E8F0; border: none; padding: 0;
          cursor: pointer; transition: all 0.25s ease;
        }
        .mkf-dot.active { width: 24px; border-radius: 4px; background: #4B55FB; }
      `}</style>

      <section className="mkf-section">
        <div className="mkf-inner">
          <div className="mkf-header">
            <h2 className="mkf-title">Care built for Jodhpur</h2>
          </div>

          {/* Desktop Grid */}
          <div className="mkf-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card-wrapper" style={{ background: f.bg, border: `1px solid ${f.accent}10` }}>
                <div>
                  <span className="tag-pill" style={{ background: f.tagBg, color: f.tagColor }}>{f.tag}</span>
                  <h3 className="card-title">{f.title}</h3>
                  <p className="card-desc">{f.desc}</p>
                </div>
                <f.Mockup />
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="mobile-carousel">
            <div className="carousel-viewport">
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={(_, { offset, velocity }) => {
                  // FIX 2: snap on either offset OR fast flick velocity
                  const swipe = Math.abs(offset.x) > 50 || Math.abs(velocity.x) > 300;
                  if (swipe) {
                    if (offset.x < 0 && index < features.length - 1) setIndex(index + 1);
                    else if (offset.x > 0 && index > 0) setIndex(index - 1);
                  }
                }}
                // FIX 2: spring transition for natural snap-back feel
                animate={{ x: `calc(${-index * 100}% - ${index * 20}px)` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ display: "flex", gap: "20px", willChange: "transform" }}
              >
                {features.map((f, i) => (
                  // FIX 2: flexShrink: 0 prevents cards from squishing
                  <div key={i} style={{ minWidth: "100%", flexShrink: 0 }}>
                    <div className="feature-card-wrapper" style={{ background: f.bg, border: `1px solid ${f.accent}10` }}>
                      <div>
                        <span className="tag-pill" style={{ background: f.tagBg, color: f.tagColor }}>{f.tag}</span>
                        <h3 className="card-title">{f.title}</h3>
                        <p className="card-desc">{f.desc}</p>
                      </div>
                      <f.Mockup />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* FIX 2: dots are now clickable <button> elements */}
            <div className="mkf-dots">
              {features.map((_, i) => (
                <button
                  key={i}
                  className={`mkf-dot ${index === i ? "active" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}