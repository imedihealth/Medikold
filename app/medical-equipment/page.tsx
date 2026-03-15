"use client";

import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Clock, Headphones, ShoppingBag } from "lucide-react";

const stats = [
  { value: "12h", label: "Setup Guarantee" },
  { value: "100%", label: "Sanitized Gear" },
  { value: "24/7", label: "Live Support" },
  { value: "50+", label: "Device Types" },
];

const partners = [
  { name: "BTL", logo: "https://www.btlnet.com/btl-logo.png" },
  { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
  { name: "Lumenis", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Lumenis_Logo.png" },
  { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
  { name: "MA Aesthetics", logo: "https://a.mktgcdn.com/p/kOemiEWzfkfLGBlRk-iIDjIud-rWSsixJpzT6YcVXEc/308x308.jpg" },
];

const equipmentCategories = [
  {
    title: "Mobility & Rehab",
    items: ["Electric Wheelchairs", "Hospital Beds", "Patient Lifters"],
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=700&q=80",
  },
  {
    title: "Respiratory Care",
    items: ["Oxygen Concentrators", "BiPAP/CPAP", "Nebulisers"],
    img: "https://images.unsplash.com/photo-1583912268183-a34d41fe464a?w=700&q=80",
  },
  {
    title: "Diagnostics",
    items: ["Vital Sign Monitors", "ECG Machines", "Infusion Pumps"],
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80",
  },
];

export default function MedicalEquipmentPage() {
  return (
    <PageShell headerVariant="transparent">
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');

          :root {
            --primary: #2563EB;
            --dark: #0F172A;
            --light: #F8FAFC;
            --border: rgba(226, 232, 240, 0.8);
          }

          .eq-page { font-family: 'Plus Jakarta Sans', sans-serif; background: #fff; color: var(--dark); overflow-x: hidden; }

          /* ─── PREMIUM HERO ─── */
          .hero-wrap { padding: 160px 24px 80px; background: radial-gradient(circle at 10% 20%, #eff6ff 0%, #ffffff 90%); }
          .hero-grid { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 1fr; gap: 60px; align-items: center; }
          @media (max-width: 968px) { .hero-grid { grid-template-columns: 1fr; text-align: center; } }

          .hero-h1 { font-family: 'Playfair Display', serif; font-size: clamp(48px, 6vw, 82px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; margin-bottom: 24px; }
          .hero-h1 span { color: var(--primary); font-style: italic; }
          .hero-p { font-size: 20px; color: #64748B; margin-bottom: 40px; max-width: 520px; line-height: 1.6; }
          @media (max-width: 968px) { .hero-p { margin-left: auto; margin-right: auto; } }

          /* ─── BIG BRAND BOARD ─── */
          .brand-board { background: #fff; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 60px 0; }
          .brand-container { max-width: 1240px; margin: 0 auto; padding: 0 24px; }
          .brand-flex { display: flex; align-items: center; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
          .brand-label { font-size: 12px; font-weight: 800; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.2em; width: 100%; text-align: center; margin-bottom: 30px; }
          
          .brand-logo-item { height: 60px; display: flex; align-items: center; justify-content: center; transition: 0.3s; flex: 1; min-width: 150px; }
          .brand-logo-item img { max-height: 100%; max-width: 180px; object-fit: contain; filter: grayscale(1); opacity: 0.5; transition: 0.4s; }
          .brand-logo-item:hover img { filter: grayscale(0); opacity: 1; transform: scale(1.1); }

          /* ─── BENTO GRID ─── */
          .bento-section { padding: 120px 24px; background: var(--light); }
          .bento-grid { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
          @media (max-width: 968px) { .bento-grid { grid-template-columns: 1fr; } }

          .bento-card { background: #fff; border-radius: 40px; overflow: hidden; border: 1px solid var(--border); transition: 0.5s cubic-bezier(0.2, 1, 0.2, 1); }
          .bento-card:hover { transform: translateY(-12px); box-shadow: 0 40px 80px rgba(15, 23, 42, 0.08); border-color: var(--primary); }
          .card-img { height: 280px; width: 100%; object-fit: cover; }
          .card-content { padding: 40px; }
          
          .btn-primary { background: var(--dark); color: #fff; padding: 18px 36px; border-radius: 100px; font-weight: 600; display: inline-flex; align-items: center; gap: 12px; transition: 0.3s; text-decoration: none; }
          .btn-primary:hover { background: var(--primary); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2); }

          /* ─── STATS ─── */
          .stats-dark { background: var(--dark); color: #fff; padding: 100px 24px; }
          .stats-grid { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
          @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 60px; } }
          .stat-item { text-align: center; }
          .stat-val { font-size: 56px; font-weight: 700; display: block; margin-bottom: 12px; color: #fff; letter-spacing: -0.02em; }
          .stat-lbl { color: #94A3B8; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; }
        `}</style>

        <div className="eq-page">
          <section className="hero-wrap">
            <div className="hero-grid">
              <div>
                <h1 className="hero-h1">Clinical Grade <span>Gear</span> for Home Care.</h1>
                <p className="hero-p">Skip the hospital stress. Rent or buy professional equipment delivered and installed in under 12 hours.</p>
                <Link href="/appointment" className="btn-primary">
                  Start Browsing <ShoppingBag size={22} />
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <img 
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80" 
                  alt="Medical Equipment Hero"
                  style={{ width: '100%', borderRadius: '48px', border: '12px solid #fff', boxShadow: '0 40px 100px rgba(0,0,0,0.1)' }} 
                />
              </div>
            </div>
          </section>

          <section className="brand-board">
            <div className="brand-container">
              <div className="brand-flex">
                <span className="brand-label">Authorized Supplier for leading manufacturers</span>
                {partners.map((p, i) => (
                  <div key={i} className="brand-logo-item">
                    <img src={p.logo} alt={p.name} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bento-section">
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '56px', letterSpacing: '-0.02em' }}>Essential Care</h2>
              <p style={{ color: '#64748B', fontSize: '18px', marginTop: '10px' }}>Select a category to view available units for rent or purchase.</p>
            </div>
            
            <div className="bento-grid">
              {equipmentCategories.map((cat, i) => (
                <div key={i} className="bento-card">
                  <img src={cat.img} className="card-img" alt={cat.title} />
                  <div className="card-content">
                    <h3 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px' }}>{cat.title}</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                      {cat.items.map((item, j) => (
                        <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', color: '#475569', fontWeight: 500 }}>
                          <CheckCircle2 size={18} color="#2563EB" /> {item}
                        </li>
                      ))}
                    </ul>
                    <Link href="/appointment" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#2563EB', fontWeight: 700, textDecoration: 'none', fontSize: '16px' }}>
                      Request Setup <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="stats-dark">
            <div className="stats-grid">
              {stats.map((s, i) => (
                <div key={i} className="stat-item">
                  <span className="stat-val">{s.value}</span>
                  <span className="stat-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </section>

          <Newsletter />
        </div>
      </>
    </PageShell>
  );
}