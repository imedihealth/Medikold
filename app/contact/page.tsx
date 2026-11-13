"use client";

import { useState } from "react";
import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import { submitLead } from "@/lib/leads";
import type { LDJsonSchema } from "@/lib/schema";

const CONTACT_EMAIL = "contact@medikold.com";
const CONTACT_PHONE_DISPLAY = "+91 91161 46665";
const CONTACT_PHONE_LINK = "+919116146665";
const CONTACT_ADDRESS =
  "A-46A, U.I.T Colony, Pratap Nagar, Jodhpur, Rajasthan 342003";
const CONTACT_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=26.283535,72.9918069";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    setIsSubmitting(true);
    const saved = await submitLead("Contact Form", form);
    setIsSubmitting(false);
    setSubmitted(saved);
    setSubmitError(!saved);
  };

  const schema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://medikold.com/contact",
    "name": "Contact Medikold",
    "description":
      "Get in touch with Medikold for home healthcare services, nursing care, and medical support.",
    "mainEntity": {
      "@type": "MedicalBusiness",
      "name": "Medikold",
      "url": "https://medikold.com",
      "logo": "https://medikold.com/medikold-2.png",
      "image": "https://medikold.com/medikold-2.png",
      "email": CONTACT_EMAIL,
      "telephone": CONTACT_PHONE_DISPLAY,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "A-46A, U.I.T Colony, Pratap Nagar",
        "addressLocality": "Jodhpur",
        "addressRegion": "Rajasthan",
        "postalCode": "342003",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 26.283535,
        "longitude": 72.9918069
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": CONTACT_PHONE_DISPLAY,
          "contactType": "customer support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"
          ],
          "opens": "10:00",
          "closes": "22:30"
        }
      ],
      "availableService": [
        { "@type": "MedicalTherapy", "name": "Injections at home" },
        { "@type": "MedicalTherapy", "name": "Dressing at home" },
        { "@type": "MedicalTherapy", "name": "Post OP care" },
        { "@type": "MedicalTherapy", "name": "Wound care" },
        { "@type": "MedicalTherapy", "name": "Fracture care" },
        { "@type": "MedicalTherapy", "name": "Stroke care" },
        { "@type": "MedicalTherapy", "name": "Cardiac care" },
        { "@type": "MedicalTherapy", "name": "Cancer care" },
        { "@type": "MedicalTherapy", "name": "Diabetic care" }
      ],
      "sameAs": [
        "https://www.facebook.com/PHARMACYJODHPUR/",
        "https://www.instagram.com/medikoldjodhpur/",
        "https://x.com/medikold",
        "https://www.linkedin.com/company/medikold/"
      ]
    }
  };

  return (
    <PageShell>
      {/* JSON-LD Schema */}
      <SchemaScript id="contact-schema" schema={schema} />

      <main className="bg-white">

        {/* HERO */}
        <section className="relative h-[450px] md:h-[550px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2070"
              alt="Medical Contact Header"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-theme-secondary/90 to-theme-secondary/40"></div>
          </div>

          <div className="container mx-auto px-4 z-10 relative">
            <div className="max-w-3xl">
              <span className="inline-block py-1 px-4 mb-6 text-sm font-bold text-white bg-theme-primary rounded-full uppercase tracking-widest">
                Home Healthcare Support
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                Get in Touch with <span className="text-theme-primary">Medikold</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-xl">
                Our dedicated team is ready to assist with your healthcare needs.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT INFO */}
        <div className="py-24">
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Location</h3>
              <a
                href={CONTACT_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="text-theme-secondary hover:underline"
              >
                {CONTACT_ADDRESS}
              </a>
            </div>

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Email</h3>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-theme-secondary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="p-8 shadow-xl rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-3">Phone</h3>
              <a
                href={`tel:${CONTACT_PHONE_LINK}`}
                className="text-theme-secondary hover:underline"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>

          </div>
        </div>

        {/* FORM */}
        <div className="container mx-auto px-4 pb-24 max-w-3xl">
          {submitError && <p role="alert" className="mb-4 text-sm text-red-700">We could not save your message. Please try again or call us.</p>}
          {submitted ? (
            <div className="text-center p-10 border rounded-xl">
              <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4 text-2xl">
                ✓
              </div>
              <h3 className="text-xl font-bold mb-2">Message sent!</h3>
              <p className="text-gray-500 mb-0">We&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 border rounded-xl"
                required
                value={form.name}
                onChange={set("name")}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-4 border rounded-xl"
                required
                value={form.email}
                onChange={set("email")}
              />
              <textarea
                placeholder="Message"
                className="w-full p-4 border rounded-xl h-40"
                required
                value={form.message}
                onChange={set("message")}
              ></textarea>
              <button
                className="px-8 py-4 bg-theme-primary text-white rounded-xl disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>

        <Newsletter />
      </main>
    </PageShell>
  );
}
