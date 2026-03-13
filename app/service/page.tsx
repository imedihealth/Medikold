"use client";
import { useState } from "react";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function ServicePage() {
    const services = [
        { img: "service-01.jpg", icon: "service-icon-1.svg", name: "immediate care" },
        { img: "service-02.jpg", icon: "service-icon-2.svg", name: "diagnostic center" },
        { img: "service-03.jpg", icon: "service-icon-3.svg", name: "pediatric services" },
        { img: "service-01.jpg", icon: "service-icon-4.svg", name: "immediate care" },
        { img: "service-02.jpg", icon: "service-icon-5.svg", name: "diagnostic center" },
        { img: "service-03.jpg", icon: "service-icon-6.svg", name: "pediatric services" },
    ];

    const faqs = [
        { id: "One", q: "What are the required in a portfolio?", a: "Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat Pellentesque commodo lacus at sodales sodales. Quisque. placerat. In iaculis arcu eros, eget tempus orci facilisis id." },
        { id: "Two", q: "What is the research-based assessment?", a: "Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat Pellentesque commodo lacus at sodales sodales. Quisque. placerat. In iaculis arcu eros, eget tempus orci facilisis id." },
        { id: "Three", q: "What are the required in a portfolio?", a: "Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat Pellentesque commodo lacus at sodales sodales. Quisque. placerat. In iaculis arcu eros, eget tempus orci facilisis id." },
        { id: "Four", q: "How to send money online?", a: "Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat Pellentesque commodo lacus at sodales sodales. Quisque. placerat. In iaculis arcu eros, eget tempus orci facilisis id." },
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
                />

                {/* Service area start */}
                <section className="bg-[#191919] py-28 md:py-[120px]">
                    <div className="container mx-auto px-4 max-w-[1620px]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                            {services.map((s, i) => (
                                <div className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2" key={i}>
                                    <div className="relative overflow-hidden aspect-[4/3]">
                                        <Link href="/service-details">
                                            <img src={`/assets/imgs/service/${s.img}`} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </Link>
                                    </div>
                                    <div className="p-8 relative">
                                        <div className="absolute -top-10 right-8 w-20 h-20 bg-theme-secondary text-white rounded-xl rotate-45 flex items-center justify-center group-hover:bg-theme-primary transition-colors duration-300 shadow-lg">
                                            <div className="-rotate-45">
                                                <img src={`/assets/imgs/service/${s.icon}`} alt="" className="w-10 invert" />
                                            </div>
                                        </div>
                                        <h4 className="text-2xl font-bold mb-4 capitalize pr-16"><Link href="/service-details" className="hover:text-theme-primary transition-colors">{s.name}</Link></h4>
                                        <p className="text-text-body mb-6 pb-6 border-b border-gray-200">Medical services required on the spot e.g. for medical</p>
                                        <Link href="/service-details" className="inline-flex items-center text-theme-primary font-bold hover:text-theme-secondary transition-colors">
                                            Read More <i className="fa-regular fa-angle-right ml-2"></i>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/service-details" className="fill-btn">
                                <span className="fill-btn-inner">
                                    <span className="fill-btn-normal">View More<i className="fa-regular fa-angle-right ml-2"></i></span>
                                    <span className="fill-btn-hover">View More<i className="fa-regular fa-angle-right ml-2"></i></span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>
                {/* Service area end */}

                {/* Intro area start */}
                <div className="relative py-28 md:py-[120px] bg-theme-primary/10 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center z-[-1]" style={{ backgroundImage: "url('/assets/imgs/bg/intro-bg.png')" }}></div>
                    <div className="container mx-auto px-4 max-w-[1620px]">
                        <div className="flex justify-center">
                            <div className="lg:w-10/12 xl:w-8/12 text-center">
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-12">Take charge of your health today &amp; schedule a consultation</h2>
                                <Link href="/appointment" className="fill-btn bg-white !text-theme-secondary hover:!bg-black hover:!text-white">
                                    <span className="fill-btn-inner">
                                        <span className="fill-btn-normal">book appointment<i className="fa-regular fa-angle-right ml-2"></i></span>
                                        <span className="fill-btn-hover">book appointment<i className="fa-regular fa-angle-right ml-2"></i></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Intro area end */}

                {/* FAQ area start */}
                <section className="py-28 md:py-[120px]">
                    <div className="container mx-auto px-4 max-w-[1620px]">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                            <div className="lg:col-span-5 xl:col-span-5">
                                <div className="sticky top-32">
                                    <span className="text-theme-primary font-bold uppercase tracking-[1px] text-sm mb-3 block">Read Faq</span>
                                    <h2 className="text-common-heading text-4xl md:text-5xl font-bold leading-tight mb-6">There are many common questions here!</h2>
                                    <p className="text-lg text-text-body mb-10 leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisci elit Ut massa mi. Aliquam in hendrerit.</p>
                                    <Link href="/contact" className="fill-btn">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Contact Now<i className="fa-regular fa-angle-right ml-2"></i></span>
                                            <span className="fill-btn-hover">Contact Now<i className="fa-regular fa-angle-right ml-2"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            
                            <div className="lg:col-span-7 xl:col-span-7">
                                <div className="space-y-4">
                                    {faqs.map((item) => {
                                        const isOpen = openFaq === item.id;
                                        return (
                                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden" key={item.id}>
                                                <button
                                                    className="w-full text-left px-6 py-5 md:px-8 md:py-6 flex justify-between items-center group transition-colors"
                                                    onClick={() => toggleFaq(item.id)}
                                                    type="button"
                                                >
                                                    <span className={`text-xl font-bold transition-colors ${isOpen ? "text-theme-primary" : "text-common-heading group-hover:text-theme-primary"}`}>
                                                        {item.q}
                                                    </span>
                                                    <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ml-4 ${isOpen ? "border-theme-primary text-theme-primary" : "border-gray-200 text-gray-400 group-hover:border-theme-primary group-hover:text-theme-primary"}`}>
                                                        <i className={`fa-regular ${isOpen ? "fa-minus" : "fa-plus"}`}></i>
                                                    </span>
                                                </button>
                                                
                                                <div 
                                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                                                >
                                                    <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 text-text-body leading-relaxed border-t border-gray-50 mt-2">
                                                        <p className="m-0 pt-4">{item.a}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* FAQ area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
