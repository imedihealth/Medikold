"use client";

import { useState } from "react";
import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import TurnstileWidget from "../components/TurnstileWidget";
import { FORM_TURNSTILE_ACTIONS, submitLead } from "@/lib/leads";
import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  BUSINESS_NAME,
  BUSINESS_OPENING_HOURS,
  BUSINESS_PHONE,
  BUSINESS_SERVICES,
  BUSINESS_SOCIAL_LINKS,
  BUSINESS_URL,
} from "@/lib/business-config";
import { generateBreadcrumbSchema, type LDJsonSchema } from "@/lib/schema";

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
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [captchaNotice, setCaptchaNotice] = useState(false);

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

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
      const saved = await submitLead("Contact Form", form, turnstileToken);
      setSubmitted(saved);
      setSubmitError(!saved);
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    }
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Contact", url: `${BUSINESS_URL}/contact` },
  ]);

  const schema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${BUSINESS_URL}/contact`,
    name: "Contact Medikold",
    description:
      "Get in touch with Medikold for home healthcare services, nursing care, and medical support in Jodhpur.",
    isPartOf: {
      "@id": `${BUSINESS_URL}/#website`,
    },
    mainEntity: {
      "@id": `${BUSINESS_URL}/#medicalbusiness`,
      "@type": "MedicalBusiness",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      email: CONTACT_EMAIL,
      telephone: BUSINESS_PHONE[0],
      address: BUSINESS_ADDRESS,
      geo: BUSINESS_GEO,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: BUSINESS_PHONE[0],
          contactType: "customer service",
          email: CONTACT_EMAIL,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      areaServed: [
        { "@type": "City", name: "Jodhpur" },
        { "@type": "State", name: "Rajasthan" },
      ],
      openingHoursSpecification: BUSINESS_OPENING_HOURS,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Medikold Home Healthcare Services",
        itemListElement: BUSINESS_SERVICES.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc.name,
            ...(svc.url ? { url: svc.url } : {}),
          },
        })),
      },
      sameAs: BUSINESS_SOCIAL_LINKS,
    },
  };

  return (
    <PageShell>
      {/* JSON-LD Schema */}
      <SchemaScript id="contact-schema" schema={[breadcrumbSchema, schema]} />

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
              <div>
                <TurnstileWidget
                  action={FORM_TURNSTILE_ACTIONS["Contact Form"]}
                  onToken={(token) => {
                    setTurnstileToken(token);
                    if (token) setCaptchaNotice(false);
                  }}
                  resetKey={turnstileResetKey}
                  theme="light"
                />
                {captchaNotice && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    Please complete the human verification before sending your message.
                  </p>
                )}
              </div>
              <button
                className="px-8 py-4 bg-theme-primary text-white rounded-xl disabled:opacity-60"
                type="submit"
                disabled={isSubmitting || !turnstileToken}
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
