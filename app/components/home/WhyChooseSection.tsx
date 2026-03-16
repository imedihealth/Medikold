"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const items = [
  {
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
    title: "Clinical Excellence",
    desc: "Decades of combined medical expertise delivered right to your doorstep — trusted care when and where you need it.",
    n: "01",
  },
  {
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    title: "Digital Diagnostics",
    desc: "From ECG at home to real-time diagnostics, we bring the latest medical technology to every Jodhpur family.",
    n: "02",
  },
  {
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    title: "Honest Guidance",
    desc: "Clear, honest medical guidance from qualified professionals — so you always know what's best for your health.",
    n: "03",
  },
  {
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
    title: "Patient First",
    desc: "Every care plan is built around you — 24/7 availability, 15-minute response, zero compromise on quality.",
    n: "04",
  },
];

const partners = [
  { name: "BTL", logo: "data:image/jpeg;base64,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", bg: "#f8f9fa" },
  { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s", bg: "#f0f4ff" },
  { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg", bg: "#f0faf4" },
  { name: "EMA Asthetics", logo: "https://a.mktgcdn.com/p/kOemiEWzfkfLGBlRk-iIDjIud-rWSsixJpzT6YcVXEc/308x308.jpg", bg: "#fdf0f5" },
];

export default function WhyChooseSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

        .wc-section {
          --brand: #2d35c9;
          --text-main: #1a1a1e;
          --text-sub: #64748b;
          --border: #e2e8f0;
          background: #ffffff;
          padding: clamp(10px, 6vw, 100px) 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        .wc-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .wc-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 80px;
        }

        @media (min-width: 1024px) {
          .wc-layout { grid-template-columns: 400px 1fr; }
        }

        .wc-sticky { position: sticky; top: 100px; height: fit-content; }

        .wc-overline {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--brand);
          margin-bottom: 24px;
        }

        .wc-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(48px, 5vw, 72px);
          line-height: 0.95;
          color: var(--text-main);
          margin-bottom: 24px;
          font-weight: 500;
        }

        .wc-title em { font-style: italic; font-weight: 400; color: var(--brand); }

        .wc-description {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-sub);
          margin-bottom: 40px;
          max-width: 360px;
        }

        /* Partner Grid */
        .wc-partners-head { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; margin-bottom: 20px; }
        .wc-partner-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .wc-partner-box { 
          height: 60px; 
          border: 1px solid var(--border); 
          border-radius: 12px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          padding: 12px;
          transition: all 0.3s ease;
        }
        .wc-partner-box:hover { border-color: var(--brand); background: #f8faff; transform: translateY(-2px); }
        .wc-partner-box img { max-width: 80%; max-height: 100%; object-fit: contain; filter: grayscale(1); opacity: 0.6; transition: all 0.3s; }
        .wc-partner-box:hover img { filter: grayscale(0); opacity: 1; }

        /* Staggered Cards */
        .wc-card-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        @media (min-width: 1024px) {
          .wc-card-grid { grid-template-columns: repeat(2, 1fr); }
          .wc-card-item:nth-child(even) { margin-top: 60px; }
        }

        @media (max-width: 1023px) {
          .wc-card-grid { margin-top: 40px; }
        }

        .wc-card {
          position: relative;
          background: #fff;
          border-radius: 24px;
          border: 1px solid var(--border);
          padding: 24px;
          height: 100%;
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          overflow: hidden;
        }

        .wc-card:hover {
          border-color: var(--brand);
          box-shadow: 0 30px 60px -12px rgba(45, 53, 201, 0.08);
        }

        .wc-card-image {
          height: 220px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 24px;
          position: relative;
        }

        .wc-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }

        .wc-card:hover .wc-card-image img { transform: scale(1.1); }

        .wc-card-n {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(8px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--brand);
        }

        .wc-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px;
          color: var(--text-main);
          margin-bottom: 12px;
          font-weight: 500;
        }

        .wc-card-desc {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-sub);
        }
      `}</style>

      <section className="wc-section">
        <div className="wc-container">
          <div className="wc-layout">
            
            {/* Left Sidebar */}
            <div className="wc-sticky">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="wc-overline">
                  <div style={{ width: 24, height: 2, background: 'var(--brand)' }} />
                  Our Commitment
                </div>
                <h2 className="wc-title">
                  Speed, Heart &<br /><em>Modern Care.</em>
                </h2>
                <p className="wc-description">
                  Healthcare shouldn't be a waiting game. We've redesigned the medical experience around your living room.
                </p>

                <Link href="/appointment" className="group relative inline-flex items-center gap-3 bg-[#1a1a1e] text-white px-8 py-4 rounded-full text-sm font-semibold overflow-hidden transition-all hover:bg-[#2d35c9] mb-12 lg:mb-20">
                  <span className="relative z-10">Start Your Care</span>
                  <svg className="relative z-10 group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>

                <div className="wc-partners">
                  <p className="wc-partners-head">Clinical Partners</p>
                  <div className="wc-partner-list">
                    {partners.map((p, i) => (
                      <div key={i} className="wc-partner-box">
                        <img src={p.logo} alt={p.name} />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Cards Staggered */}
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
                      <Link href="/about" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#2d35c9] transition-colors">
                        View Details
                      </Link>
                      <motion.div
                        animate={{ x: hovered === i ? 5 : 0 }}
                        className="text-[#2d35c9]"
                      >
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
      </section>
    </>
  );
}