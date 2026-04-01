"use client";
import { useState } from "react";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";
import { SchemaScript } from "../components/SchemaScript";
import {
  generateFAQSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";
import type { FAQItem, BreadcrumbItem } from "@/lib/schema";

export default function ServicePage() {
    const services = [
        { slug: "nursing-home-care", img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-1.svg", name: "Nursing Home Care", desc: "Expert nursing care from qualified professionals in the comfort of your home." },
        { slug: "doctor-home-visit", img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-2.svg", name: "Doctor Home Visit", desc: "Get diagnosed and treated by vetted doctors without the hassle of visiting a clinic." },
        { slug: "ecg-at-home", img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-3.svg", name: "ECG at Home", desc: "Certified technicians perform safe and precise ECG tests with instant digital reports." },
        { slug: "pharmacy-services", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-4.svg", name: "Pharmacy Services", desc: "Order your medicines online and get them delivered to your doorstep quickly." },
        { slug: "lab-services", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-5.svg", name: "Lab Services", desc: "Hassle-free sample collection from your home for a wide range of diagnostic tests." },
        { slug: "rehabilitation", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop", icon: "service-icon-6.svg", name: "Rehabilitation", desc: "Customized physiotherapy and rehabilitation programs to help you recover faster." },
    ];

    // FAQ data in schema-ready format
    const servicePageFAQs: FAQItem[] = [
        { question: "How do I book an Know More?", answer: "You can book through our online form or call our support team. We will confirm your preferred date, doctor availability, and required documents before your visit." },
        { question: "How quickly can home care start?", answer: "In most cases, initial assessment and service onboarding starts within 24 to 48 hours. Urgent requests are prioritized whenever possible." },
        { question: "What should I bring for my first visit?", answer: "Please carry a valid ID, previous prescriptions or reports, and your insurance details if applicable. This helps our team create a faster and more accurate care plan." },
        { question: "Can I consult a specialist online?", answer: "Yes, selected specialties offer tele-consultation. After booking, you will receive a secure meeting link and guidance for sharing your reports in advance." },
    ];

    // Breadcrumb for navigation schema
    const breadcrumbItems: BreadcrumbItem[] = [
        { label: "Home", url: "https://medikold.com" },
        { label: "Services", url: "https://medikold.com/service" },
    ];

    // Generate schemas (server-side)
    const faqSchema = generateFAQSchema(servicePageFAQs);
    const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

    // Legacy format for display state management
    const faqs = [
        { id: "One", q: "How do I book an Know More?", a: "You can book through our online form or call our support team. We will confirm your preferred date, doctor availability, and required documents before your visit." },
        { id: "Two", q: "How quickly can home care start?", a: "In most cases, initial assessment and service onboarding starts within 24 to 48 hours. Urgent requests are prioritized whenever possible." },
        { id: "Three", q: "What should I bring for my first visit?", a: "Please carry a valid ID, previous prescriptions or reports, and your insurance details if applicable. This helps our team create a faster and more accurate care plan." },
        { id: "Four", q: "Can I consult a specialist online?", a: "Yes, selected specialties offer tele-consultation. After booking, you will receive a secure meeting link and guidance for sharing your reports in advance." },
    ];

    const [openFaq, setOpenFaq] = useState("One");

    const toggleFaq = (id: string) => {
        setOpenFaq(openFaq === id ? "" : id);
    };

    return (
        <PageShell>
            <main>
                {/* Inject SEO schemas into page head */}
                <SchemaScript
                    schema={[faqSchema, breadcrumbSchema]}
                    id="service-page-schema"
                />

                <Breadcrumb
                    title="Service"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Service" },
                    ]}
                    bgImage="https://medikold.com/wp-content/uploads/2024/03/imgpsh_fullsize_anim.jpg"
                />

                {/* Service area */}
                <section className="bg-gray-50 py-24 md:py-32">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="mk-service-grid mb-16">
                            {services.map((s, i) => (
                                <article className="mk-service-card" key={i}>
                                    <Link href={`/service/${s.slug}`} className="mk-service-media">
                                        <img src={s.img} alt={s.name} />
                                        <h4 className="mk-service-title">{s.name}</h4>
                                    </Link>
                                    <div className="mk-service-body">
                                        <p className="mk-service-copy">{s.desc}</p>
                                        <Link href={`/service/${s.slug}`} className="mk-service-cta">
                                            Request this service
                                            <i className="fa-regular fa-arrow-right"></i>
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/service/nursing-home-care" className="fill-btn">
                                <span className="fill-btn-inner">
                                    <span className="fill-btn-normal">View More <i className="fa-regular fa-angle-right ml-1"></i></span>
                                    <span className="fill-btn-hover">View More <i className="fa-regular fa-angle-right ml-1"></i></span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Intro / CTA area */}
                <div className="relative py-28 md:py-32 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center z-0"
                        style={{ backgroundImage: "url('/assets/imgs/bg/intro-bg.png')" }}
                    />
                    <div className="absolute inset-0 bg-theme-primary/70 z-0" />
                    <div className="container mx-auto px-4 max-w-7xl relative z-10">
                        <div className="flex justify-center">
                            <div className="lg:w-10/12 xl:w-7/12 text-center">
                                <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-tight mb-10">
                                    Get healthcare at home in Jodhpur with one trusted platform
                                </h2>
                                <Link
                                    href="/about"
                                    className="fill-btn bg-white !text-theme-secondary hover:!bg-black hover:!text-white"
                                >
                                    <span className="fill-btn-inner">
                                        <span className="fill-btn-normal">Know More <i className="fa-regular fa-angle-right ml-1"></i></span>
                                        <span className="fill-btn-hover">Know More <i className="fa-regular fa-angle-right ml-1"></i></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ area */}
                {/* FAQ area */}
                <section className="py-24 md:py-32 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 lg:items-start">

                            {/* Sticky sidebar */}
                            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-32">
                                <div className="mk-eyebrow inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-theme-primary/10 text-theme-primary mb-5">
                                    <i className="fa-solid fa-circle-question text-xs"></i>
                                    <span>FAQs</span>
                                </div>
                                <h2 className="mk-font-display text-4xl md:text-5xl lg:text-[56px] text-gray-900 leading-tight mb-5">
                                    Common Questions &amp; Answers
                                </h2>
                                <p className="mk-font-ui text-xl text-gray-500 mb-8 leading-relaxed">
                                    Find answers to frequently asked questions about our medical services, Know Mores, and billing.
                                </p>
                                <Link
                                    href="/contact"
                                    className="mk-font-ui inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-theme-primary text-white text-lg font-semibold hover:bg-theme-secondary transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    Contact Support
                                    <i className="fa-regular fa-arrow-right text-xs"></i>
                                </Link>
                            </div>

                            {/* Accordion */}
                            <div className="lg:col-span-7 xl:col-span-8">
                                <div className="space-y-4">
                                    {faqs.map((item, index) => {
                                        const isOpen = openFaq === item.id;
                                        return (
                                            <div
                                                key={item.id}
                                                className={`rounded-2xl border transition-all duration-300 ${isOpen
                                                    ? "border-theme-primary/25 shadow-lg"
                                                    : "border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md"
                                                    }`}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => toggleFaq(item.id)}
                                                    className="w-full text-left px-6 py-5 md:px-8 md:py-6 flex justify-between items-center gap-4 group"
                                                >
                                                    <span className={`mk-font-ui text-xl md:text-2xl font-bold leading-snug transition-colors duration-200 ${isOpen ? "text-theme-primary" : "text-gray-900 group-hover:text-theme-primary"}`}>
                                                        {index + 1}. {item.q}
                                                    </span>
                                                    <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? "bg-theme-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-theme-primary/10 group-hover:text-theme-primary"}`}>
                                                        <i className={`fa-regular ${isOpen ? "fa-minus" : "fa-plus"} text-sm`}></i>
                                                    </span>
                                                </button>

                                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                                                    <p className="mk-font-ui px-6 pb-6 md:px-8 md:pb-7 text-gray-500 leading-relaxed text-xl">
                                                        {item.a}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <Newsletter />
            </main>
        </PageShell>
    );
}
