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
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZZTR2IejXlsWsDbX9FUgj-A9L4pGHw6SzKg&s"}
      ,
    { 
      title: "Homecare", 

      desc: "24/7 nursing and ICU support at home by arrangement.",
      icon: "🏠", 
      img: "https://media.istockphoto.com/id/1365830421/vector/hands-holding-house-symbol-with-heart-shape-thick-line-icon-with-pointed-corners-and-edges.jpg?s=612x612&w=0&k=20&c=OcBjtznQ1DKxk07kYzVxH-UC9-QC6HtKlRU5cNGcmfM=",
    },
    { 
      title: "Equipments", 
      desc: "Medical devices and care support.", 
      icon: "🩺", 
      img: "https://img.freepik.com/premium-vector/diagnostic-equipment-cartoon-vector_670382-389736.jpg?semt=ais_hybrid&w=740&q=80",
    },
  ];

  return (
    <>
      <style>{`
        .mk-root { 
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; 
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
          font-family: Georgia, "Times New Roman", serif;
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
              sizes="100vw"
            />
          </div>
          <div className="mk-bg-overlay" />

          <div className="mk-container">
            {/* LEFT CONTENT */}
            <div className="mk-text-content">
              <motion.div {...fadeUp(0)}>
                <span style={{ color: '#4B55FB', fontWeight: 800, fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Jodhpur&apos;s Healthcare Leader
                </span>
              </motion.div>
              
              <motion.h1 {...fadeUp(0.1)} className="mk-title">
                Home Healthcare <br />
                <span style={{ color: '#4B55FB' }}>Services in Jodhpur</span>
              </motion.h1>

              <motion.p {...fadeUp(0.2)} style={{ fontSize: '18px', color: '#334155', marginBottom: '32px', maxWidth: '480px', fontWeight: 500 }}>
                Book home nursing, doctor at home, online pharmacy, medicine delivery, lab tests, X-ray, ECG, and patient-care support at your doorstep.
              </motion.p>

              <motion.div {...fadeUp(0.3)}>
                <Link 
                  href="/jodhpur"
                  className="mk-btn-main"
                >
                  View Jodhpur Services
                </Link>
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
                  <Image
                    src={s.img}
                    alt={`${s.title} service`}
                    fill
                    sizes="(min-width: 768px) 190px, 50vw"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <style>{`
          @keyframes marquee-slide {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-slide {
            display: flex;
            width: max-content;
            animation: marquee-slide 30s linear infinite;
          }
          .animate-marquee-slide:hover {
            animation-play-state: paused;
          }
        `}</style>
        {/* CHANNEL PARTNERS */}
        <section className="py-8 md:py-10 bg-white relative z-20 overflow-hidden border-t border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-10 md:mb-14">
                <h3 className="text-3xl md:text-4xl font-extrabold text-common-heading">Our Channel Partners</h3>
                <p className="text-text-body mt-4 max-w-2xl mx-auto text-lg">We collaborate with global leaders in medical technology and diagnostics to bring you world-class healthcare solutions.</p>
            </div>
          </div>
          
          {/* Marquee Container Container */}
          <div className="relative flex overflow-hidden group w-full mb-10">
            {/* Edge fading gradients */}
            <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            
            <div className="animate-marquee-slide items-center gap-x-12 md:gap-x-24">
              {[
                { name: "BTL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRq9kDE5pQ96b5QOpMCvKn2UAwa5cWBKtnpQ&s" },
                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                { name: "EMA Aesthetics", logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png" },
                { name: "BTL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRq9kDE5pQ96b5QOpMCvKn2UAwa5cWBKtnpQ&s" },
                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                { name: "EMA Aesthetics", logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png" },
                { name: "BTL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRq9kDE5pQ96b5QOpMCvKn2UAwa5cWBKtnpQ&s" },
                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                { name: "EMA Aesthetics", logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png" },
                { name: "BTL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRq9kDE5pQ96b5QOpMCvKn2UAwa5cWBKtnpQ&s" },
                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                { name: "EMA Aesthetics", logo: "https://emaaesthetics.com/wp-content/uploads/2021/04/logo.png" }
              ].map((brand, i) => (
                <div
                  key={`${brand.name}-${i}`}
                  className="flex items-center justify-center p-6 bg-white shrink-0"
                >
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={160}
                    height={64}
                    loading="lazy"
                    sizes="(min-width: 768px) 160px, 120px"
                    className="max-w-[120px] md:max-w-[160px] h-12 md:h-16 object-contain mix-blend-multiply flex-shrink-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
