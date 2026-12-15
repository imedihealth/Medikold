"use client";

import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import { useState } from "react";
import { motion } from "framer-motion";
import { FORM_TURNSTILE_ACTIONS, submitLead } from "@/lib/leads";
import TurnstileWidget from "../components/TurnstileWidget";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import { generateBreadcrumbSchema, type LDJsonSchema } from "@/lib/schema";

const drugTypes = [
  { icon: "🌡", title: "Fever & Pain Relief", examples: "Paracetamol, Ibuprofen, Aspirin, Naproxen", rx: false },
  { icon: "💊", title: "Vitamins & Supplements", examples: "Vitamin D3, B12, C, Omega-3, Multivitamins, Iron", rx: false },
  { icon: "🩸", title: "Diabetes Management", examples: "Metformin, Glimepiride, Insulin, Glucometers", rx: true },
  { icon: "❤️", title: "Cardiac & Blood Pressure", examples: "Atorvastatin, Amlodipine, Losartan, Ecosprin", rx: true },
  { icon: "🦠", title: "Antibiotics", examples: "Amoxicillin, Azithromycin, Ciprofloxacin, Doxycycline", rx: true },
  { icon: "🫁", title: "Respiratory", examples: "Salbutamol, Montelukast, Budesonide, Cetirizine", rx: false },
  { icon: "🧴", title: "Skin & Topicals", examples: "Clotrimazole, Betamethasone, Mupirocin, Tacrolimus", rx: false },
  { icon: "🧠", title: "Neurological", examples: "Pregabalin, Gabapentin, Escitalopram, Sertraline", rx: true },
  { icon: "🦴", title: "Orthopaedic & Bone", examples: "Calcium, Diclofenac, Methocarbamol, Colchicine", rx: false },
  { icon: "👁️", title: "Eye & ENT", examples: "Moxifloxacin drops, Otrivin, Luliconazole, Prednisolone", rx: false },
  { icon: "🍽️", title: "Digestive & GI", examples: "Pantoprazole, ORS, Domperidone, Ranitidine", rx: false },
  { icon: "🧒", title: "Paediatric", examples: "Paediatric syrups, sachets, suspensions, drops", rx: false },
];

const WHATSAPP = "919116146665";

export default function PharmacyPage() {
  const [form, setForm] = useState({
    name: "", phone: "", address: "",
    medicines: "", notes: "", rx: "no",
  });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const canSubmit = Boolean(form.name && form.phone && form.address && form.medicines && turnstileToken && !isSubmitting);

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitError(false);
    setIsSubmitting(true);
    const lines =
      `🏥 *Medicine Order — Medikold*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Phone:* ${form.phone}\n` +
      `*Address:* ${form.address}\n` +
      `*Medicines Required:* ${form.medicines}\n` +
      `*Has Prescription:* ${form.rx === "yes" ? "Yes ✅" : "No"}\n` +
      (form.notes ? `*Additional Notes:* ${form.notes}` : "");
    try {
      const saved = await submitLead("Pharmacy Order", {
        name: form.name,
        phone: form.phone,
        address: form.address,
        medicines: form.medicines,
        hasPrescription: form.rx === "yes" ? "Yes" : "No",
        notes: form.notes,
      }, turnstileToken);
      if (!saved) {
        setSubmitError(true);
        return;
      }
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines)}`;
      const opened = window.open(url, "_blank");
      if (opened) opened.opener = null;
      else window.location.assign(url);
      setSent(true);
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    }
  };

  const pageUrl = `${BUSINESS_URL}/pharmacy`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Online Pharmacy", url: pageUrl },
  ]);
  const pharmacyServiceSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Online Pharmacy & Medicine Delivery in Jodhpur",
    serviceType: "Online Pharmacy and Medicine Delivery",
    description:
      "Order prescription and OTC medicines online for home delivery across Jodhpur with availability and dispatch confirmed per order.",
    url: pageUrl,
    provider: {
      "@id": `${BUSINESS_URL}/#medicalbusiness`,
      "@type": "MedicalBusiness",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      telephone: BUSINESS_PHONE[0],
    },
    areaServed: {
      "@type": "City",
      name: "Jodhpur",
    },
  };

  return (
    <PageShell headerVariant="transparent">
      <main>
        <SchemaScript
          id="pharmacy-page-schema"
          schema={[breadcrumbSchema, pharmacyServiceSchema]}
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');

          :root {
            --ink: #0f0f13;
            --ink-2: #3d3d48;
            --ink-3: #7a7a88;
            --ink-4: #b4b4c0;
            --surface: #F7F5F0;
            --white: #ffffff;
            --border: #e4e2dc;
            --blue: #1e28b4;
          }

          .ph2-page {
            font-family: 'Outfit', sans-serif;
            background: var(--surface);
            color: var(--ink);
          }

          /* ── HERO ── */
          .ph2-hero {
            background: var(--ink);
            padding: clamp(110px, 13vw, 170px) clamp(24px, 6vw, 80px) clamp(56px, 7vw, 88px);
            position: relative; overflow: hidden;
          }
          .ph2-hero::before {
            content: '';
            position: absolute; inset: 0;
            background-image:
              linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
            background-size: 44px 44px;
            pointer-events: none;
          }
          .ph2-hero-inner {
            max-width: 1160px; margin: 0 auto;
            position: relative; z-index: 1;
            display: grid;
            grid-template-columns: 1fr auto;
            align-items: end; gap: 40px;
          }
          @media (max-width: 700px) { .ph2-hero-inner { grid-template-columns: 1fr; } }

          .ph2-hero-tag {
            font-size: 10px; font-weight: 500;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: rgba(255,255,255,0.38);
            display: flex; align-items: center; gap: 10px;
            margin-bottom: 22px;
          }
          .ph2-hero-tag::before {
            content: ''; width: 24px; height: 1px;
            background: rgba(255,255,255,0.22);
          }
          .ph2-hero-h1 {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(46px, 6vw, 86px);
            font-weight: 300; color: #fff;
            line-height: 0.91; letter-spacing: -0.025em;
            margin: 0;
          }
          .ph2-hero-h1 em { font-style: italic; color: rgba(255,255,255,0.42); }
          .ph2-hero-sub {
            font-size: 14px; font-weight: 300;
            color: rgba(255,255,255,0.5);
            margin: 18px 0 0; line-height: 1.8;
            max-width: 400px;
          }
          .ph2-hero-note {
            background: rgba(255,255,255,0.07);
            border: 1px solid rgba(255,255,255,0.13);
            border-radius: 14px; padding: 18px 22px;
            flex-shrink: 0; max-width: 220px;
          }
          @media (max-width: 700px) { .ph2-hero-note { max-width: 100%; } }
          .ph2-hero-note-val {
            font-family: 'Cormorant Garamond', serif;
            font-size: 42px; font-weight: 300; color: #fff;
            line-height: 1; letter-spacing: -0.02em;
          }
          .ph2-hero-note-val sup { font-size: 18px; color: rgba(255,255,255,0.5); }
          .ph2-hero-note-label {
            font-size: 11px; font-weight: 400;
            color: rgba(255,255,255,0.45); margin-top: 6px;
            letter-spacing: 0.04em; line-height: 1.5;
          }

          /* ── MAIN GRID ── */
          .ph2-main {
            max-width: 1160px; margin: 0 auto;
            padding: clamp(56px, 7vw, 96px) clamp(24px, 6vw, 80px);
            display: grid;
            grid-template-columns: 1fr 400px;
            gap: clamp(40px, 5vw, 72px);
            align-items: start;
          }
          @media (max-width: 960px) { .ph2-main { grid-template-columns: 1fr; } }

          /* ── LEFT: DRUG TYPES ── */
          .ph2-left {}

          .ph2-section-label {
            font-size: 10px; font-weight: 500;
            letter-spacing: 0.18em; text-transform: uppercase;
            color: var(--ink-3);
            display: flex; align-items: center; gap: 10px;
            margin-bottom: 20px;
          }
          .ph2-section-label::before {
            content: ''; width: 28px; height: 1px; background: var(--ink-4);
          }
          .ph2-section-h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(34px, 4vw, 52px); font-weight: 300;
            color: var(--ink); line-height: 0.95;
            letter-spacing: -0.02em; margin: 0 0 40px;
          }
          .ph2-section-h2 em { font-style: italic; color: var(--blue); }

          /* Drug type grid */
          .ph2-drug-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1px;
            background: var(--border);
            border: 1px solid var(--border);
            border-radius: 20px;
            overflow: hidden;
          }
          @media (max-width: 640px) { .ph2-drug-grid { grid-template-columns: repeat(2, 1fr); } }
          @media (max-width: 380px)  { .ph2-drug-grid { grid-template-columns: 1fr; } }

          .ph2-drug-cell {
            background: var(--white);
            padding: clamp(18px, 2vw, 26px) clamp(16px, 2vw, 24px);
            display: flex; flex-direction: column; gap: 8px;
            transition: background 0.22s;
            position: relative;
          }
          .ph2-drug-cell:hover { background: #fafaf8; }
          .ph2-drug-cell::before {
            content: '';
            position: absolute; top: 0; left: 0; right: 0; height: 2px;
            background: var(--ink); transform: scaleX(0);
            transform-origin: left;
            transition: transform 0.28s cubic-bezier(0.22,1,0.36,1);
          }
          .ph2-drug-cell:hover::before { transform: scaleX(1); }

          .ph2-drug-rx {
            position: absolute; top: 12px; right: 14px;
            font-size: 8.5px; font-weight: 600;
            letter-spacing: 0.1em; text-transform: uppercase;
            padding: 3px 8px; border-radius: 100px;
          }
          .ph2-drug-rx-yes { background: #fef3c7; color: #92400e; }
          .ph2-drug-rx-otc { background: #d1fae5; color: #065f46; }

          .ph2-drug-title {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(16px, 1.5vw, 19px); font-weight: 400;
            color: var(--ink); line-height: 1.1;
            letter-spacing: -0.01em; margin: 0; padding-right: 40px;
          }
          .ph2-drug-examples {
            font-size: 11.5px; font-weight: 300; color: var(--ink-3);
            line-height: 1.6; margin: 0;
          }

          /* Info bar below grid */
          .ph2-info-bar {
            margin-top: 16px;
            display: flex; align-items: center; gap: 10px;
            font-size: 12px; font-weight: 300; color: var(--ink-3);
            padding: 14px 18px;
            background: var(--white);
            border: 1px solid var(--border);
            border-radius: 12px;
          }
          .ph2-info-bar strong { color: var(--ink-2); font-weight: 500; }
          .ph2-info-dot {
            width: 6px; height: 6px; border-radius: 50%;
            background: var(--blue); flex-shrink: 0;
          }

          /* ── RIGHT: ORDER FORM ── */
          .ph2-form-wrap {
            background: var(--white);
            border: 1px solid var(--border);
            border-radius: 24px;
            overflow: hidden;
            position: sticky; top: 100px;
          }
          @media (max-width: 960px) { .ph2-form-wrap { position: static; } }

          .ph2-form-head {
            background: var(--ink);
            padding: 28px 28px 24px;
            position: relative; overflow: hidden;
          }
          .ph2-form-head::before {
            content: '';
            position: absolute; inset: 0;
            background-image:
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
            background-size: 32px 32px; pointer-events: none;
          }
          .ph2-form-head-tag {
            font-size: 9px; font-weight: 500;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: rgba(255,255,255,0.38);
            display: flex; align-items: center; gap: 8px;
            margin-bottom: 14px; position: relative;
          }
          .ph2-form-head-tag::before {
            content: ''; width: 20px; height: 1px;
            background: rgba(255,255,255,0.22);
          }
          .ph2-form-head-title {
            font-family: 'Cormorant Garamond', serif;
            font-size: 30px; font-weight: 300;
            color: #fff; line-height: 1.0;
            letter-spacing: -0.02em; margin: 0;
            position: relative;
          }
          .ph2-form-head-title em { font-style: italic; color: rgba(255,255,255,0.45); }
          .ph2-form-head-sub {
            font-size: 12px; font-weight: 300;
            color: rgba(255,255,255,0.45);
            margin: 8px 0 0; line-height: 1.65;
            position: relative;
          }

          .ph2-form-body { padding: 24px 28px 28px; }

          .ph2-field { margin-bottom: 12px; }
          .ph2-field-label {
            display: block; font-size: 10px; font-weight: 500;
            letter-spacing: 0.12em; text-transform: uppercase;
            color: var(--ink-4); margin-bottom: 7px;
          }
          .ph2-input {
            width: 100%; padding: 11px 14px;
            background: var(--surface); border: 1px solid var(--border);
            border-radius: 10px;
            font-family: 'Outfit', sans-serif;
            font-size: 13px; font-weight: 400; color: var(--ink);
            outline: none; box-sizing: border-box;
            transition: border-color 0.2s, background 0.2s;
          }
          .ph2-input::placeholder { color: var(--ink-4); }
          .ph2-input:focus { border-color: var(--ink); background: var(--white); }
          textarea.ph2-input { resize: none; height: 90px; }

          /* Radio group for prescription */
          .ph2-radio-group {
            display: grid; grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
          .ph2-radio-option {
            border: 1px solid var(--border);
            border-radius: 10px; padding: 10px 14px;
            cursor: pointer; transition: border-color 0.2s, background 0.2s;
            display: flex; align-items: center; gap: 9px;
          }
          .ph2-radio-option.selected {
            border-color: var(--ink); background: #f5f4f0;
          }
          .ph2-radio-dot {
            width: 14px; height: 14px; border-radius: 50%;
            border: 1.5px solid var(--ink-4); flex-shrink: 0;
            display: flex; align-items: center; justify-content: center;
            transition: border-color 0.2s;
          }
          .ph2-radio-option.selected .ph2-radio-dot {
            border-color: var(--ink);
          }
          .ph2-radio-dot-inner {
            width: 6px; height: 6px; border-radius: 50%;
            background: var(--ink); opacity: 0;
            transition: opacity 0.15s;
          }
          .ph2-radio-option.selected .ph2-radio-dot-inner { opacity: 1; }
          .ph2-radio-text { font-size: 12.5px; font-weight: 400; color: var(--ink-2); }

          /* Divider */
          .ph2-form-divider {
            height: 1px; background: var(--border); margin: 16px 0;
          }

          /* Bill summary */
          .ph2-bill {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 12px; padding: 14px 16px;
            margin-bottom: 16px;
          }
          .ph2-bill-row {
            display: flex; align-items: center;
            justify-content: space-between;
            font-size: 12px; font-weight: 300;
            color: var(--ink-3); margin-bottom: 8px;
          }
          .ph2-bill-row:last-child { margin-bottom: 0; }
          .ph2-bill-row strong {
            font-weight: 500; color: var(--ink);
            font-size: 13px;
          }
          .ph2-bill-free {
            font-size: 11px; font-weight: 500;
            color: #0f5e3a; background: #d1fae5;
            padding: 2px 8px; border-radius: 100px;
          }

          /* Submit */
          .ph2-submit {
            width: 100%; padding: 15px;
            background: #25D366; color: #fff;
            border: none; border-radius: 100px;
            font-family: 'Outfit', sans-serif;
            font-weight: 500; font-size: 12px;
            letter-spacing: 0.08em; text-transform: uppercase;
            cursor: pointer;
            display: flex; align-items: center;
            justify-content: center; gap: 10px;
            transition: background 0.2s, transform 0.15s;
          }
          .ph2-submit:hover:not(:disabled) { background: #1ebe5d; transform: scale(1.01); }
          .ph2-submit:disabled { opacity: 0.38; cursor: not-allowed; }

          /* Success state */
          .ph2-success {
            text-align: center; padding: 36px 20px;
            display: flex; flex-direction: column;
            align-items: center; gap: 12px;
          }
          .ph2-success-circle {
            width: 64px; height: 64px; border-radius: 50%;
            border: 2px solid #25D366;
            display: flex; align-items: center; justify-content: center;
          }
          .ph2-success-h {
            font-family: 'Cormorant Garamond', serif;
            font-size: 26px; font-weight: 300;
            color: var(--ink); margin: 0;
          }
          .ph2-success-p {
            font-size: 13px; font-weight: 300;
            color: var(--ink-3); margin: 0; line-height: 1.7;
            max-width: 260px;
          }
          .ph2-reset-btn {
            margin-top: 8px; padding: 11px 24px;
            background: var(--ink); color: #fff;
            border: none; border-radius: 100px;
            font-family: 'Outfit', sans-serif;
            font-size: 11px; font-weight: 500;
            letter-spacing: 0.08em; text-transform: uppercase;
            cursor: pointer; transition: background 0.2s;
          }
          .ph2-reset-btn:hover { background: var(--blue); }
        `}</style>

        <div className="ph2-page">

       <section className="ph2-hero relative w-full overflow-hidden flex items-center bg-slate-900">
  {/* Background Image Container */}
  <div className="absolute inset-0 z-0">
    <img 
      src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=2070&auto=format&fit=crop" 
      alt="Medicine Background"
      className="w-full h-full object-cover"
    />
    {/* Premium Overlay: Darker at top for better navigation visibility */}
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
  </div>

  <div 
    className="ph2-hero-inner relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12"
    style={{ 
      paddingTop: 'clamp(40px, 6vw, 80px)', 
      paddingBottom: 'clamp(60px, 10vw, 120px)' 
    }}
  >
    <div className="max-w-2xl">
      <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[11px] font-bold tracking-[0.2em] text-white/80 uppercase">
        Pharmacy & Medicine Delivery
      </div>
      
      <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
        Any medicine,<br />
        <span className="font-light italic opacity-90">anywhere in</span><br />
        Jodhpur
      </h1>
      
      <p className="text-lg lg:text-xl text-white/70 font-light leading-relaxed max-w-lg">
        Tell us what you need — we source, verify, and deliver to your door. 
        Prescription and OTC medicines both handled with care.
      </p>
    </div>

    <div className="ph2-hero-note flex items-baseline gap-4 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
      <div className="text-7xl font-black text-white leading-none">
        15<span className="text-2xl font-semibold opacity-60 ml-1">min</span>
      </div>
      <div className="text-xs font-bold uppercase tracking-widest text-white/50 leading-tight">
        Enquiry response<br />across Jodhpur
      </div>
    </div>
  </div>
</section>
          {/* ── MAIN ── */}
          <div className="ph2-main">

            {/* LEFT — drug categories */}
            <div className="ph2-left">
              <div className="ph2-section-label">What we deliver</div>
              <h2 className="ph2-section-h2">
                Medicine types<br />
                <em>we handle</em>
              </h2>

              <div className="ph2-drug-grid">
                {drugTypes.map((d, i) => (
                  <motion.div
                    key={i}
                    className="ph2-drug-cell"
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.04, ease: [0.22,1,0.36,1] }}
                  >
                    <span className={`ph2-drug-rx ${d.rx ? "ph2-drug-rx-yes" : "ph2-drug-rx-otc"}`}>
                      {d.rx ? "Rx" : "OTC"}
                    </span>
                    <h3 className="ph2-drug-title">{d.title}</h3>
                    <p className="ph2-drug-examples">{d.examples}</p>
                  </motion.div>
                ))}
              </div>

              <div className="ph2-info-bar">
                <span className="ph2-info-dot" />
                <span>
                  <strong>Rx drugs</strong> require a valid prescription. Upload or share it when placing your order via WhatsApp.
                  &nbsp;<strong>OTC drugs</strong> are available without a prescription.
                </span>
              </div>
            </div>

            {/* RIGHT — order form */}
            <div>
              <div className="ph2-form-wrap">
                <div className="ph2-form-head">
                  <div className="ph2-form-head-tag">Place an order</div>
                  <h2 className="ph2-form-head-title">
                    Order your<br /><em>medicines</em>
                  </h2>
                  <p className="ph2-form-head-sub">
                    Fill in the form — we&apos;ll confirm availability, pricing, and delivery timing for your address.
                  </p>
                </div>

                {!sent ? (
                  <div className="ph2-form-body">

                    <div className="ph2-field">
                      <label className="ph2-field-label">Your name</label>
                      <input className="ph2-input" placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} />
                    </div>

                    <div className="ph2-field">
                      <label className="ph2-field-label">Phone number</label>
                      <input className="ph2-input" placeholder="+91 XXXXX XXXXX" type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} />
                    </div>

                    <div className="ph2-field">
                      <label className="ph2-field-label">Delivery address</label>
                      <input className="ph2-input" placeholder="Full address in Jodhpur" value={form.address} onChange={e => set("address", e.target.value)} />
                    </div>

                    <div className="ph2-form-divider" />

                    <div className="ph2-field">
                      <label className="ph2-field-label">Medicines required</label>
                      <textarea
                        className="ph2-input"
                        placeholder="List the medicines you need — name, dosage, quantity e.g. Paracetamol 500mg × 2 strips"
                        value={form.medicines}
                        onChange={e => set("medicines", e.target.value)}
                      />
                    </div>

                    <div className="ph2-field">
                      <label className="ph2-field-label">Do you have a prescription?</label>
                      <div className="ph2-radio-group">
                        {["yes", "no"].map(opt => (
                          <div
                            key={opt}
                            className={`ph2-radio-option${form.rx === opt ? " selected" : ""}`}
                            onClick={() => set("rx", opt)}
                          >
                            <div className="ph2-radio-dot">
                              <div className="ph2-radio-dot-inner" />
                            </div>
                            <span className="ph2-radio-text">
                              {opt === "yes" ? "Yes, I have one" : "No prescription"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="ph2-field">
                      <label className="ph2-field-label">Additional notes <span style={{ fontWeight: 300, textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
                      <input className="ph2-input" placeholder="Allergies, urgency, special instructions…" value={form.notes} onChange={e => set("notes", e.target.value)} />
                    </div>

                    <div className="ph2-form-divider" />

                    <div className="ph2-bill">
                      <div className="ph2-bill-row">
                        <span>Delivery charge</span>
                        <span className="ph2-bill-free">Free</span>
                      </div>
                      <div className="ph2-bill-row">
                        <span>Delivery timing</span>
                        <strong>Confirmed on order</strong>
                      </div>
                      <div className="ph2-bill-row">
                        <span>Payment</span>
                        <strong>Cash on delivery</strong>
                      </div>
                    </div>

                    <div style={{ marginBottom: "14px" }}>
                      <TurnstileWidget
                        action={FORM_TURNSTILE_ACTIONS["Pharmacy Order"]}
                        onToken={setTurnstileToken}
                        resetKey={turnstileResetKey}
                        theme="light"
                        size="flexible"
                      />
                    </div>

                    {submitError && (
                      <p role="alert" style={{ color: "#b91c1c", fontSize: "13px", marginBottom: "12px" }}>
                        We could not verify or submit your order. Please complete the human verification and try again.
                      </p>
                    )}

                    <button
                      className="ph2-submit"
                      disabled={!canSubmit}
                      onClick={handleSubmit}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.6 2.4A7.8 7.8 0 0 0 1.1 11.3L0 16l4.8-1.1a7.8 7.8 0 0 0 3.7.9A7.8 7.8 0 0 0 16 8a7.8 7.8 0 0 0-2.4-5.6zm-5.1 12a6.5 6.5 0 0 1-3.3-.9l-.2-.1-2.4.6.6-2.3-.2-.2a6.5 6.5 0 1 1 5.5 2.9zm3.5-4.8c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.4.1-.1.2-.5.7-.6.8-.1.1-.2.1-.4 0-.2-.1-.8-.3-1.5-.9-.6-.5-.9-1.1-1-1.3-.1-.2 0-.3.1-.4l.3-.3.2-.4v-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4a.8.8 0 0 0-.6.3C4.7 6 4.3 6.8 4.3 7.7c0 1 .7 1.9.8 2 .1.1 1.4 2.2 3.5 3 .5.2.9.3 1.2.4.5.2 1 .1 1.3.1.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1l-.6-.2z" fill="white"/>
                      </svg>
                      {isSubmitting ? "Verifying & Submitting…" : "Send Order via WhatsApp"}
                    </button>

                    <p style={{ textAlign: "center", fontSize: "11px", color: "var(--ink-4)", marginTop: "10px", fontWeight: 300 }}>
                      We'll confirm pricing after reviewing your order
                    </p>
                  </div>
                ) : (
                  <div className="ph2-success">
                    <div className="ph2-success-circle">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M6 14l6 6 10-12" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="ph2-success-h">WhatsApp message prepared</h3>
                    <p className="ph2-success-p">
                      Review your order in WhatsApp and tap Send. We&apos;ll confirm pricing and availability before dispatch.
                    </p>
                    <button className="ph2-reset-btn" onClick={() => { setSent(false); setForm({ name:"", phone:"", address:"", medicines:"", notes:"", rx:"no" }); }}>
                      Place another order
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>

          <Newsletter />
        </div>
      </main>
    </PageShell>
  );
}
