"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

const ACCENT = "#4B55FB";

const infoCards = [
    {
        icon: "fa-light fa-location-dot",
        label: "Our Location",
        lines: ["A-46A, U.I.T Colony, Pratap Nagar", "Jodhpur, Rajasthan 342003"],
        href: "https://maps.google.com",
        bg: "#ECEEFF",
        border: "#D4D8FF",
        iconColor: ACCENT,
    },
    {
        icon: "fa-light fa-envelope",
        label: "Email Support",
        lines: ["contact@medikold.com", "support@medikold.com"],
        href: "mailto:contact@medikold.com",
        bg: "#EEFAF4",
        border: "#C8E8D8",
        iconColor: "#0f9f63",
    },
    {
        icon: "fa-light fa-phone",
        label: "Call Us Anytime",
        lines: ["+91 88168 64694", "+91 99990 00111"],
        href: "tel:+918816864694",
        bg: "#F5F2FF",
        border: "#E0D8FF",
        iconColor: "#7C3AED",
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "", email: "", phone: "", date: "",
        service: "", doctor: "", message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const set = (k: keyof typeof form) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
            setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <PageShell>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');

        .mkc-section {
          font-family: 'DM Sans', sans-serif;
          background: #F5F3EE;
          padding: clamp(72px, 10vw, 120px) clamp(20px, 5vw, 40px);
          position: relative;
        }
        .mkc-wrap {
          max-width: 1160px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .mkc-header {
          text-align: center;
          margin-bottom: clamp(48px, 7vw, 72px);
        }
        .mkc-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 16px;
          border-radius: 100px; margin-bottom: 20px;
          border: 1px solid #D4D8FF;
        }
        .mkc-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #4B55FB; display: inline-block; flex-shrink: 0;
        }
        .mkc-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(36px, 5vw, 58px);
          color: #111118; line-height: 0.96;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 18px;
        }
        .mkc-title em { color: #4B55FB; font-style: italic; }
        .mkc-subtitle {
          font-size: clamp(15px, 1.2vw, 17px);
          color: #6B6B7B; line-height: 1.75;
          margin: 0 auto; max-width: 560px;
        }

        /* ── Info cards ── */
        .mkc-cards {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: clamp(48px, 7vw, 72px);
        }
        @media (min-width: 640px) {
          .mkc-cards { grid-template-columns: repeat(3, 1fr); }
        }
        .mkc-card {
          background: white;
          border-radius: 20px;
          border: 1px solid #EEEEF5;
          padding: clamp(28px, 3.5vw, 40px) clamp(24px, 3vw, 36px);
          text-align: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: transform 0.22s, box-shadow 0.22s;
          display: flex; flex-direction: column; align-items: center;
        }
        .mkc-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.10);
        }
        .mkc-card-icon {
          width: 68px; height: 68px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px;
          margin-bottom: 20px;
          border-width: 1px; border-style: solid;
          transition: background 0.22s;
        }
        .mkc-card-label {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(18px, 1.6vw, 22px);
          color: #111118; font-weight: 400;
          margin: 0 0 10px;
        }
        .mkc-card-line {
          font-size: 14px; color: #6B6B7B; line-height: 1.6;
          margin: 0; text-decoration: none;
          display: block;
          transition: color 0.18s;
        }
        a.mkc-card-line:hover { color: #4B55FB; }

        /* ── Map + Form ── */
        .mkc-bottom {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 900px) {
          .mkc-bottom { grid-template-columns: 1fr 1fr; gap: 36px; }
        }

        /* Map */
        .mkc-map-wrap {
          background: white;
          border-radius: 24px;
          border: 1px solid #EEEEF5;
          overflow: hidden;
          position: relative;
          min-height: 420px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.06);
        }
        .mkc-map-wrap iframe {
          width: 100%; height: 100%;
          border: none; display: block;
          min-height: 420px;
        }
        .mkc-map-badge {
          position: absolute;
          bottom: 20px; left: 20px; right: 20px;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(8px);
          border-radius: 14px;
          padding: 14px 18px;
          box-shadow: 0 8px 28px rgba(0,0,0,0.10);
        }
        .mkc-map-badge-label {
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: #4B55FB;
          margin: 0 0 3px;
        }
        .mkc-map-badge-value {
          font-size: 14px; color: #2c3040; margin: 0; font-weight: 500;
        }

        /* Form card */
        .mkc-form-wrap {
          background: white;
          border-radius: 24px;
          border: 1px solid #EEEEF5;
          padding: clamp(28px, 4vw, 44px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.06);
        }
        .mkc-form-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(26px, 2.8vw, 36px);
          color: #111118; font-weight: 400;
          line-height: 1.05; margin: 0 0 8px;
        }
        .mkc-form-sub {
          font-size: 14px; color: #6B6B7B; line-height: 1.65;
          margin: 0 0 28px;
        }
        .mkc-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }
        @media (min-width: 480px) {
          .mkc-form-grid { grid-template-columns: 1fr 1fr; }
        }
        .mkc-full { grid-column: 1 / -1; }

        .mkc-field {
          width: 100%;
          height: 52px;
          padding: 0 16px;
          border-radius: 12px;
          border: 1.5px solid #EAEAF0;
          background: #F9F9FC;
          font-size: 14px;
          color: #111118;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.18s, box-shadow 0.18s;
          box-sizing: border-box;
          appearance: none;
        }
        .mkc-field:focus {
          border-color: #4B55FB;
          box-shadow: 0 0 0 3px rgba(75,85,251,0.10);
          background: white;
        }
        .mkc-field::placeholder { color: #AAAABB; }
        textarea.mkc-field {
          height: 120px;
          padding: 14px 16px;
          resize: none;
        }
        .mkc-select-wrap { position: relative; }
        .mkc-select-wrap::after {
          content: "▾";
          position: absolute; right: 14px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; font-size: 12px; color: #AAAABB;
        }
        .mkc-submit {
          width: 100%; height: 52px;
          background: #4B55FB; color: white;
          border-radius: 100px; border: none;
          font-weight: 700; font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(75,85,251,0.28);
          transition: transform 0.15s, box-shadow 0.15s;
          letter-spacing: 0.01em;
        }
        .mkc-submit:hover {
          transform: scale(1.02);
          box-shadow: 0 12px 32px rgba(75,85,251,0.36);
        }

        /* Success */
        .mkc-success {
          text-align: center; padding: 40px 20px;
        }
        .mkc-success-icon {
          width: 64px; height: 64px; border-radius: 50%;
          background: #DCFCE7; margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; color: #16a34a;
        }

        /* Trust strip */
        .mkc-trust {
          display: flex; align-items: center; gap: 20px;
          margin-top: 16px; flex-wrap: wrap; justify-content: center;
        }
        .mkc-trust-item {
          display: flex; align-items: center; gap: 5px;
          font-size: 12px; color: #9090A8; font-weight: 500;
        }

        /* Brand strip */
        .mkc-brands {
          padding: clamp(40px, 6vw, 72px) clamp(20px, 5vw, 40px);
          border-top: 1px solid #E8E6E0;
        }
        .mkc-brands-inner {
          max-width: 1160px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: clamp(24px, 4vw, 48px);
          opacity: 0.55;
          filter: grayscale(1);
          transition: opacity 0.3s, filter 0.3s;
        }
        .mkc-brands-inner:hover { opacity: 0.9; filter: grayscale(0); }
      `}</style>

            <main>
                <Breadcrumb
                    title="Contact"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Contact" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1920&auto=format&fit=crop"
                />

                {/* ── Main contact section ── */}
                <section className="mkc-section">
                    <div className="mkc-wrap">

                        {/* Header */}
                        <motion.div
                            className="mkc-header"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="mkc-eyebrow">
                                <span className="mkc-eyebrow-dot" />
                                Get in touch
                            </div>
                            <h1 className="mkc-title">
                                Contact our <em>care team</em>
                            </h1>
                            <p className="mkc-subtitle">
                                Tell us what support you need and we will help you choose the right service, specialist, and start date for care at home.
                            </p>
                        </motion.div>

                        {/* Info cards */}
                        <div className="mkc-cards">
                            {infoCards.map((card, i) => (
                                <motion.div
                                    key={i}
                                    className="mkc-card"
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <div
                                        className="mkc-card-icon"
                                        style={{ background: card.bg, borderColor: card.border, color: card.iconColor }}
                                    >
                                        <i className={card.icon}></i>
                                    </div>
                                    <h3 className="mkc-card-label">{card.label}</h3>
                                    {card.lines.map((line, j) => (
                                        <a key={j} href={card.href} className="mkc-card-line">{line}</a>
                                    ))}
                                </motion.div>
                            ))}
                        </div>

                        {/* Map + Form */}
                        <div className="mkc-bottom">

                            {/* Map */}
                            <motion.div
                                className="mkc-map-wrap"
                                initial={{ opacity: 0, x: -24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2680.3749194820252!2d72.99144760319729!3d26.28330516227412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418e800c3a5efd%3A0xeccef2724e214890!2sMEDIKOLD%20-%20Home%20Care%20Jodhpur!5e0!3m2!1sen!2sin!4v1773575513679!5m2!1sen!2sin"
                                    loading="lazy"
                                    allowFullScreen
                                    title="Medikold location map"
                                />
                                <div className="mkc-map-badge">
                                    <p className="mkc-map-badge-label">Office hours</p>
                                    <p className="mkc-map-badge-value">Monday – Sunday &nbsp;·&nbsp; 8:00 AM – 9:00 PM</p>
                                </div>
                            </motion.div>

                            {/* Form */}
                            <motion.div
                                className="mkc-form-wrap"
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {submitted ? (
                                    <div className="mkc-success">
                                        <div className="mkc-success-icon">✓</div>
                                        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", color: "#111118", margin: "0 0 10px", fontWeight: 400 }}>
                                            Request Sent!
                                        </h3>
                                        <p style={{ fontSize: "14px", color: "#6B6B7B", margin: "0 0 24px" }}>
                                            Our team will call you back shortly to confirm your consultation.
                                        </p>
                                        <button
                                            className="mkc-submit"
                                            style={{ maxWidth: "200px", margin: "0 auto", display: "block" }}
                                            onClick={() => setSubmitted(false)}
                                        >
                                            Send Another
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="mkc-eyebrow" style={{ marginBottom: "14px" }}>
                                            <span className="mkc-eyebrow-dot" />
                                            Quick request
                                        </div>
                                        <h2 className="mkc-form-title">Book an appointment</h2>
                                        <p className="mkc-form-sub">
                                            Share your details and our team will call you back shortly to confirm your consultation.
                                        </p>
                                        <form onSubmit={handleSubmit}>
                                            <div className="mkc-form-grid">
                                                <div>
                                                    <input className="mkc-field" type="text" placeholder="Full Name *" value={form.name} onChange={set("name")} required />
                                                </div>
                                                <div>
                                                    <input className="mkc-field" type="email" placeholder="Email Address *" value={form.email} onChange={set("email")} required />
                                                </div>
                                                <div>
                                                    <input className="mkc-field" type="tel" placeholder="Phone Number" value={form.phone} onChange={set("phone")} />
                                                </div>
                                                <div>
                                                    <input className="mkc-field" type="date" value={form.date} onChange={set("date")} />
                                                </div>
                                                <div className="mkc-select-wrap">
                                                    <select className="mkc-field" value={form.service} onChange={set("service")}>
                                                        <option value="">Select Service</option>
                                                        <option>General Consultation</option>
                                                        <option>Home Care Nursing</option>
                                                        <option>Specialist Visit</option>
                                                        <option>Lab and Diagnostics</option>
                                                        <option>Pharmacy Support</option>
                                                    </select>
                                                </div>
                                                <div className="mkc-select-wrap">
                                                    <select className="mkc-field" value={form.doctor} onChange={set("doctor")}>
                                                        <option value="">Choose Specialist</option>
                                                        <option>Dr. Raina Sharma – Internal Medicine</option>
                                                        <option>Dr. Arjun Mehta – Cardiology</option>
                                                        <option>Dr. Kavya Iyer – Pediatrics</option>
                                                        <option>Dr. Harpreet Singh – Orthopedics</option>
                                                    </select>
                                                </div>
                                                <div className="mkc-full">
                                                    <textarea className="mkc-field" placeholder="Tell us about your requirement" value={form.message} onChange={set("message")} />
                                                </div>
                                                <div className="mkc-full">
                                                    <button className="mkc-submit" type="submit">
                                                        Book Consultation →
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                        <div className="mkc-trust">
                                            {[
                                                { icon: "⚡", text: "15 min response" },
                                                { icon: "🔒", text: "Private & secure" },
                                                { icon: "✓", text: "Free consultation" },
                                            ].map(({ icon, text }) => (
                                                <div key={text} className="mkc-trust-item">
                                                    <span style={{ fontSize: "13px" }}>{icon}</span>
                                                    <span>{text}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </motion.div>

                        </div>
                    </div>
                </section>

                {/* Brand strip */}
                <div className="mkc-brands">
                    <div className="mkc-brands-inner">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <img key={n} src={`/assets/imgs/brand/brand-0${n}.png`} alt="" style={{ maxWidth: "110px" }} />
                        ))}
                    </div>
                </div>

                <Newsletter />
            </main>
        </PageShell>
    );
}
