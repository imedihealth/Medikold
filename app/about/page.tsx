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
                                <div className="absolute -bottom-8 -right-8 z-20 bg-theme-secondary  p-8 lg:p-10 rounded-2xl shadow-xl hidden md:block">
                                    <p className="text-xl lg:text-3xl font-bold m-0 leading-tight text-white">5+ years <br /> Serving Jodhpur</p>
                                </div>
                            </div>
                            <div>
                                <div className="mb-8">
                                    <span className="text-theme-secondary font-bold uppercase tracking-[1px] text-sm mb-3 block">HOME HEALTHCARE · JODHPUR</span>
                                    <h2 className="text-common-heading text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-6">Your health, at your door</h2>
                                </div>
                                <p className="text-lg text-text-body leading-relaxed mb-10">Medikold is Jodhpur&apos;s trusted home healthcare platform, delivering nursing care, pharmacy services, medical equipment, and diagnostics directly to families across the city — seven days a week, every week of the year.</p>

                                <ul className="flex flex-col gap-4 mb-10">
                                    {["Qualified, registered nursing staff available 24/7", "Same-day medicine delivery across Jodhpur", "Clinic-grade medical equipment for rent or purchase"].map((item, i) => (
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
                                            <h4 className="text-xl font-bold text-common-heading mb-1">Medikold Team</h4>
                                            <span className="text-theme-secondary font-medium uppercase tracking-[1px] text-sm">Jodhpur, Rajasthan</span>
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
                            <h2 className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight">Everything we offer</h2>
                        </div>
                        <div className="mk-service-grid mb-16">
                            {[
                                {
                                    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=900&auto=format&fit=crop",
                                    title: "Immediate Care",
                                    desc: "Fast assessment and treatment for minor injuries, fever, infection, and sudden health concerns.",
                                },
                                {
                                    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=900&auto=format&fit=crop",
                                    title: "Diagnostic Center",
                                    desc: "Accurate imaging and lab support with quick reporting to help your doctor make timely decisions.",
                                },
                                {
                                    img: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=900&auto=format&fit=crop",
                                    title: "Pediatric Services",
                                    desc: "Compassionate care for infants and children, including preventive checks and illness management.",
                                },
                            ].map((s, i) => (
                                <article className="mk-service-card" key={i}>
                                    <Link href="/service-details" className="mk-service-media">
                                        <img src={s.img} alt={s.title} />
                                        <h4 className="mk-service-title">{s.title}</h4>
                                    </Link>
                                    <div className="mk-service-body">
                                        <p className="mk-service-copy">{s.desc}</p>
                                        <Link href="/service-details" className="mk-service-cta">
                                            Request this service
                                            <i className="fa-regular fa-arrow-right"></i>
                                        </Link>
                                    </div>
                                </article>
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
                                            <p className="text-lg text-text-body font-medium italic leading-relaxed mb-10 relative z-10">&ldquo;Medikold arranged a nurse for my mother within hours of our call. The care was professional, warm, and everything we hoped for. Having this level of service at home in Jodhpur is truly remarkable.&rdquo;</p>
                                            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                                                <div>
                                                    <h4 className="text-xl font-bold text-common-heading mb-1">Sunita Rajput</h4>
                                                    <span className="text-theme-primary font-bold text-sm tracking-[1px] uppercase">Caregiver, Jodhpur</span>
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
                            <h2 className="text-common-heading text-4xl md:text-5xl font-bold leading-tight mb-6">How Medikold works</h2>
                            <p className="text-lg text-text-body max-w-2xl mx-auto m-0">Getting healthcare at home in Jodhpur is now simple. From the moment you reach out to us, care is just three steps away.</p>
                        </div>
                        <div className="relative">
                            {/* Desktop Line - hidden on mobile */}
                            <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] z-[-1] border-t-2 border-dashed border-gray-300"></div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
                                {[
                                    { icon: "work-icon-1.png", title: "Call or Book Online", desc: "Reach us by phone at +91 91161 46665 or fill our online form — we respond within 15 minutes." },
                                    { icon: "work-icon-2.png", title: "We Match Your Need", desc: "Our team assesses your requirement and assigns the right nurse, medicine, or equipment for your situation." },
                                    { icon: "work-icon-3.png", title: "Care Comes to You", desc: "A qualified professional or delivery arrives at your door — usually the same day, always on time." },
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
                                        <p className="text-text-body text-lg leading-relaxed max-w-sm mx-auto m-0">{w.desc}</p>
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
                            {[
                                { name: "BTL", logo: "https://www.btlnet.com/btl-logo.png" },
                                { name: "InBody", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjEci7n_ERKFFySx5152KpnLBMPeuVN2Jj1w&s" },
                                { name: "Excobio", logo: "https://exosome-rna.com/wp-content/uploads/2022/05/excobio-logo.jpg" },
                                { name: "EMA Aesthetics", logo: "https://a.mktgcdn.com/p/kOemiEWzfkfLGBlRk-iIDjIud-rWSsixJpzT6YcVXEc/308x308.jpg" }
                            ].map((brand, i) => (
                                <div className="w-1/3 md:w-auto flex justify-center hover:opacity-100 transition-opacity" key={i}>
                                    <img src={brand.logo} alt={brand.name} className="max-w-[120px] md:max-w-[150px] object-contain mix-blend-multiply" />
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
