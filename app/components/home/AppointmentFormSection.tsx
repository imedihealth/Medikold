"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FORM_TURNSTILE_ACTIONS, submitLead } from "@/lib/leads";
import TurnstileWidget from "../TurnstileWidget";

const IMAGES = [
  "/WhatsApp Image 2026-03-12 at 21.54.27.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.28.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.31.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.36.jpeg",
  "/WhatsApp Image 2026-03-12 at 21.54.40.jpeg",
];

export default function AppointmentFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [captchaNotice, setCaptchaNotice] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "",
    service: "", doctor: "", message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      setCaptchaNotice(true);
      return;
    }
    setCaptchaNotice(false);
    setSubmitError(false);
    setIsSubmitting(true);
    try {
      const saved = await submitLead("Home Appointment Request", form, turnstileToken);
      setSubmitted(saved);
      setSubmitError(!saved);
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    }
  };

  return (
    <>
      <style>{`
        .mka2-section {
          background: #F5F3EE;
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }
        .mka2-dotgrid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, #c8c5ba 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.28; pointer-events: none; z-index: 0;
        }

        /* ── LAYOUT ── */
        .mka2-grid {
          display: grid;
          grid-template-columns: 1fr;
          min-height: 100vh;
          position: relative; z-index: 1;
        }
        @media (min-width: 900px) {
          .mka2-grid { grid-template-columns: 1fr 1fr; }
        }

        /* ── LEFT: image collage ── */
        .mka2-img-col {
          position: relative;
          min-height: 380px;
          overflow: hidden;
        }
        @media (min-width: 900px) {
          .mka2-img-col { min-height: unset; }
        }

        /* Full-bleed background image */
        .mka2-bg-img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover; display: block;
        }

        /* Dark scrim */
        .mka2-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(10,10,20,0.55) 0%, rgba(10,10,20,0.2) 100%);
          pointer-events: none;
        }

        /* Floating thumbnail grid */
        .mka2-thumbs {
          position: absolute;
          bottom: clamp(20px, 5%, 36px);
          left: clamp(20px, 5%, 36px);
          display: grid;
          grid-template-columns: repeat(2, 80px);
          gap: 8px;
        }
        @media (min-width: 640px) {
          .mka2-thumbs {
            grid-template-columns: repeat(2, 96px);
          }
        }
        .mka2-thumb {
          width: 80px; height: 80px;
          border-radius: 14px; overflow: hidden;
          border: 3px solid white;
          box-shadow: 0 8px 24px rgba(0,0,0,0.18);
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        @media (min-width: 640px) {
          .mka2-thumb { width: 96px; height: 96px; }
        }
        .mka2-thumb:hover { transform: scale(1.06); box-shadow: 0 12px 32px rgba(0,0,0,0.24); }
        .mka2-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* Floating info badge */
        .mka2-badge {
          position: absolute;
          top: clamp(20px, 5%, 36px);
          left: clamp(20px, 5%, 36px);
          background: white;
          border-radius: 16px;
          padding: 12px 18px;
          box-shadow: 0 8px 28px rgba(0,0,0,0.14);
          display: flex; align-items: center; gap: 10px;
        }
        .mka2-badge-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: #ECEEFF;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
        }

        /* ── RIGHT: form ── */
        .mka2-form-col {
          padding: clamp(40px, 7vw, 80px) clamp(20px, 5vw, 60px);
          display: flex; align-items: center; justify-content: center;
        }
        .mka2-form-wrap {
          width: 100%;
          max-width: 520px;
        }

        .mka2-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ECEEFF; color: #4B55FB;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.05em; padding: 5px 14px;
          border-radius: 100px; margin-bottom: 16px;
          border: 1px solid #D4D8FF;
        }
        .mka2-title {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(30px, 4vw, 48px);
          color: #111118; line-height: 0.94;
          letter-spacing: -0.02em; font-weight: 400;
          margin: 0 0 8px;
        }
        .mka2-title em { color: #4B55FB; font-style: italic; }
        .mka2-subtitle {
          font-size: clamp(13px, 1vw, 15px);
          color: #6B6B7B; margin: 0 0 28px; line-height: 1.65;
        }

        /* Form card */
        .mka2-card {
          background: white;
          border-radius: 24px;
          padding: clamp(24px, 3vw, 36px);
          border: 1px solid #EEEEF5;
          box-shadow: 0 8px 32px rgba(0,0,0,0.06);
        }

        /* Input / select / textarea */
        .mka2-field {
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
        .mka2-field:focus {
          border-color: #4B55FB;
          box-shadow: 0 0 0 3px rgba(75,85,251,0.10);
          background: white;
        }
        .mka2-field::placeholder { color: #AAAABB; }
        textarea.mka2-field {
          height: 110px;
          padding: 14px 16px;
          resize: none;
        }

        /* Select wrapper for custom arrow */
        .mka2-select-wrap {
          position: relative;
        }
        .mka2-select-wrap::after {
          content: "▾";
          position: absolute; right: 14px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; font-size: 12px; color: #AAAABB;
        }

        /* Grid */
        .mka2-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }
        @media (min-width: 480px) {
          .mka2-form-grid { grid-template-columns: 1fr 1fr; }
        }
        .mka2-full { grid-column: 1 / -1; }

        /* Submit */
        .mka2-submit {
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
        .mka2-submit:hover {
          transform: scale(1.02);
          box-shadow: 0 12px 32px rgba(75,85,251,0.36);
        }

        /* Success */
        .mka2-success {
          text-align: center;
          padding: 40px 20px;
        }
        .mka2-success-icon {
          width: 64px; height: 64px; border-radius: 50%;
          background: #DCFCE7; margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px;
        }
      `}</style>

      <section className="mka2-section">
        <div className="mka2-dotgrid" aria-hidden />
        <div className="mka2-grid">

          {/* ── LEFT: image collage ── */}
          <div className="mka2-img-col">
            {/* BG image */}
            <img
              className="mka2-bg-img"
              src={IMAGES[0]}
              alt="Medikold care"
              onError={e => { e.currentTarget.style.background = "#4B55FB22"; }}
            />
            <div className="mka2-scrim" />


            {/* Thumbnail grid — bottom left */}
            <div className="mka2-thumbs">
              {IMAGES.slice(1).map((src, i) => (
                <motion.div
                  key={i}
                  className="mka2-thumb"
                  initial={false}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                >
                  <img src={src} alt={`Medikold ${i + 2}`} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: form ── */}
          <div className="mka2-form-col">
            <motion.div
              className="mka2-form-wrap"
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mka2-eyebrow">
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4B55FB", display: "inline-block" }} />
                Fast & Secure Booking
              </div>
              <h2 className="mka2-title">
                Get Doorstep Healthcare,<br /><em>right now</em>
              </h2>
              <p className="mka2-subtitle">
                Fill in the form to experience fast booking, private & secure service, and complete healthcare right at your door.
              </p>

              <div className="mka2-card">
                {submitError && <p role="alert" style={{ color: "#b42318", fontSize: 14, padding: 16 }}>We could not save your request. Please try again or call us.</p>}
                {submitted ? (
                  <div className="mka2-success">
                    <div className="mka2-success-icon">✓</div>
                    <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", color: "#111118", margin: "0 0 8px", fontWeight: 400 }}>
                      Request received
                    </h3>
                    <p style={{ fontSize: "14px", color: "#6B6B7B", margin: "0 0 20px" }}>
                      We'll confirm your enquiry shortly. Our team will contact you about your request.
                    </p>
                    <button
                      className="mka2-submit"
                      style={{ maxWidth: "200px" }}
                      onClick={() => setSubmitted(false)}
                    >
                      Book Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mka2-form-grid">
                      <div>
                        <input
                          className="mka2-field"
                          type="text"
                          placeholder="Full Name *"
                          value={form.name}
                          onChange={set("name")}
                          required
                        />
                      </div>
                      <div>
                        <input
                          className="mka2-field"
                          type="email"
                          placeholder="Email Address *"
                          value={form.email}
                          onChange={set("email")}
                          required
                        />
                      </div>
                      <div>
                        <input
                          className="mka2-field"
                          type="tel"
                          placeholder="Phone Number"
                          value={form.phone}
                          onChange={set("phone")}
                        />
                      </div>
                      <div>
                        <input
                          className="mka2-field"
                          type="date"
                          value={form.date}
                          onChange={set("date")}
                        />
                      </div>
                      <div className="mka2-select-wrap">
                        <select
                          className="mka2-field"
                          value={form.service}
                          onChange={set("service")}
                        >
                          <option value="">Select Service</option>
                          <option>Injections at home</option>
                          <option>Dressing at home</option>
                          <option>Post OP dressing at home</option>
                          <option>Wound care</option>
                          <option>Fracture care</option>
                          <option>Stroke/ Paralysis care</option>
                          <option>Cardiac care</option>
                          <option>Cancer/ oncology care</option>
                          <option>Ryles tube feeding care</option>
                          <option>Eye care</option>
                          <option>Burn care</option>
                          <option>Post transplant care</option>
                          <option>Urinary catheter care, changing, new placement</option>
                          <option>Post knee replacement care</option>
                          <option>Colostomy care</option>
                          <option>Urostomy care</option>
                          <option>Diabetic care</option>
                        </select>
                      </div>
                      <div className="mka2-full">
                        <textarea
                          className="mka2-field"
                          placeholder="Your message (optional)"
                          value={form.message}
                          onChange={set("message")}
                        />
                      </div>
                      <div className="mka2-full">
                        <TurnstileWidget
                          action={FORM_TURNSTILE_ACTIONS["Home Appointment Request"]}
                          onToken={(token) => {
                            setTurnstileToken(token);
                            if (token) setCaptchaNotice(false);
                          }}
                          resetKey={turnstileResetKey}
                          theme="light"
                          size="flexible"
                        />
                        {captchaNotice && (
                          <p role="alert" style={{ color: "#b42318", fontSize: 13, marginTop: 6, marginBottom: 0 }}>
                            Please complete the human verification before sending.
                          </p>
                        )}
                      </div>
                      <div className="mka2-full">
                        <button className="mka2-submit" type="submit" disabled={isSubmitting || !turnstileToken} style={{ opacity: isSubmitting || !turnstileToken ? 0.65 : 1 }}>
                          {isSubmitting ? "Sending…" : "Send Enquiry →"}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Trust strip */}
              <div style={{
                display: "flex", alignItems: "center", gap: "16px",
                marginTop: "16px", flexWrap: "wrap", justifyContent: "center",
              }}>
                {[
                  { icon: "⚡", text: "15 min enquiry response" },
                  { icon: "🔒", text: "Private & secure" },
                  { icon: "✓", text: "Service guidance" },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ fontSize: "13px" }}>{icon}</span>
                    <span style={{ fontSize: "11px", color: "#9090A8", fontWeight: 500 }}>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}
