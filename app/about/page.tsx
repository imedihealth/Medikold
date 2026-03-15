import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function AboutPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="About us"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "About Us" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1920&auto=format&fit=crop"
                />

                {/* About area start */}
                <section className="py-28 md:py-[120px] bg-white">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                            <div className="relative">
                                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                                    <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" alt="Modern clinic" className="w-full object-cover aspect-[4/5] lg:aspect-auto" />
                                </div>
                                <div className="absolute -top-10 -left-10 z-0 animate-[spin_10s_linear_infinite] opacity-50 hidden md:block">
                                    <img src="/assets/imgs/about/dot.svg" alt="" className="w-32" />
                                </div>
                                <div className="absolute -bottom-8 -right-8 z-20 bg-theme-secondary text-white p-8 lg:p-10 rounded-2xl shadow-xl hidden md:block">
                                    <p className="text-xl lg:text-3xl font-bold m-0 leading-tight">25+ years <br/> of Experience</p>
                                </div>
                            </div>
                            <div>
                                <div className="mb-8">
                                    <span className="text-theme-secondary font-bold uppercase tracking-[1px] text-sm mb-3 block">DIAGNOSTIC CENTER</span>
                                    <h2 className="text-common-heading text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-6">Best Healthcare for you</h2>
                                </div>
                                <p className="text-lg text-text-body leading-relaxed mb-10">We are committed to providing the highest quality healthcare with advanced diagnostic technology and compassionate medical professionals. Our facility ensures accurate results, rapid service, and a patient-first approach to wellness.</p>
                                
                                <ul className="flex flex-col gap-4 mb-10">
                                    {["Reduced symptoms of anxiety", "Improved stress management", "Better emotional regulation"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-4 text-text-body font-medium text-lg">
                                            <div className="w-8 h-8 rounded-full bg-theme-primary/10 text-theme-primary flex items-center justify-center flex-shrink-0">
                                                <i className="fa-regular fa-check"></i>
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                
                                <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-gray-100">
                                    <div className="flex items-center gap-5">
                                        <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=250&auto=format&fit=crop" alt="Founder" className="w-[70px] h-[70px] rounded-full object-cover border-2 border-theme-primary" />
                                        <div>
                                            <h4 className="text-xl font-bold text-common-heading mb-1">William K. Diaz</h4>
                                            <span className="text-theme-secondary font-medium uppercase tracking-[1px] text-sm">Founder</span>
                                        </div>
                                    </div>
                                    <div className="opacity-50 filter grayscale">
                                        <img src="/assets/imgs/about/signature.png" alt="" className="h-12" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* About area end */}

                {/* Service area start */}
                <section className="bg-[#191919] py-28 md:py-[120px]">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <span className="text-theme-secondary font-bold uppercase tracking-[1px] text-sm mb-3 block">Our Service</span>
                            <h2 className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight">Best Medical Services</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                            {[
                                { img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop", icon: "service-icon-1.svg", title: "immediate care" },
                                { img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop", icon: "service-icon-2.svg", title: "diagnostic center" },
                                { img: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=800&auto=format&fit=crop", icon: "service-icon-3.svg", title: "pediatric services" },
                            ].map((s, i) => (
                                <div className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2" key={i}>
                                    <div className="relative overflow-hidden aspect-[4/3]">
                                        <Link href="/service-details">
                                            <img src={s.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </Link>
                                    </div>
                                    <div className="p-8 relative">
                                        <div className="absolute -top-10 right-8 w-20 h-20 bg-theme-secondary text-white rounded-xl rotate-45 flex items-center justify-center group-hover:bg-theme-primary transition-colors duration-300 shadow-lg">
                                            <div className="-rotate-45">
                                                <img src={`/assets/imgs/service/${s.icon}`} alt="" className="w-10 invert" />
                                            </div>
                                        </div>
                                        <h4 className="text-2xl font-bold mb-4 capitalize pr-16"><Link href="/service-details" className="hover:text-theme-primary transition-colors">{s.title}</Link></h4>
                                        <p className="text-text-body mb-6 pb-6 border-b border-gray-200">Medical services required on the spot e.g. for medical</p>
                                        <Link href="/service-details" className="inline-flex items-center text-theme-primary font-bold hover:text-theme-secondary transition-colors">
                                            Read More <i className="fa-regular fa-angle-right ml-2"></i>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/service" className="fill-btn">
                                <span className="fill-btn-inner">
                                    <span className="fill-btn-normal">View More<i className="fa-regular fa-angle-right ml-2"></i></span>
                                    <span className="fill-btn-hover">View More<i className="fa-regular fa-angle-right ml-2"></i></span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>
                {/* Service area end */}

                {/* Review area start */}
                <section className="py-28 md:py-[120px] overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-theme-primary/5 rounded-l-full z-[-1] hidden lg:block"></div>
                    <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-theme-secondary/5 rounded-r-full z-[-1] hidden lg:block"></div>
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                            <div className="lg:col-span-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:pr-10">
                                    {[1, 2].map((_, i) => (
                                        <div className="bg-white p-10 lg:p-12 rounded-2xl shadow-xl border border-gray-100 relative" key={i}>
                                            <div className="absolute top-10 right-10 opacity-10 w-12">
                                                <img src="/assets/imgs/icons/quote-blue.png" alt="" className="w-full" />
                                            </div>
                                            <p className="text-lg text-text-body font-medium italic leading-relaxed mb-10 relative z-10">"The care and attention I received here were exceptional. The staff was incredibly professional, the doctors took the time to explain everything clearly, and the modern facilities made me feel confident I was in the best hands."</p>
                                            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                                                <div>
                                                    <h4 className="text-xl font-bold text-common-heading mb-1">Alexsia Jorgina</h4>
                                                    <span className="text-theme-primary font-bold text-sm tracking-[1px] uppercase">Director</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="lg:col-span-4 hidden lg:block">
                                <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                                    <img src="https://images.unsplash.com/photo-1762647460856-6b610c50b575?q=80&w=800&auto=format&fit=crop" alt="Hospital interior" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Review area end */}

                {/* Working area start */}
                <section className="bg-bg-1 py-28 md:py-[120px] relative z-10">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-20 lg:mb-24">
                            <span className="text-theme-primary font-bold uppercase tracking-[1px] text-sm mb-3 block">work process</span>
                            <h2 className="text-common-heading text-4xl md:text-5xl font-bold leading-tight mb-6">How we work</h2>
                            <p className="text-lg text-text-body max-w-2xl mx-auto m-0">Our streamlined process ensures you get the care you need without unnecessary delays, from booking to recovery.</p>
                        </div>
                        <div className="relative">
                            {/* Desktop Line - hidden on mobile */}
                            <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] z-[-1] border-t-2 border-dashed border-gray-300"></div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                                {[
                                    { icon: "work-icon-1.png", title: "Make appointment" },
                                    { icon: "work-icon-2.png", title: "Chose Doctor" },
                                    { icon: "work-icon-3.png", title: "Get Solution" },
                                ].map((w, i) => (
                                    <div className="text-center relative group" key={i}>
                                        <div className="w-[120px] h-[120px] mx-auto rounded-full bg-white flex items-center justify-center mb-8 shadow-lg border-4 border-bg-1 relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
                                            <img src={`/assets/imgs/work/${w.icon}`} alt="" className="w-14 transition-transform duration-300 group-hover:scale-110" />
                                            {/* Step number badge */}
                                            <div className="absolute top-0 right-0 w-8 h-8 rounded-full bg-theme-primary text-white font-bold flex items-center justify-center text-sm shadow-md">
                                                {i + 1}
                                            </div>
                                        </div>
                                        <h4 className="text-2xl font-bold text-common-heading mb-4 hover:text-theme-primary transition-colors cursor-pointer">{w.title}</h4>
                                        <p className="text-text-body text-lg leading-relaxed max-w-sm mx-auto m-0">Medical services required on the spot e.g. for medical</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                {/* Working area end */}

                {/* Brand area start */}
                <div className="py-20 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <div className="w-1/3 md:w-auto flex justify-center hover:opacity-100 transition-opacity" key={n}>
                                    <img src={`/assets/imgs/brand/brand-0${n}.png`} alt="" className="max-w-[120px] md:max-w-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Brand area end */}

                <Newsletter />
            </main>
        </PageShell>
    );
}
