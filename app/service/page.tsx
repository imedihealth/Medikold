"use client";
import { useState } from "react";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function ServicePage() {
    const services = [
        { img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop", icon: "service-icon-1.svg", name: "immediate care" },
        { img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop", icon: "service-icon-2.svg", name: "diagnostic center" },
        { img: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=800&auto=format&fit=crop", icon: "service-icon-3.svg", name: "pediatric services" },
        { img: "https://images.unsplash.com/photo-1758691461957-474a7686e388?q=80&w=800&auto=format&fit=crop", icon: "service-icon-4.svg", name: "general health" },
        { img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop", icon: "service-icon-5.svg", name: "nursing care" },
        { img: "https://images.unsplash.com/photo-1758691462878-6edc3d3da1be?q=80&w=800&auto=format&fit=crop", icon: "service-icon-6.svg", name: "specialist visits" },
    ];

    const faqs = [
        { id: "One", q: "How do I book an appointment?", a: "You can book through our online form or call our support team. We will confirm your preferred date, doctor availability, and required documents before your visit." },
        { id: "Two", q: "Do you accept walk-in patients?", a: "Yes, walk-ins are supported for many services. For specialist consultations and diagnostics, pre-booking is recommended to reduce waiting time." },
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
                <Breadcrumb
                    title="Service"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Service" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1538108149393-cebb47ac113a?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Service area */}
                <section className="bg-gray-50 py-24 md:py-32">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                            {services.map((s, i) => (
                                <div
                                    key={i}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                >
                                    <div className="relative overflow-hidden aspect-[4/3]">
                                        <Link href="/service-details">
                                            <img
                                                src={s.img}
                                                alt={s.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        </Link>
                                    </div>
                                    <div className="p-8 relative">
                                        <div className="absolute -top-10 right-8 w-20 h-20 bg-theme-secondary group-hover:bg-theme-primary text-white rounded-xl rotate-45 flex items-center justify-center transition-colors duration-300 shadow-lg">
                                            <div className="-rotate-45">
                                                <img src={`/assets/imgs/service/${s.icon}`} alt="" className="w-10 invert" />
                                            </div>
                                        </div>
                                        <h4 className="text-2xl font-bold mb-4 capitalize pr-16">
                                            <Link href="/service-details" className="hover:text-theme-primary transition-colors duration-200">
                                                {s.name}
                                            </Link>
                                        </h4>
                                        <p className="text-text-body text-base leading-relaxed mb-6 pb-6 border-b border-gray-100">
                                            Medical services required on the spot e.g. for medical
                                        </p>
                                        <Link
                                            href="/service-details"
                                            className="inline-flex items-center gap-1.5 text-theme-primary font-bold text-base hover:text-theme-secondary hover:gap-2.5 transition-all duration-200"
                                        >
                                            Read More <i className="fa-regular fa-angle-right ml-1"></i>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/service-details" className="fill-btn">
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
                                    Take charge of your health today &amp; schedule a consultation
                                </h2>
                                <Link
                                    href="/appointment"
                                    className="fill-btn bg-white !text-theme-secondary hover:!bg-black hover:!text-white"
                                >
                                    <span className="fill-btn-inner">
                                        <span className="fill-btn-normal">Book Appointment <i className="fa-regular fa-angle-right ml-1"></i></span>
                                        <span className="fill-btn-hover">Book Appointment <i className="fa-regular fa-angle-right ml-1"></i></span>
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
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-theme-primary/10 text-theme-primary font-semibold text-sm tracking-widest uppercase mb-5">
                                    <i className="fa-solid fa-circle-question text-xs"></i>
                                    <span>FAQs</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
                                    Common Questions &amp; Answers
                                </h2>
                                <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                                    Find answers to frequently asked questions about our medical services, appointments, and billing.
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-theme-primary text-white text-base font-semibold hover:bg-theme-secondary transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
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
                                                    <span className={`text-xl font-bold transition-colors duration-200 ${isOpen ? "text-theme-primary" : "text-gray-900 group-hover:text-theme-primary"}`}>
                                                        {index + 1}. {item.q}
                                                    </span>
                                                    <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? "bg-theme-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-theme-primary/10 group-hover:text-theme-primary"}`}>
                                                        <i className={`fa-regular ${isOpen ? "fa-minus" : "fa-plus"} text-sm`}></i>
                                                    </span>
                                                </button>

                                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                                                    <p className="px-6 pb-6 md:px-8 md:pb-7 text-gray-500 leading-relaxed text-lg">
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
