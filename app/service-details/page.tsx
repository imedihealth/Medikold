import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";

export default function ServiceDetailsPage() {
    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title="Service Details"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Service Details" },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1920&auto=format&fit=crop"
                />

                {/* Service details area start */}
                <section className="service-details-area section-space">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2 mb-15">
                                    <span className="section-subtitle-2 mb-25">DIAGNOSTIC CENTER</span>
                                    <h2 className="section-title">We use X-ray Technology to capture images</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>Morbi quam velit, euismod in imperdiet vitae, elementum et elit. Nunc finibus, felis sit amet sollicitudin sollicitudin, nisi magna feugiat enim, in maximus urna enim ac tortor. Nunc in volutpat ipsum, molestie commodo odio. Quisque auctor nisi mi. Aenean venenatis sapien et interdum interdum.</p>
                                <p>Our dedicated medical professionals bring the highest quality of clinical care directly to your location, equipped with advanced diagnostic tools and extensive experience. We ensure every patient receives personalized attention and comprehensive treatment plans tailored to their specific needs.</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="service-details-thumb mt-80 mb-80">
                                    <img src="/assets/imgs/service/service-big-01.jpg" alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2">
                                    <h2 className="section-title">What do you need to get going?</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>Morbi quam velit, euismod in imperdiet vitae, elementum et elit. Nunc finibus, felis sit amet sollicitudin sollicitudin, nisi magna feugiat enim, in maximus urna enim ac tortor.</p>
                                <p>We recognize that timely medical intervention is critical for successful recovery. Our streamlined protocols allow us to assess, diagnose, and treat conditions efficiently, minimizing unnecessary hospital visits while optimizing patient outcomes.</p>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Service details area end */}

                {/* Benefit area start */}
                <div className="benefit-area theme-bg-2 pt-80 pb-80">
                    <div className="container">
                        <div className="row g-5 justify-content-center">
                            {[
                                { count: 89, label: "Medical Project" },
                                { count: 78, label: "Medical Eng." },
                                { count: 94, label: "Support" },
                                { count: 90, label: "Medicine of Health" },
                            ].map((b, i) => (
                                <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6" key={i}>
                                    <div className="benefit-item text-center">
                                        <div className="benefit-round">
                                            <h3><span className="counter">{b.count}</span>%</h3>
                                            <span className="benefit-count">0{i + 1}</span>
                                        </div>
                                        <div className="benefit-content">
                                            <h3>{b.label}</h3>
                                            <p>Pellentesque commodo lacus at sodales sodales.</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Benefit area end */}

                {/* FAQ area start */}
                <section className="faq__area section-space">
                    <div className="container">
                        <div className="row gy-50 wow fadeInUp" data-wow-delay=".3s">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="faq__content bd-sticky">
                                    <div className="section-title-wrapper-2 mb-15">
                                        <span className="section-subtitle-2 mb-25">Read Faq</span>
                                        <h2 className="section-title">There are many common questions here!</h2>
                                    </div>
                                    <p className="mb-40">Choosing our service means partnering with a healthcare provider that values your well-being, prioritizes transparent communication, and consistently delivers evidence-based clinical excellence.</p>
                                    <a href="/contact" className="fill-btn">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Contact Now<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Contact Now<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="col-xxl-7 col-xl-7 col-lg-6">
                                <div className="bd__faq">
                                    <div className="accordion" id="accordionExample">
                                        {[
                                            { id: "One", q: "What are the required in a portfolio?" },
                                            { id: "Two", q: "What is the research-based assessment?" },
                                            { id: "Three", q: "What are the required in a portfolio?" },
                                            { id: "Four", q: "How to send money online?" },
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
                                                        <p>Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat. placerat. In iaculis arcu eros, eget tempus orci facilisis id.</p>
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
