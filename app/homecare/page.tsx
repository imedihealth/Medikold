import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function HomecarePage() {
    return (
        <PageShell headerVariant="transparent">
            <main>
                <Breadcrumb
                    title="Nursing & Home Care"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Services", href: "/#services" },
                        { label: "Home Care" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?auto=format&fit=crop&q=80&w=1920"
                />

                {/* Service details area start */}
                <section className="service-details-area section-space">
                    <div className="container">
                        <div className="row align-items-center mb-60">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2 mb-15">
                                    <span className="section-subtitle-2 mb-25">NURSING & HOME CARE</span>
                                    <h2 className="section-title">Professional nursing care, in your own home</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>Recovering from surgery, managing a chronic illness, or needing assistance for elderly family members is easier when you're in a familiar environment. We provide qualified nurses and trained caregivers who deliver compassionate care directly to your home.</p>
                                <p>Our 24/7 nursing services ensure that professional medical assistance is always available, reducing stress for both the patient and their loved ones.</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="service-details-thumb mb-80 rounded-[24px] overflow-hidden shadow-lg">
                                    <img src="https://acharyahealth.com/wp-content/uploads/2025/02/lucknow-kanpur-meta.webp" alt="Nursing care at home" className="w-full h-auto object-cover max-h-[500px]" />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2">
                                    <h2 className="section-title">Personalized care plans</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>Every patient has unique needs. We start with a comprehensive assessment to build a personalized care plan. Our nurses handle everything from post-operative care, IV administration, and wound dressing to daily living assistance.</p>
                                <div className="mt-8">
                                    <Link href="/appointment" className="fill-btn">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Request Care<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Request Care<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Service details area end */}

                {/* FAQ area start */}
                <section className="faq__area section-space">
                    <div className="container">
                        <div className="row gy-50 wow fadeInUp" data-wow-delay=".3s">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="faq__content bd-sticky">
                                    <div className="section-title-wrapper-2 mb-15">
                                        <span className="section-subtitle-2 mb-25">Care FAQ</span>
                                        <h2 className="section-title">Common questions about home care</h2>
                                    </div>
                                    <p className="mb-40">Understanding home care services can be overwhelming. Here are some of the most common questions families ask us.</p>
                                    <Link href="/contact" className="fill-btn">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Ask a Question<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Ask a Question<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="col-xxl-7 col-xl-7 col-lg-6">
                                <div className="bd__faq">
                                    <div className="accordion" id="accordionExample">
                                        {[
                                            { id: "One", q: "Are the nurses qualified and registered?", a: "Yes, all our nursing staff are fully qualified, registered professionals who undergo rigorous background checks and continuous training." },
                                            { id: "Two", q: "Can I get a nurse for just a few hours a day?", a: "Absolutely. We offer flexible care plans ranging from 2-hour daily visits to full 24/7 live-in support, depending on your specific requirements." },
                                            { id: "Three", q: "How quickly can care start?", a: "In most cases, we can arrange an initial assessment and commence care services within 24 to 48 hours of your request." },
                                            { id: "Four", q: "Do you handle specialized medical equipment at home?", a: "Yes, our nurses are trained to handle a wide variety of medical equipment including ventilators, oxygen concentrators, and feeding tubes." },
                                        ].map((item, i) => (
                                            <div className="accordion-item" key={item.id}>
                                                <h2 className="accordion-header" id={`sd-heading${item.id}`}>
                                                    <button
                                                        className={`accordion-button${i === 0 ? "" : " collapsed"}`}
                                                        type="button"
                                                        data-bs-toggle="collapse"
                                                        data-bs-target={`#sd-collapse${item.id}`}
                                                        aria-expanded={i === 0 ? "true" : "false"}
                                                        aria-controls={`sd-collapse${item.id}`}
                                                    >
                                                        {item.q}
                                                    </button>
                                                </h2>
                                                <div
                                                    id={`sd-collapse${item.id}`}
                                                    className={`accordion-collapse collapse${i === 0 ? " show" : ""}`}
                                                    aria-labelledby={`sd-heading${item.id}`}
                                                    data-bs-parent="#accordionExample"
                                                >
                                                    <div className="accordion-body">
                                                        <p>{item.a}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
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
