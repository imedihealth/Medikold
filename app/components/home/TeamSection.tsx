"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const members = [
  {
    img: "https://medikold.com/wp-content/uploads/2023/03/Home-Nursing-care-in-Jodhpur-300x200.jpg",
    name: "Anita Sharma",
    role: "Home Nursing Lead",
    accent: "#4B55FB",
    tagBg: "#ECEEFF",
    tagColor: "#4B55FB",
    socials: { fb: "https://www.facebook.com/PHARMACYJODHPUR/", tw: "https://x.com/medikold", li: "https://www.linkedin.com/company/medikold/" },
  },
  {
    img: "https://medikold.com/wp-content/uploads/2023/06/20230608112748_fpdl.in_cheerful-asian-female-doctor-visiting-senior-caucasian-male-patient-home_1098-20652_normal-300x200.jpg",
    name: "Rohit Singh",
    role: "Clinical Care Coordinator",
    accent: "#FF6B54",
    tagBg: "#FFEBE7",
    tagColor: "#C94B35",
    socials: { fb: "https://www.facebook.com/PHARMACYJODHPUR/", tw: "https://x.com/medikold", li: "https://www.linkedin.com/company/medikold/" },
  },
  {
    img: "https://medikold.com/wp-content/uploads/2022/12/imgpsh_fullsize_anim-2-1-300x200.jpg",
    name: "Neha Vyas",
    role: "Patient Support Specialist",
    accent: "#16a34a",
    tagBg: "#DCFCE7",
    tagColor: "#16a34a",
    socials: { fb: "https://www.facebook.com/PHARMACYJODHPUR/", tw: "https://x.com/medikold", li: "https://www.linkedin.com/company/medikold/" },
  },
];

export default function TeamSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mktm-section {
          background: #fff;
          padding: clamp(72px, 10vw, 128px) clamp(20px, 5vw, 60px);
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }
        .mktm-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #dddbd4 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.22; pointer-events: none;
        }
        .mktm-inner {
          max-width: 1100px; margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* ── LAYOUT: intro col + 3 cards ── */
        .mktm-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          align-items: start;
        }
        @media (min-width: 640px) {
          .mktm-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .mktm-grid { grid-template-columns: 300px repeat(3, 1fr); gap: 18px; align-items: center; }
        }

        /* ── INTRO COL ── */
        .mktm-intro { padding-right: clamp(0px, 2vw, 24px); }
        @media (min-width: 640px) {
          .mktm-intro { grid-column: span 2; }
        }
        @media (min-width: 1024px) {
          .mktm-intro { grid-column: span 1; }
        }

        .mktm-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 18px;
          border: 1px solid #D4D8FF;
        }
        .mktm-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(30px, 4vw, 48px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 16px;
        }
        .mktm-title em { color: #4B55FB; font-style: italic; }
        .mktm-desc {
          font-size: clamp(14px, 1.1vw, 16px);
          color: #6B6B7B; line-height: 1.75;
          margin: 0 0 28px; max-width: 280px;
        }
        .mktm-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: #4B55FB; color: white;
          border-radius: 100px; font-weight: 600;
          font-size: 14px; padding: 13px 28px;
          box-shadow: 0 8px 24px rgba(75,85,251,0.25);
          text-decoration: none;
          transition: transform 0.15s, box-shadow 0.15s;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .mktm-btn:hover {
          transform: scale(1.04);
          box-shadow: 0 12px 32px rgba(75,85,251,0.34);
        }

        /* Quick stats */
        .mktm-stats {
          display: flex; gap: 16px; margin-top: 28px; flex-wrap: wrap;
        }
        .mktm-stat {
          text-align: left;
        }
        .mktm-stat-val {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(22px, 2.5vw, 30px);
          color: #4B55FB; font-weight: 400;
          letter-spacing: -0.02em; line-height: 1;
          margin: 0 0 2px;
        }
        .mktm-stat-label {
          font-size: 11px; color: #9090A8; font-weight: 500; margin: 0;
        }

        /* ── MEMBER CARD ── */
        .mktm-card {
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          aspect-ratio: 3 / 4;
          background: #EEF0FF;
          cursor: pointer;
        }
        .mktm-card img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.6s ease;
        }
        .mktm-card:hover img { transform: scale(1.06); }

        /* gradient overlay */
        .mktm-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(10,10,20,0.82) 0%, rgba(10,10,20,0.1) 55%, transparent 100%);
          pointer-events: none;
          transition: opacity 0.3s;
        }

        /* Pill tag top-left */
        .mktm-card-tag {
          position: absolute; top: 16px; left: 16px;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 4px 10px; border-radius: 100px;
          backdrop-filter: blur(6px);
          z-index: 2;
        }

        /* Bottom info */
        .mktm-card-bottom {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: clamp(16px, 2.5vw, 24px);
          z-index: 2;
          transform: translateY(0);
          transition: transform 0.3s ease;
        }
        .mktm-card-name {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(18px, 1.6vw, 22px);
          color: white; font-weight: 400;
          letter-spacing: -0.01em; margin: 0 0 3px; line-height: 1.1;
          text-decoration: none; display: block;
          transition: color 0.18s;
        }
        .mktm-card-name:hover { color: #c7d2fe; }
        .mktm-card-role {
          font-size: 12px; font-weight: 500;
          color: rgba(255,255,255,0.6); margin: 0 0 14px;
        }

        /* Social icons — slide up on hover */
        .mktm-socials {
          display: flex; gap: 8px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.28s, transform 0.28s;
        }
        .mktm-card:hover .mktm-socials {
          opacity: 1; transform: translateY(0);
        }
        .mktm-social {
          width: 32px; height: 32px; border-radius: 50%;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.25);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: white;
          text-decoration: none;
          transition: background 0.18s, border-color 0.18s;
          backdrop-filter: blur(4px);
        }
        .mktm-social:hover {
          background: white; color: #4B55FB; border-color: white;
        }

        /* placeholder */
        .mktm-ph {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          font-size: 40px; background: #EEF0FF;
        }
      `}</style>

      <section className="mktm-section">
        <div className="mktm-dotgrid" aria-hidden />
        <div className="mktm-inner">
          <div className="mktm-grid">

            {/* ── INTRO ── */}
            <motion.div
              className="mktm-intro"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mktm-eyebrow">
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
                Our Team
              </div>
              <h2 className="mktm-title">
                Meet our
                <br /><em>home care</em>
                <br />specialists
              </h2>
              <p className="mktm-desc">
                Registered, trained, and deeply compassionate — our medical professionals bring hospital-quality care to your home across Jodhpur.
              </p>
              <Link href="/contact" className="mktm-btn">
                Contact Us →
              </Link>
              <div className="mktm-stats">
                <div className="mktm-stat">
                  <p className="mktm-stat-val">50+</p>
                  <p className="mktm-stat-label">Care Staff</p>
                </div>
                <div style={{ width: "1px", background: "#EEEEF5", margin: "0 4px" }} />
                <div className="mktm-stat">
                  <p className="mktm-stat-val">10 yrs</p>
                  <p className="mktm-stat-label">Avg. Experience</p>
                </div>
                <div style={{ width: "1px", background: "#EEEEF5", margin: "0 4px" }} />
                <div className="mktm-stat">
                  <p className="mktm-stat-val">24/7</p>
                  <p className="mktm-stat-label">Availability</p>
                </div>
              </div>
            </motion.div>

            {/* ── MEMBER CARDS ── */}
            {members.map((m, i) => (
              <motion.div
                key={i}
                className="mktm-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={m.img}
                  alt={m.name}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                    const sibling = e.currentTarget.nextSibling as HTMLElement | null;
                    if (sibling) sibling.style.display = "flex";
                  }}
                />
                <div className="mktm-ph" style={{ display: "none" }}>👨‍⚕️</div>

                <div className="mktm-scrim" />

                {/* Tag */}
                <div
                  className="mktm-card-tag"
                  style={{ background: m.tagBg, color: m.tagColor }}
                >
                  {m.role}
                </div>

                {/* Bottom */}
                <div className="mktm-card-bottom">
                  <Link href="/doctor" className="mktm-card-name">{m.name}</Link>
                  <p className="mktm-card-role">{m.role} · Jodhpur</p>

                  {/* Socials */}
                  <div className="mktm-socials">
                    <a href={m.socials.fb} target="_blank" rel="noopener noreferrer" className="mktm-social" aria-label="Facebook">f</a>
                    <a href={m.socials.tw} target="_blank" rel="noopener noreferrer" className="mktm-social" aria-label="Twitter">𝕏</a>
                    <a href={m.socials.li} target="_blank" rel="noopener noreferrer" className="mktm-social" aria-label="LinkedIn">in</a>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}