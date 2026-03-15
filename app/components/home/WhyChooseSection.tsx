"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const items = [
  {
    img: "https://medikold.com/wp-content/uploads/2023/03/Home-Nursing-care-in-Jodhpur.jpg",
    title: "Specialized Medical Expertise",
    desc: "From oncology and burn care to diabetic and cardiac support, Medikold provides focused home care for complex medical needs.",
    n: "01",
  },
  {
    img: "https://medikold.com/wp-content/uploads/2022/12/imgpsh_fullsize_anim-1-1.jpg",
    title: "Advanced Diagnostics at Home",
    desc: "ECG at home and essential monitoring services are delivered by trained professionals, reducing unnecessary hospital visits.",
    n: "02",
  },
  {
    img: "https://medikold.com/wp-content/uploads/2023/03/cancer-care-at-home-jodhpur.jpg",
    title: "Post-Operative Precision Care",
    desc: "Post-op dressing, colostomy care, and Ryles tube support are handled with clinical discipline and patient comfort in mind.",
    n: "03",
  },
  {
    img: "https://medikold.com/wp-content/uploads/2023/06/20230608112748_fpdl.in_cheerful-asian-female-doctor-visiting-senior-caucasian-male-patient-home_1098-20652_normal.jpg",
    title: "Holistic Family-Centered Support",
    desc: "From mother-baby care to elderly assistance, services are tailored to each life stage so families get dependable care at home.",
    n: "04",
  },
];

const highlights = [
  "Doctor at Home",
  "ICU at Home",
  "Injection & Dressing at Home",
  "Lab Tests in Jodhpur",
];

export default function WhyChooseSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="wc-section">
      <div className="wc-container">
        <div className="wc-layout">
          <div className="wc-sticky">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="wc-overline">
                <div style={{ width: 24, height: 2, background: "var(--brand)" }} />
                Why Choose Medikold
              </div>
              <h2 className="wc-title">
                Health at your doorstep,
                <br />
                <em>with dependable home care.</em>
              </h2>
              <p className="wc-description">
                Medikold's mission is to heal and minimize the interference of illness in your life through trusted home healthcare services in Jodhpur.
              </p>

              <Link href="/appointment" className="group relative inline-flex items-center gap-3 bg-[#1a1a1e] text-white px-8 py-4 rounded-full text-sm font-semibold overflow-hidden transition-all hover:bg-[#2d35c9] mb-10">
                <span className="relative z-10">Book Home Care</span>
                <svg className="relative z-10 group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>

              <p className="wc-partners-head">Bonus Services</p>
              <ul className="wc-bonus-list">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="wc-card-grid">
            {items.map((item, i) => (
              <motion.div
                key={i}
                className="wc-card-item"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="wc-card">
                  <div className="wc-card-image">
                    <img src={item.img} alt={item.title} />
                    <div className="wc-card-n">{item.n}</div>
                  </div>
                  <h3 className="wc-card-title">{item.title}</h3>
                  <p className="wc-card-desc">{item.desc}</p>

                  <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                    <Link href="/homecare" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#2d35c9] transition-colors">
                      View Details
                    </Link>
                    <motion.div animate={{ x: hovered === i ? 5 : 0 }} className="text-[#2d35c9]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

        .wc-section { --brand: #2d35c9; --text-main: #1a1a1e; --text-sub: #64748b; --border: #e2e8f0; background: #ffffff; padding: 120px 0; font-family: 'Plus Jakarta Sans', sans-serif; overflow: hidden; }
        .wc-container { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
        .wc-layout { display: grid; grid-template-columns: 1fr; gap: 80px; }
        @media (min-width: 1024px) { .wc-layout { grid-template-columns: 400px 1fr; } }
        .wc-sticky { position: sticky; top: 100px; height: fit-content; }
        .wc-overline { display: flex; align-items: center; gap: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; color: var(--brand); margin-bottom: 24px; }
        .wc-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(48px, 5vw, 72px); line-height: 0.95; color: var(--text-main); margin-bottom: 24px; font-weight: 500; }
        .wc-title em { font-style: italic; font-weight: 400; color: var(--brand); }
        .wc-description { font-size: 16px; line-height: 1.7; color: var(--text-sub); margin-bottom: 28px; max-width: 360px; }
        .wc-partners-head { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; margin-bottom: 10px; }
        .wc-bonus-list { margin: 0; padding-left: 18px; color: #334155; font-size: 14px; line-height: 1.8; }
        .wc-card-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
        @media (min-width: 640px) { .wc-card-grid { grid-template-columns: repeat(2, 1fr); } .wc-card-item:nth-child(even) { margin-top: 60px; } }
        .wc-card { position: relative; background: #fff; border-radius: 24px; border: 1px solid var(--border); padding: 24px; height: 100%; transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1); overflow: hidden; }
        .wc-card:hover { border-color: var(--brand); box-shadow: 0 30px 60px -12px rgba(45, 53, 201, 0.08); }
        .wc-card-image { height: 220px; border-radius: 16px; overflow: hidden; margin-bottom: 24px; position: relative; }
        .wc-card-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s ease; }
        .wc-card:hover .wc-card-image img { transform: scale(1.1); }
        .wc-card-n { position: absolute; top: 12px; right: 12px; width: 40px; height: 40px; background: rgba(255,255,255,0.9); backdrop-filter: blur(8px); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 600; color: var(--brand); }
        .wc-card-title { font-family: 'Cormorant Garamond', serif; font-size: 28px; color: var(--text-main); margin-bottom: 12px; font-weight: 500; }
        .wc-card-desc { font-size: 14px; line-height: 1.6; color: var(--text-sub); }
      `}</style>
    </section>
  );
}
