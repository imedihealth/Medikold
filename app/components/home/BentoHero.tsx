"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = (delay = 0) => ({
  initial: { y: 28, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

const popIn = (delay = 0) => ({
  initial: { scale: 0.82, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.7, delay, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] },
});

const slideIn = (x = -60, delay = 0) => ({
  initial: { x, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.65, delay, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] },
});

export default function MedikoldHero() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mk-root { font-family: 'DM Sans', sans-serif; background: #F5F3EE; }

        .mk-hero {
          position: relative;
          width: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 90px 24px 72px;
        }
        .mk-dot-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #c8c5ba 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.3; pointer-events: none;
        }

        /* Float circles — desktop only */
        .mk-float { display: none !important; }

        /* Mobile photo pair */
        .mk-mobile-photos {
          display: flex;
          gap: 14px;
          margin-bottom: 28px;
          width: 100%;
          max-width: 320px;
        }
        .mk-mobile-photo {
          flex: 1; aspect-ratio: 1;
          border-radius: 50%; overflow: hidden;
          border: 4px solid white;
          box-shadow: 0 10px 32px rgba(0,0,0,0.12);
        }
        .mk-mobile-photo img { width: 100%; height: 100%; object-fit: cover; }

        /* Service chips — mobile only */
        .mk-chips {
          display: flex; flex-wrap: wrap; gap: 8px;
          justify-content: center; margin-top: 24px;
        }
        .mk-chip {
          display: flex; align-items: center; gap: 6px;
          background: white; border: 1px solid #EBEBF5;
          border-radius: 100px; padding: 7px 14px;
          font-size: 12px; font-weight: 500; color: #44445A;
        }

        .mk-cta-row {
          display: flex; gap: 12px;
          justify-content: center; flex-wrap: wrap;
        }
        .mk-btn-primary {
          display: inline-block; background: #4B55FB; color: white;
          border-radius: 100px; font-weight: 600;
          font-size: clamp(14px, 1.1vw, 16px);
          padding: 16px 36px;
          box-shadow: 0 8px 28px rgba(75,85,251,0.28);
          text-decoration: none;
          transition: transform 0.15s, box-shadow 0.15s;
          white-space: nowrap; font-family: 'DM Sans', sans-serif;
        }
        .mk-btn-primary:hover { transform: scale(1.04); box-shadow: 0 12px 40px rgba(75,85,251,0.38); }
        .mk-btn-secondary {
          display: inline-block; background: white; color: #1A1A2E;
          border-radius: 100px; font-weight: 600;
          font-size: clamp(14px, 1.1vw, 16px);
          padding: 16px 36px; border: 1.5px solid #E2E2E8;
          text-decoration: none;
          transition: background 0.15s, border-color 0.15s;
          white-space: nowrap; font-family: 'DM Sans', sans-serif;
        }
        .mk-btn-secondary:hover { background: #F7F7FD; border-color: #C4C6F5; }

        .mk-stats {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 12px; padding: 32px 20px 40px;
          max-width: 960px; margin: 0 auto;
        }
        .mk-partners-row {
          display: flex; flex-wrap: wrap;
          justify-content: center; gap: 28px 40px; align-items: center;
        }

        .mk-wave { display: none; }

        /* ── DESKTOP ── */
        @media (min-width: 900px) {
          .mk-float { display: flex !important; }
          .mk-mobile-photos { display: none; }
          .mk-chips { display: none; }
          .mk-hero { min-height: 100svh; justify-content: center; padding: 120px 24px 160px; }
          .mk-wave { display: block; }
          .mk-stats { grid-template-columns: repeat(4, 1fr); padding: 52px 40px 64px; }
          .mk-partners-row { gap: 32px 60px; }
        }
      `}</style>

      <div className="mk-root">
        <section className="mk-hero">
          <div className="mk-dot-grid" aria-hidden />

          {/* ── DESKTOP FLOATING CIRCLES ── */}

          {/* Top Left Photo */}
          <motion.div {...popIn(0)} className="mk-float" style={{
            position: "absolute", top: "-5%", left: "-6%",
            width: "clamp(260px, 30vw, 500px)", height: "clamp(260px, 30vw, 500px)",
            borderRadius: "50%", overflow: "hidden",
            boxShadow: "0 32px 80px rgba(0,0,0,0.13)",
            zIndex: 10, border: "clamp(8px, 0.8vw, 14px) solid white",
          }}>
            <img src="https://images.unsplash.com/photo-1559839734-2b71f1e3c77e?auto=format&fit=crop&q=80&w=1200" style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="Nursing home care" />
          </motion.div>

          {/* Top Right Photo */}
          <motion.div {...popIn(0.1)} className="mk-float" style={{
            position: "absolute", top: "2%", right: "-5%",
            width: "clamp(220px, 26vw, 440px)", height: "clamp(220px, 26vw, 440px)",
            borderRadius: "50%", overflow: "hidden",
            boxShadow: "0 32px 80px rgba(0,0,0,0.13)",
            zIndex: 10, border: "clamp(8px, 0.8vw, 14px) solid white",
          }}>
            <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=1200" style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="Doctor home visit" />
          </motion.div>

          {/* Middle Left – Blue Dashboard */}
          <motion.div {...slideIn(-80, 0.3)} className="mk-float" style={{
            position: "absolute", top: "48%", left: "-3%",
            width: "clamp(180px, 20vw, 340px)", height: "clamp(180px, 20vw, 340px)",
            borderRadius: "50%", background: "#4B55FB",
            alignItems: "center", justifyContent: "center",
            boxShadow: "0 24px 64px rgba(75,85,251,0.30)",
            zIndex: 20, border: "clamp(8px, 0.8vw, 14px) solid white",
          }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: "12px", padding: "clamp(10px, 1.2vw, 18px)", width: "70%", display: "flex", flexDirection: "column", gap: "9px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ height: "7px", width: "40%", background: "#EEF0FF", borderRadius: "4px" }} />
                <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#4B55FB", opacity: 0.15 }} />
              </div>
              <div style={{ height: "6px", width: "100%", background: "#4B55FB", borderRadius: "4px", opacity: 0.7 }} />
              <div style={{ height: "6px", width: "75%", background: "#E8E9FF", borderRadius: "4px" }} />
              <div style={{ height: "6px", width: "55%", background: "#E8E9FF", borderRadius: "4px" }} />
              <div style={{ height: "26px", background: "#4B55FB", borderRadius: "8px", opacity: 0.85, marginTop: "2px" }} />
            </div>
          </motion.div>

          {/* Bottom Right – Coral Alert */}
          <motion.div {...slideIn(80, 0.4)} className="mk-float" style={{
            position: "absolute", top: "56%", right: "-2%",
            width: "clamp(200px, 24vw, 400px)", height: "clamp(200px, 24vw, 400px)",
            borderRadius: "50%", background: "#FF6B54",
            alignItems: "center", justifyContent: "center",
            boxShadow: "0 24px 64px rgba(255,107,84,0.30)",
            zIndex: 20, border: "clamp(8px, 0.8vw, 14px) solid white",
          }}>
            <div style={{ background: "white", borderRadius: "14px", padding: "clamp(12px, 1.4vw, 20px)", width: "72%", boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "7px" }}>
                <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "#FF6B54" }} />
                <p style={{ margin: 0, fontSize: "clamp(9px, 0.6vw, 11px)", fontWeight: 700, color: "#999", letterSpacing: "0.16em", textTransform: "uppercase" }}>Home Diagnostics</p>
              </div>
              <h4 style={{ margin: 0, fontSize: "clamp(11px, 0.85vw, 14px)", fontWeight: 700, color: "#1A1A2E", lineHeight: 1.4 }}>
                ECG at home & pharmacy services ready in Jodhpur.
              </h4>
            </div>
          </motion.div>

          {/* ── MOBILE PHOTO PAIR ── */}
          <motion.div {...fadeUp(0)} className="mk-mobile-photos">
            <div className="mk-mobile-photo">
              <img src="https://images.unsplash.com/photo-1559839734-2b71f1e3c77e?auto=format&fit=crop&q=80&w=600" alt="Nursing care" />
            </div>
            <div className="mk-mobile-photo">
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600" alt="Doctor visit" />
            </div>
          </motion.div>

          {/* ── CENTER CONTENT ── */}
          <div style={{ position: "relative", zIndex: 30, textAlign: "center", maxWidth: "min(88vw, 720px)", width: "100%" }}>

            {/* Eyebrow pill */}
            <motion.div {...fadeUp(0.05)}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "7px",
                background: "#ECEEFF", color: "#4B55FB",
                fontSize: "clamp(11px, 0.9vw, 13px)", fontWeight: 600,
                letterSpacing: "0.05em", padding: "6px 16px",
                borderRadius: "100px", marginBottom: "20px",
                border: "1px solid #D4D8FF",
              }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block", flexShrink: 0 }} />
                Jodhpur's trusted home care platform
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fadeUp(0.12)} style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: "clamp(46px, 7.5vw, 100px)",
              color: "#111118", lineHeight: 0.92,
              letterSpacing: "-0.02em",
              marginBottom: "clamp(18px, 2vw, 28px)",
              fontWeight: 400,
            }}>
              One point solution
              <br />
              <em style={{ color: "#4B55FB", fontStyle: "italic" }}>for all your</em>
              <br />
              medical needs
            </motion.h1>

            {/* Subtext */}
            <motion.p {...fadeUp(0.2)} style={{
              fontSize: "clamp(14px, 1.3vw, 18px)", color: "#6B6B7B",
              margin: "0 auto clamp(28px, 3vw, 40px)",
              maxWidth: "480px", lineHeight: 1.7,
            }}>
              Medikold brings nursing home care, doctor home visits, ECG at home &
              pharmacy services to Jodhpur — all in one place.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.28)} className="mk-cta-row">
              <Link href="/demo" className="mk-btn-primary">Request Demo</Link>
              <Link href="/services" className="mk-btn-secondary">Explore Services</Link>
            </motion.div>

            {/* Trust bar */}
            <motion.div {...fadeUp(0.34)} style={{
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: "8px",
              marginTop: "clamp(18px, 2.5vw, 32px)",
            }}>
              <div style={{ display: "flex" }}>
                {["#FF6B54", "#4B55FB", "#22c55e"].map((bg, i) => (
                  <div key={i} style={{
                    width: "26px", height: "26px", borderRadius: "50%",
                    background: bg, border: "2px solid #F5F3EE",
                    marginLeft: i > 0 ? "-8px" : 0,
                  }} />
                ))}
              </div>
              <p style={{ margin: 0, fontSize: "clamp(11px, 0.9vw, 13px)", color: "#8888AA", fontWeight: 500 }}>
                Trusted by <strong style={{ color: "#1A1A2E" }}>500+ families</strong> in Jodhpur
              </p>
            </motion.div>

            {/* Mobile service chips */}
            <motion.div {...fadeUp(0.4)} className="mk-chips">
              {[
                { label: "Nursing Home Care", color: "#4B55FB" },
                { label: "Doctor Visits", color: "#FF6B54" },
                { label: "ECG at Home", color: "#22c55e" },
                { label: "Pharmacy", color: "#f59e0b" },
              ].map(({ label, color }) => (
                <div key={label} className="mk-chip">
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: color, flexShrink: 0 }} />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Wave — desktop only */}
          <div className="mk-wave" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", zIndex: 40, pointerEvents: "none", lineHeight: 0 }}>
            <svg viewBox="0 0 1200 100" preserveAspectRatio="none" style={{ width: "100%", height: "clamp(70px, 11vh, 130px)", display: "block" }}>
              <path d="M0,100 C300,0 900,0 1200,100 L1200,100 L0,100 Z" fill="#ffffff" />
            </svg>
          </div>
        </section>

      

        {/* ── PARTNERS ── */}
        <section style={{ background: "white", paddingBottom: "clamp(48px, 8vw, 100px)" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 60px)" }}>
            <div style={{ textAlign: "center", marginBottom: "clamp(24px, 3vw, 44px)" }}>
              <p style={{ margin: "0 0 12px", fontSize: "clamp(11px, 0.85vw, 12px)", fontWeight: 700, color: "#AAAABB", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                Our Partners
              </p>
              <div style={{ width: "40px", height: "3px", background: "#4B55FB", borderRadius: "2px", margin: "0 auto" }} />
            </div>
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="mk-partners-row"
            >
              {[
                { label: "BTL", style: { fontWeight: 900, letterSpacing: "-0.04em", fontSize: "clamp(20px, 2.2vw, 34px)" } },
                { label: "INBODY", style: { fontWeight: 700, letterSpacing: "0.16em", fontSize: "clamp(15px, 1.6vw, 24px)" } },
                { label: "EXCOBIO", style: { fontWeight: 900, fontSize: "clamp(15px, 1.6vw, 24px)" } },
                { label: "EMA AESTHETICS", style: { fontWeight: 700, letterSpacing: "0.02em", fontSize: "clamp(12px, 1.2vw, 19px)" } },
              ].map(({ label, style }) => (
                <span key={label} style={{ ...style, color: "#C0C0D0", transition: "color 0.25s", cursor: "default", userSelect: "none" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#4B55FB"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#C0C0D0"; }}>
                  {label}
                </span>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}