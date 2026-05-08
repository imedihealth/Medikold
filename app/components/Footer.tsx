"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Medikold", href: "/about" },
  { label: "Jodhpur Services", href: "/jodhpur" },
  { label: "Home Nursing Jodhpur", href: "/jodhpur/home-nursing-services" },
  { label: "Doctor at Home", href: "/jodhpur/doctor-at-home" },
  { label: "Online Pharmacy", href: "/jodhpur/online-pharmacy" },
  { label: "Medical Equipment", href: "/medical-equipment" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const supportLinks = [
  { label: "Medicine Delivery", href: "/jodhpur/medicine-delivery-jodhpur" },
  { label: "Lab Tests at Home", href: "/jodhpur/lab-tests-jodhpur" },
  { label: "Blood Test Jodhpur", href: "/jodhpur/blood-test-jodhpur" },
  { label: "ECG at Home", href: "/jodhpur/ecg-at-home" },
  { label: "Physiotherapy", href: "/jodhpur/physiotherapy-jodhpur" },
  { label: "Burn Care", href: "/burn-care" },
  { label: "Stroke Care", href: "/stroke-paralysis-care" },
  { label: "Dressing at Home", href: "/dressing-at-home" },
  { label: "Cancer Care Guide", href: "/cancer-care-at-home-what-to-ask-your-doctor" },
  { label: "Knee Replacement Care", href: "/post-knee-replacement-care" },
  { label: "Injection at Home", href: "/injection-at-home" },
  { label: "Urostomy Care", href: "/urostomy-care-at-home" },
  { label: "Injection Guide", href: "/why-should-you-get-injections-done-at-home" },
  { label: "Contact Us", href: "/contact" },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/PHARMACYJODHPUR/", icon: "f" },
  { label: "Twitter / X", href: "https://twitter.com/medikold", icon: "𝕏" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/medikold/", icon: "in" },
  { label: "Instagram", href: "https://www.instagram.com/medikold_diagnosticcentre/", icon: "IG" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mkf-footer {
          font-family: 'DM Sans', sans-serif;
        }

        /* ── MAIN FOOTER ── */
        .mkf-main {
          background: #111118;
          padding: clamp(56px, 8vw, 100px) clamp(20px, 5vw, 60px);
          position: relative; overflow: hidden;
        }
        /* subtle dot grid on dark */
        .mkf-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }
        .mkf-inner {
          max-width: 1100px; margin: 0 auto;
          position: relative; z-index: 1;
        }

        /* Grid */
        .mkf-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 56px);
        }
        @media (min-width: 640px) {
          .mkf-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .mkf-grid { grid-template-columns: 2fr 1fr 1fr 1.5fr; }
        }

        /* ── COL 1: brand ── */
        .mkf-brand-logo {
          display: inline-flex; align-items: center; gap: 10px;
          text-decoration: none; margin-bottom: 20px;
        }
        .mkf-logo-mark {
          width: 40px; height: 40px; border-radius: 12px;
          background: #4B55FB;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; font-weight: 900; color: white;
          font-family: 'DM Sans', sans-serif;
          flex-shrink: 0;
        }
        .mkf-logo-text {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 22px; color: white; font-weight: 400;
          letter-spacing: -0.01em;
        }
        .mkf-brand-desc {
          font-size: 14px; color: rgba(255,255,255,0.45);
          line-height: 1.75; margin: 0 0 24px;
          max-width: 280px;
        }

        /* Opening hours */
        .mkf-hours {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 16px 18px;
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 24px;
        }
        .mkf-hours-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(75,85,251,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; flex-shrink: 0;
        }
        .mkf-hours-title {
          font-size: 13px; font-weight: 700; color: white;
          margin: 0 0 2px;
        }
        .mkf-hours-text {
          font-size: 12px; color: rgba(255,255,255,0.45);
          margin: 0; line-height: 1.5;
        }

        /* Image strip */
        .mkf-img-strip {
          display: flex; gap: 8px;
        }
        .mkf-img-strip-item {
          width: 52px; height: 52px; border-radius: 12px;
          overflow: hidden; flex-shrink: 0;
          border: 2px solid rgba(255,255,255,0.08);
          transition: transform 0.2s, border-color 0.2s;
          cursor: pointer;
        }
        .mkf-img-strip-item:hover {
          transform: scale(1.08);
          border-color: #4B55FB;
        }
        .mkf-img-strip-item img {
          width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block;
        }

        /* ── COL 2 & 3: nav links ── */
        .mkf-col-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 18px; color: white; font-weight: 400;
          margin: 0 0 20px; letter-spacing: -0.01em;
          position: relative; padding-bottom: 14px;
        }
        .mkf-col-title::after {
          content: '';
          position: absolute; bottom: 0; left: 0;
          width: 28px; height: 2px;
          background: #4B55FB; border-radius: 2px;
        }
        .mkf-links {
          list-style: none; margin: 0; padding: 0;
          display: flex; flex-direction: column; gap: 10px;
        }
        .mkf-links li a {
          font-size: 14px; font-weight: 500;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          transition: color 0.18s, padding-left 0.18s;
          display: inline-flex; align-items: center; gap: 6px;
        }
        .mkf-links li a:hover {
          color: white;
          padding-left: 4px;
        }
        .mkf-link-dot {
          width: 4px; height: 4px; border-radius: 50%;
          background: #4B55FB; flex-shrink: 0;
          opacity: 0;
          transition: opacity 0.18s;
        }
        .mkf-links li a:hover .mkf-link-dot { opacity: 1; }

        /* ── COL 4: contact ── */
        .mkf-contact-items {
          display: flex; flex-direction: column; gap: 14px;
          margin-bottom: 24px;
        }
        .mkf-contact-row {
          display: flex; align-items: flex-start; gap: 12px;
        }
        .mkf-contact-icon {
          width: 34px; height: 34px; border-radius: 10px;
          background: rgba(75,85,251,0.15);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; flex-shrink: 0; margin-top: 1px;
        }
        .mkf-contact-link {
          font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: color 0.18s; line-height: 1.5;
        }
        .mkf-contact-link:hover { color: white; }

        /* Socials */
        .mkf-socials {
          display: flex; gap: 8px; flex-wrap: wrap;
        }
        .mkf-social {
          width: 38px; height: 38px; border-radius: 50%;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: background 0.18s, color 0.18s, border-color 0.18s, transform 0.18s;
        }
        .mkf-social:hover {
          background: #4B55FB; color: white;
          border-color: #4B55FB; transform: scale(1.1);
        }

        /* ── DIVIDER ── */
        .mkf-divider {
          height: 1px;
          background: rgba(255,255,255,0.07);
          margin: clamp(36px, 5vw, 56px) 0 clamp(20px, 3vw, 32px);
        }

        /* Bottom row */
        .mkf-bottom {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .mkf-copyright {
          font-size: 13px; color: rgba(255,255,255,0.35);
          font-weight: 500; margin: 0;
        }
        .mkf-copyright a {
          color: #818cf8; text-decoration: none;
          transition: color 0.18s;
        }
        .mkf-copyright a:hover { color: white; }

        /* Bottom links */
        .mkf-bottom-links {
          display: flex; gap: 20px;
        }
        .mkf-bottom-links a {
          font-size: 12px; color: rgba(255,255,255,0.3);
          text-decoration: none; font-weight: 500;
          transition: color 0.18s;
        }
        .mkf-bottom-links a:hover { color: rgba(255,255,255,0.7); }

        /* Accent bar at very top of footer */
        .mkf-accent-bar {
          height: 3px;
          background: linear-gradient(90deg, #4B55FB 0%, #FF6B54 50%, #16a34a 100%);
        }
      `}</style>

      <footer className="mkf-footer">
        {/* Accent bar */}
        <div className="mkf-accent-bar" />

        <div className="mkf-main">
          <div className="mkf-dotgrid" aria-hidden />
          <div className="mkf-inner">
            <div className="mkf-grid">

              {/* ── COL 1: Brand ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Link href="/" className="flex items-center gap-3 group flex-shrink-0 mb-5" style={{ textDecoration: 'none' }}>
                  {/* Logo Image Container */}
                  <div className="relative w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <img 
                      src="/medikold-2.png" 
                      alt="Medikold Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {/* Brand Name */}
                  <span className="text-[24px] font-bold tracking-tight text-white font-sans">
                    Medi<span className="text-[#4B55FB]">kold</span>
                  </span>
                </Link>
                <p className="mkf-brand-desc">
                  Medikold brings complete healthcare to your living room. We connect you with top-tier nursing, fast diagnostics, and expert doctor visits through our trusted partner network.
                </p>

                {/* Hours */}
                <div className="mkf-hours">
                  <div className="mkf-hours-icon">🕐</div>
                  <div>
                    <p className="mkf-hours-title">Available Hours</p>
                    <p className="mkf-hours-text">Monday – Sunday: 10:00 AM – 10:30 PM</p>
                  </div>
                </div>

                {/* Image strip */}
                <div className="mkf-img-strip">
                  {[
                    "/WhatsApp Image 2026-03-12 at 21.54.27.jpeg",
                    "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg",
                    "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg",
                    "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg",
                    "/WhatsApp Image 2026-03-12 at 21.54.40.jpeg",
                  ].map((src, i) => (
                    <div key={i} className="mkf-img-strip-item">
                      <img src={src} alt={`Gallery ${i + 1}`} />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* ── COL 2: Quick Links ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h4 className="mkf-col-title">Quick Links</h4>
                <ul className="mkf-links">
                  {quickLinks.map(({ label, href }) => (
                    <li key={label}>
                      <Link href={href}>
                        <span className="mkf-link-dot" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* ── COL 3: Support ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h4 className="mkf-col-title">Support</h4>
                <ul className="mkf-links">
                  {supportLinks.map(({ label, href }) => (
                    <li key={label}>
                      <Link href={href}>
                        <span className="mkf-link-dot" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* ── COL 4: Contact ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h4 className="mkf-col-title">Contact Info</h4>
                <div className="mkf-contact-items">
                  <div className="mkf-contact-row">
                    <div className="mkf-contact-icon">📍</div>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=26.283535,72.9918069"
                      target="_blank"
                      rel="noreferrer"
                      className="mkf-contact-link"
                    >
                      A-46A, U.I.T Colony, Pratap Nagar,<br />Jodhpur, Rajasthan 342003
                    </a>
                  </div>
                  <div className="mkf-contact-row">
                    <div className="mkf-contact-icon">✉️</div>
                    <a href="mailto:contact@medikold.com" className="mkf-contact-link">
                      contact@medikold.com
                    </a>
                  </div>
                  <div className="mkf-contact-row">
                    <div className="mkf-contact-icon">📞</div>
                    <a href="tel:+919116146665" className="mkf-contact-link">
                      +91 91161 46665
                    </a>
                  </div>
                </div>

                <div className="mkf-socials">
                  {socials.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="mkf-social"
                      aria-label={label}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </motion.div>

            </div>

            {/* Divider */}
            <div className="mkf-divider" />

            {/* Bottom row */}
            <div className="mkf-bottom">
              <p className="mkf-copyright">
                © {new Date().getFullYear()} <Link href="/">Medikold</Link>. All rights reserved.
              </p>
              <div className="mkf-bottom-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Return & Refund</a>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}
