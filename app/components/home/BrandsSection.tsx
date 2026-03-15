"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const brands = [
  {
    name: "Home Nursing",
    logo: "https://medikold.com/wp-content/uploads/2023/03/Home-Nursing-care-in-Jodhpur-300x200.jpg",
    desc: "Skilled Nursing",
    bg: "#f5f5f5",
  },
  {
    name: "Doctor at Home",
    logo: "https://medikold.com/wp-content/uploads/2023/06/20230608112748_fpdl.in_cheerful-asian-female-doctor-visiting-senior-caucasian-male-patient-home_1098-20652_normal-300x200.jpg",
    desc: "Consultations",
    bg: "#f0f4fb",
  },
  {
    name: "Wound Care",
    logo: "https://medikold.com/wp-content/uploads/2022/12/imgpsh_fullsize_anim-1-2-300x200.jpg",
    desc: "Post-Op Support",
    bg: "#f0faf5",
  },
  {
    name: "Lab Tests",
    logo: "https://medikold.com/wp-content/uploads/2022/12/imgpsh_fullsize_anim-3-300x200.jpg",
    desc: "At-Home Diagnostics",
    bg: "#fdf0f6",
  },
  {
    name: "Pharmacy",
    logo: "https://medikold.com/wp-content/uploads/2022/10/depositphotos.webp",
    desc: "Medicine Delivery",
    bg: "#faf5f0",
  },
];

export default function BrandsSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&display=swap');

        .br-section {
          background: #F7F5F0;
          padding: clamp(64px, 8vw, 112px) clamp(24px, 6vw, 80px);
          font-family: 'Outfit', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Top + bottom hairlines */
        .br-section::before,
        .br-section::after {
          content: '';
          position: absolute;
          left: clamp(24px, 6vw, 80px);
          right: clamp(24px, 6vw, 80px);
          height: 1px;
          background: #dddbd4;
        }
        .br-section::before { top: 0; }
        .br-section::after  { bottom: 0; }

        .br-inner {
          max-width: 1160px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Header row */
        .br-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: clamp(40px, 5vw, 64px);
          gap: 20px;
          flex-wrap: wrap;
        }

        .br-heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(28px, 3.5vw, 46px);
          font-weight: 300;
          color: #111115;
          line-height: 0.95;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .br-heading em {
          font-style: italic;
          color: #2d35c9;
        }

        .br-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8a8a96;
        }
        .br-label-line {
          width: 28px;
          height: 1px;
          background: #b8b8c4;
        }

        /* Grid */
        .br-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        @media (min-width: 560px) {
          .br-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 900px) {
          .br-grid { grid-template-columns: repeat(5, 1fr); }
        }

        /* Card */
        .br-card {
          border-radius: 18px;
          border: 1px solid #e8e6e1;
          background: #ffffff;
          padding: 28px 20px 22px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          transition: border-color 0.25s, transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .br-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 18px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .br-card:hover {
          border-color: #c8c6c0;
          transform: translateY(-5px);
          box-shadow: 0 20px 48px rgba(0,0,0,0.08);
        }

        /* Logo container */
        .br-logo-wrap {
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          padding: 14px;
          transition: background 0.3s;
        }
        .br-card:hover .br-logo-wrap {
          background: var(--card-bg);
        }

        .br-logo-wrap img {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
          filter: grayscale(1) contrast(1.1);
          opacity: 0.55;
          transition: filter 0.4s, opacity 0.4s, transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .br-card:hover .br-logo-wrap img {
          filter: grayscale(0) contrast(1);
          opacity: 1;
          transform: scale(1.06);
        }

        /* Fallback text logo */
        .br-logo-fallback {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 400;
          color: #4a4a56;
          letter-spacing: 0.02em;
          display: none;
        }

        /* Divider */
        .br-card-divider {
          width: 100%;
          height: 1px;
          background: #f0ede8;
        }

        /* Name + desc */
        .br-card-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          text-align: center;
        }
        .br-card-name {
          font-size: 12px;
          font-weight: 500;
          color: #111115;
          letter-spacing: 0.04em;
        }
        .br-card-desc {
          font-size: 10px;
          font-weight: 300;
          color: #8a8a96;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        /* Last card on odd counts — span 2 on mobile */
        @media (max-width: 559px) {
          .br-card:last-child:nth-child(odd) {
            grid-column: span 2;
          }
        }
      `}</style>

      <section className="br-section">
        <div className="br-inner">

          {/* Header */}
          <motion.div
            className="br-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="br-heading">
              One point solution<br />
              <em>for medical needs</em>
            </h2>
            <div className="br-label">
              <span className="br-label-line" />
              Medikold services
            </div>
          </motion.div>

          {/* Grid */}
          <div className="br-grid">
            {brands.map((b, i) => (
              <motion.div
                key={i}
                className="br-card"
                style={{ "--card-bg": b.bg } as React.CSSProperties}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="br-logo-wrap">
                  <img
                    src={b.logo}
                    alt={b.name}
                    onError={e => {
                      e.currentTarget.style.display = "none";
                      const fb = e.currentTarget.nextElementSibling as HTMLElement | null;
                      if (fb) fb.style.display = "block";
                    }}
                  />
                  <span className="br-logo-fallback">{b.name}</span>
                </div>

                <div className="br-card-divider" />

                <div className="br-card-info">
                  <span className="br-card-name">{b.name}</span>
                  <span className="br-card-desc">{b.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}