"use client";

import { useState } from "react";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import FaqAccordion from "../components/FaqAccordion";
import { SchemaScript } from "../components/SchemaScript";
import TurnstileWidget from "../components/TurnstileWidget";
import { FORM_TURNSTILE_ACTIONS, submitLead } from "@/lib/leads";
import {
    BUSINESS_EMAIL,
    BUSINESS_NAME,
    BUSINESS_PHONE,
    BUSINESS_URL,
} from "@/lib/business-config";
import { SERVICE_PAGES } from "@/lib/services";
import {
    generateBreadcrumbSchema,
    generateFAQSchema,
} from "@/lib/schema";
import type { BreadcrumbItem, FAQItem, LDJsonSchema } from "@/lib/schema";

const APPOINTMENT_URL = `${BUSINESS_URL}/appointment`;
const WHATSAPP_URL =
    "https://wa.me/919116146665?text=Hello%20Medikold%2C%20I%20want%20to%20book%20an%20appointment";

const appointmentFAQs: FAQItem[] = [
    {
        question: "How quickly can I get an appointment?",
        answer:
            "Most requests are confirmed the same day. For urgent care, our team prioritizes scheduling based on your condition and location.",
    },
    {
        question: "Can I choose a specific service while booking?",
        answer:
            "Yes. You can select your required service in the form, and our coordinator will confirm details during the follow-up call.",
    },
    {
        question: "Is home visit support available across Jodhpur?",
        answer:
            "We serve major residential areas in and around Jodhpur. Coverage is confirmed during booking.",
    },
    {
        question: "What information should I keep ready?",
        answer:
            "Keep patient details, preferred date and time, previous prescriptions or reports, and your contact number ready for faster processing.",
    },
];

export default function AppointmentPage() {
    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        preferredDate: "",
        service: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileResetKey, setTurnstileResetKey] = useState(0);
    const [captchaNotice, setCaptchaNotice] = useState(false);

    const set =
        (key: keyof typeof form) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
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
            const saved = await submitLead("Appointment Page", form, turnstileToken);
            setSubmitted(saved);
            setSubmitError(!saved);
        } finally {
            setIsSubmitting(false);
            setTurnstileToken("");
            setTurnstileResetKey((k) => k + 1);
        }
    };

    const breadcrumbItems: BreadcrumbItem[] = [
        { label: "Home", url: BUSINESS_URL },
        { label: "Appointment", url: APPOINTMENT_URL },
    ];

    const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
    const faqSchema = generateFAQSchema(appointmentFAQs);

    const appointmentPageSchema: LDJsonSchema = {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: "Book Home Healthcare Appointment",
        description:
            "Appointment booking page for Medikold home healthcare services in Jodhpur.",
        url: APPOINTMENT_URL,
        inLanguage: "en-IN",
        isPartOf: {
            "@id": `${BUSINESS_URL}/#website`,
        },
        about: {
            "@id": `${BUSINESS_URL}/#medicalbusiness`,
            "@type": "MedicalBusiness",
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
            telephone: BUSINESS_PHONE[0],
            email: BUSINESS_EMAIL[0],
            areaServed: {
                "@type": "City",
                name: "Jodhpur",
            },
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Medikold Home Healthcare Services",
                itemListElement: SERVICE_PAGES.map((service) => ({
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: service.name,
                        url: `${BUSINESS_URL}${service.jodhpurPath}`,
                    },
                })),
            },
        },
        potentialAction: {
            "@type": "ReserveAction",
            name: "Book Home Healthcare Appointment",
            target: APPOINTMENT_URL,
        },
    };

    const faqAccordionItems = appointmentFAQs.map((item, index) => ({
        id: String(index + 1),
        q: item.question,
        a: item.answer,
    }));

    return (
        <PageShell>
            <main>
                <SchemaScript
                    schema={[breadcrumbSchema, faqSchema, appointmentPageSchema]}
                    id="appointment-page-schema"
                />

                <Breadcrumb
                    headingTag="p"
                    title="Appointment"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Appointment" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="py-24 md:py-28">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                            <div>
                                <div className="mk-eyebrow inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-theme-primary/10 text-theme-primary mb-5">
                                    <i className="fa-regular fa-calendar-check text-xs"></i>
                                    <span>Same-Day Availability</span>
                                </div>
                                <h1 className="mk-font-display text-4xl md:text-5xl lg:text-[60px] text-gray-900 leading-tight mb-5">
                                    Book trusted healthcare visits at home
                                </h1>
                                <p className="mk-font-ui text-xl text-gray-500 leading-relaxed mb-8">
                                    Schedule nursing, doctor visits, ECG, diagnostics, and rehabilitation support in minutes. Our care team confirms your request quickly and helps you with every next step.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
                                        <p className="mk-font-ui text-sm text-gray-500 uppercase tracking-[0.08em] mb-2">Response Time</p>
                                        <p className="mk-font-ui text-2xl font-bold text-gray-900 mb-1">Within 15 mins</p>
                                        <p className="mk-font-ui text-gray-500 text-sm">Fast callback for booking confirmation.</p>
                                    </div>
                                    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
                                        <p className="mk-font-ui text-sm text-gray-500 uppercase tracking-[0.08em] mb-2">Coverage</p>
                                        <p className="mk-font-ui text-2xl font-bold text-gray-900 mb-1">Across Jodhpur</p>
                                        <p className="mk-font-ui text-gray-500 text-sm">Doorstep care in key localities.</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <a
                                        href={`tel:${BUSINESS_PHONE[0].replace(/[^+\d]/g, "")}`}
                                        className="mk-font-ui inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-theme-primary text-white text-lg font-semibold hover:bg-theme-secondary transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                                    >
                                        Call {BUSINESS_PHONE[0]}
                                        <i className="fa-regular fa-phone text-xs"></i>
                                    </a>
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mk-font-ui inline-flex items-center gap-2.5 h-12 px-7 rounded-full border border-theme-primary text-theme-primary text-lg font-semibold hover:bg-theme-primary hover:text-white transition-all duration-300"
                                    >
                                        WhatsApp Booking
                                        <i className="fa-brands fa-whatsapp text-sm"></i>
                                    </a>
                                </div>
                            </div>

                            <div className="rounded-[28px] bg-white border border-gray-100 shadow-[0_24px_70px_rgba(15,23,42,0.10)] p-6 md:p-8">
                                <h2 className="mk-font-ui text-2xl md:text-3xl text-gray-900 font-bold mb-2">
                                    Request an appointment
                                </h2>
                                <p className="mk-font-ui text-gray-500 mb-6">
                                    Share your details and service need. Our coordinator will call you shortly.
                                </p>

                                {submitError && <p role="alert" className="mb-4 text-sm text-red-700">We could not save your request. Please try again or use WhatsApp Booking.</p>}
                                {submitted ? (
                                    <div className="text-center py-6">
                                        <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4 text-2xl">
                                            ✓
                                        </div>
                                        <h3 className="mk-font-ui text-xl font-bold text-gray-900 mb-2">Request received!</h3>
                                        <p className="mk-font-ui text-gray-500 mb-0">
                                            Our coordinator will call you shortly to confirm your appointment.
                                        </p>
                                    </div>
                                ) : (
                                    <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                                        <input
                                            type="text"
                                            name="fullName"
                                            placeholder="Full Name*"
                                            required
                                            value={form.fullName}
                                            onChange={set("fullName")}
                                        />
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number*"
                                            required
                                            value={form.phone}
                                            onChange={set("phone")}
                                        />
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            value={form.email}
                                            onChange={set("email")}
                                        />
                                        <input
                                            type="date"
                                            name="preferredDate"
                                            aria-label="Preferred date"
                                            value={form.preferredDate}
                                            onChange={set("preferredDate")}
                                        />

                                        <div className="md:col-span-2">
                                            <select
                                                name="service"
                                                required
                                                aria-label="Select service"
                                                value={form.service}
                                                onChange={set("service")}
                                            >
                                                <option value="" disabled>
                                                    Select Service*
                                                </option>
                                                {SERVICE_PAGES.map((service) => (
                                                    <option key={service.slug} value={service.name}>
                                                        {service.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="md:col-span-2">
                                            <textarea
                                                name="message"
                                                placeholder="Tell us about the patient condition, age, and preferred time"
                                                value={form.message}
                                                onChange={set("message")}
                                            ></textarea>
                                        </div>

                                        <div className="md:col-span-2">
                                            <TurnstileWidget
                                                action={FORM_TURNSTILE_ACTIONS["Appointment Page"]}
                                                onToken={(token) => {
                                                    setTurnstileToken(token);
                                                    if (token) setCaptchaNotice(false);
                                                }}
                                                resetKey={turnstileResetKey}
                                                theme="light"
                                                size="flexible"
                                            />
                                            {captchaNotice && (
                                                <p role="alert" className="mt-2 text-sm text-red-700 mb-0">
                                                    Please complete the human verification before submitting.
                                                </p>
                                            )}
                                        </div>

                                        <div className="md:col-span-2 mt-2">
                                            <button className="fill-btn w-full md:w-auto disabled:opacity-60" type="submit" disabled={isSubmitting || !turnstileToken}>
                                                <span className="fill-btn-inner">
                                                    <span className="fill-btn-normal">
                                                        {isSubmitting ? "Sending…" : "Request Appointment"} <i className="fa-regular fa-angle-right ml-1"></i>
                                                    </span>
                                                    <span className="fill-btn-hover">
                                                        {isSubmitting ? "Sending…" : "Request Appointment"} <i className="fa-regular fa-angle-right ml-1"></i>
                                                    </span>
                                                </span>
                                            </button>
                                        </div>
                                    </form>
                                )}

                                <p className="mk-font-ui text-sm text-gray-500 mt-5 mb-0 leading-relaxed">
                                    Need immediate support? Call
                                    <a href={`tel:${BUSINESS_PHONE[0].replace(/[^+\d]/g, "")}`} className="text-theme-primary font-semibold ml-1 hover:text-theme-secondary">
                                        {BUSINESS_PHONE[0]}
                                    </a>
                                    .
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="pb-24 md:pb-28">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <div className="mk-eyebrow inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-theme-secondary/10 text-theme-secondary mb-5">
                                <i className="fa-regular fa-wave-pulse text-xs"></i>
                                <span>Simple Process</span>
                            </div>
                            <h2 className="mk-font-display text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
                                How appointment booking works
                            </h2>
                            <p className="mk-font-ui text-xl text-gray-500 leading-relaxed">
                                A streamlined process to get healthcare at home with clear updates at every stage.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    step: "01",
                                    title: "Submit your request",
                                    text: "Share patient details, preferred service, and convenient timing through the booking form.",
                                },
                                {
                                    step: "02",
                                    title: "Coordinator confirmation",
                                    text: "Our team verifies your needs, confirms slot availability, and guides preparation before visit.",
                                },
                                {
                                    step: "03",
                                    title: "Care delivered at home",
                                    text: "A trained professional visits your location and begins care as per clinical requirements.",
                                },
                            ].map((item) => (
                                <article key={item.step} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-7">
                                    <p className="mk-font-ui text-sm uppercase tracking-[0.1em] text-theme-primary font-bold mb-3">
                                        Step {item.step}
                                    </p>
                                    <h3 className="mk-font-ui text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                    <p className="mk-font-ui text-gray-500 leading-relaxed mb-0">{item.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pb-24 md:pb-28">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 lg:items-start">
                            <div className="lg:col-span-5 lg:sticky lg:top-32">
                                <div className="mk-eyebrow inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-theme-primary/10 text-theme-primary mb-5">
                                    <i className="fa-solid fa-circle-question text-xs"></i>
                                    <span>Appointment FAQ</span>
                                </div>
                                <h2 className="mk-font-display text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
                                    Common booking questions
                                </h2>
                                <p className="mk-font-ui text-xl text-gray-500 mb-8 leading-relaxed">
                                    Quick answers about appointment timings, service selection, and visit preparation.
                                </p>
                                <Link
                                    href="/service"
                                    className="mk-font-ui inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-theme-primary text-white text-lg font-semibold hover:bg-theme-secondary transition-all duration-300"
                                >
                                    Explore Services
                                    <i className="fa-regular fa-arrow-right text-xs"></i>
                                </Link>
                            </div>

                            <div className="lg:col-span-7">
                                <FaqAccordion initialOpenId="1" items={faqAccordionItems} />
                            </div>
                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
