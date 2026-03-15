"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    img: "https://medikold.com/wp-content/uploads/2020/11/testimonials-5-1.jpg",
    name: "Sunita Rajput",
    role: "Caregiver, Jodhpur",
    text: "After my father's surgery, Medikold sent a nurse the very next morning. The wound care was professional and my father was so comfortable at home. We couldn't have managed without them.",
    accent: "#4B55FB",
  },
  {
    img: "https://medikold.com/wp-content/uploads/2023/03/Home-Nursing-care-in-Jodhpur-300x200.jpg",
    name: "Mohit Sharma",
    role: "Patient, Pratap Nagar",
    text: "I needed medicines urgently late at night and Medikold delivered within the hour. No other pharmacy in Jodhpur could have done that. Absolutely lifesaving service.",
    accent: "#FF6B54",
  },
  {
    img: "https://medikold.com/wp-content/uploads/2023/06/20230608112748_fpdl.in_cheerful-asian-female-doctor-visiting-senior-caucasian-male-patient-home_1098-20652_normal-300x200.jpg",
    name: "Priya Gupta",
    role: "Parent, Jodhpur",
    text: "The pediatric nurse who visited my daughter was patient, gentle, and explained everything clearly. Having medical help at home made the whole experience so much less stressful for all of us.",
    accent: "#16a34a",
  },
];

export default function SleekTestimonials() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <>
      <style>{`
        .sl-section {
          background: #fcfcfd;
          padding: 80px 0;
          font-family: 'Inter', sans-serif;
        }
        .sl-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .sl-card {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .sl-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 24px;
          border: 4px solid #fff;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .sl-quote {
          font-size: clamp(18px, 2vw, 22px);
          line-height: 1.6;
          color: #1e293b;
          font-weight: 500;
          margin-bottom: 24px;
        }
        .sl-name {
          font-weight: 700;
          color: #0f172a;
          font-size: 16px;
          margin: 0;
        }
        .sl-role {
          font-size: 13px;
          color: #64748b;
          margin: 4px 0 0;
        }
        .sl-nav {
          display: flex;
          gap: 8px;
          margin-top: 32px;
        }
        .sl-dot {
          height: 6px;
          border-radius: 10px;
          background: #e2e8f0;
          cursor: pointer;
          transition: all 0.3s ease;
        }
      `}</style>

      <section className="sl-section">
        <div className="sl-container">
          <motion.div
            layout
            className="sl-card"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                <img src={t.img} alt={t.name} className="sl-avatar" />

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" fill={t.accent} viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="sl-quote">“{t.text}”</p>

                <h4 className="sl-name">{t.name}</h4>
                <p className="sl-role">{t.role} • Jodhpur</p>
              </motion.div>
            </AnimatePresence>

            <div className="sl-nav">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className="sl-dot"
                  style={{
                    width: active === i ? '24px' : '6px',
                    background: active === i ? t.accent : '#e2e8f0'
                  }}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}