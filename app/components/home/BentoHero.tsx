"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const fadeUp = (delay = 0) => ({
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

export default function MedikoldHero() {
  const services = [
    { 
      title: "Pharmacy", 
      desc: "Genuine medicines delivered in 60 mins.", 
      icon: "💊", 
      img: "/Gemini_Generated_Image_5m3ys5m3ys5m3ys5.png",
    },
    { 
      title: "Lab Tests", 
      desc: "NABL certified home sample collection.", 
      icon: "🔬", 
      img: "https://media.istockphoto.com/id/1400640027/vector/blood-test-icon-simple-illustration-from-medical-equipment-collection-creative-blood-test.jpg?s=612x612&w=0&k=20&c=eqA1Ac-AYhBR1SmNCT0yzTPNSxBh0dwdkTDdbmVN7js=",
    },
    { 
      title: "Homecare", 
      desc: "24/7 ICU & Nursing care at your home.", 
      icon: "🏠", 
      img: "https://media.istockphoto.com/id/1365830421/vector/hands-holding-house-symbol-with-heart-shape-thick-line-icon-with-pointed-corners-and-edges.jpg?s=612x612&w=0&k=20&c=OcBjtznQ1DKxk07kYzVxH-UC9-QC6HtKlRU5cNGcmfM=",
    },
    { 
      title: "Equipments", 
      desc: "Oxygen & ICU beds on rent or purchase.", 
      icon: "🩺", 
      img: "https://img.freepik.com/premium-vector/diagnostic-equipment-cartoon-vector_670382-389736.jpg?semt=ais_hybrid&w=740&q=80",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');

        .mk-root { 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          background: #fff; 
          overflow-x: hidden; 
        }

        .mk-hero {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 100px 20px 60px;
        }

        /* ── MAX TRANSPARENCY BACKGROUND ── */
        .mk-hero-bg {
          position: absolute; inset: 0; z-index: 1;
        }
        .mk-hero-bg img { 
          object-fit: cover; width: 100%; height: 100%; 
          opacity: 0.85; /* Increased visibility of the city image */
        }

        /* Subtle overlay to ensure text is readable without hiding the photo */
        .mk-bg-overlay {
          position: absolute; inset: 0;
          background: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.1) 70%);
          z-index: 2;
        }

        .mk-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          position: relative;
          z-index: 10;
        }

        /* ── TYPOGRAPHY ── */
        .mk-text-content { text-align: center; }
        
        .mk-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(40px, 8vw, 80px);
          color: #0F172A;
          line-height: 1.1;
          margin-bottom: 24px;
        }

        /* ── RESPONSIVE CARDS ── */
        .mk-card-stack {
          display: grid;
          grid-template-columns: repeat(2, 1fr); /* 2x2 Grid for Mobile */
          gap: 16px;
          margin: 0 auto;
        }

        .mk-service-card {
          position: relative;
          background: #fff;
          aspect-ratio: 1 / 1; /* Force square */
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 4px 14px rgba(0,0,0,0.06);
        }

        .mk-service-card img {
          width: 100%; /* Fill the whole card */
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .mk-service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(0,0,0,0.12);
        }

        .mk-service-card:hover img {
          transform: scale(1.08); /* slight zoom on hover for the full inner image */
        }

        .mk-card-body { position: relative; z-index: 2; }

        .mk-icon {
          font-size: 24px;
          margin-bottom: 12px;
          display: block;
        }

        /* ── BUTTONS ── */
        .mk-btn-main {
          background: #4B55FB; color: #fff;
          padding: 16px 32px; border-radius: 100px;
          font-weight: 700; text-decoration: none;
          display: inline-block; transition: 0.3s;
        }

        /* ── MEDIA QUERIES for RESPONSIVENESS ── */
        @media (min-width: 768px) {
          .mk-card-stack { 
            grid-template-columns: repeat(2, 190px); /* Slightly larger fixed boxes */
            margin: 0; 
            justify-content: start;
          } /* Tablets: Fixed Size Squares */
          .mk-text-content { text-align: left; }
          .mk-container { gap: 60px; }
        }

        @media (min-width: 1024px) {
          .mk-container { grid-template-columns: 1.8fr 0.8fr; align-items: center; }
          .mk-hero { padding: 0 40px; }
          .mk-card-stack { margin-left: auto; justify-content: flex-end; }
        }
      `}</style>

      <div className="mk-root">
        <section className="mk-hero">
          <div className="mk-hero-bg">
            <Image
              src="https://assets.cntraveller.in/photos/66c2f3a430ce5b4ddab53c12/16:9/w_1024%2Cc_limit/Jodhpur-1206811372.jpg"
              alt="Jodhpur City"
              fill
              priority
              unoptimized
            />
          </div>
          <div className="mk-bg-overlay" />

          <div className="mk-container">
            {/* LEFT CONTENT */}
            <div className="mk-text-content">
              <motion.div {...fadeUp(0)}>
                <span style={{ color: '#4B55FB', fontWeight: 800, fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Jodhpur's Healthcare Leader
                </span>
              </motion.div>
              
              <motion.h1 {...fadeUp(0.1)} className="mk-title">
                Royal Care, <br />
                <span style={{ color: '#4B55FB' }}>Right at Home.</span>
              </motion.h1>

              <motion.p {...fadeUp(0.2)} style={{ fontSize: '18px', color: '#334155', marginBottom: '32px', maxWidth: '480px', fontWeight: 500 }}>
                Experience the convenience of professional medical services delivered to your doorstep with unmatched precision.
              </motion.p>

              <motion.div {...fadeUp(0.3)}>
                <a 
                  href="https://wa.me/919116146665?text=Hello%20Medikold%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services." 
                  className="mk-btn-main"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Appointment
                </a>
              </motion.div>
            </div>

            {/* RIGHT CARDS */}
            <div className="mk-card-stack">
              {services.map((s, idx) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  viewport={{ once: true }}
                  className="mk-service-card"
                >
                  <img 
                    src={s.img} 
                    alt={`${s.title} Icon`} 
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNERS */}
        <section style={{ background: '#fff', padding: '40px 20px', position: 'relative', zIndex: 20 }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', opacity: 0.4 }}>
            {["BTL", "InBody", "Excobio", "Lumenis", "EMA"].map(p => (
              <span key={p} style={{ fontWeight: 800, fontSize: '18px', color: '#64748B' }}>{p}</span>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}