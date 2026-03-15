import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";
import FaqAccordion from "../components/FaqAccordion";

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
                                <p>Our diagnostic unit provides digital X-ray imaging with strict radiation safety protocols and same-day reporting for most routine scans. Every study is reviewed by qualified radiology professionals to ensure accurate, dependable results for your treating doctor.</p>
                                <p>Our dedicated medical professionals bring the highest quality of clinical care directly to your location, equipped with advanced diagnostic tools and extensive experience. We ensure every patient receives personalized attention and comprehensive treatment plans tailored to their specific needs.</p>
                            </div>
                        </div>
                        {/* <div className="row">
                            <div className="col-12">
                                <div className="service-details-thumb mt-80 mb-80">
                                    <img src="https://images.unsplash.com/photo-1666214276372-24e331683e78?q=80&w=1400&auto=format&fit=crop" alt="Radiology imaging room" />
                                </div>
                            </div>
                        </div> */}
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2">
                                    <h2 className="section-title">What do you need to get going?</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>To get started, bring your doctor referral (if available), previous scan reports, and a valid ID. Our team will guide you through registration, scan preparation, and post-scan instructions so the process stays simple and stress-free.</p>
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
                                            <p>Quality-assured diagnostics and compassionate care for every patient.</p>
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
                                    <Link href="/contact" className="fill-btn">
                                        <span className="fill-btn-inner">
                                            <span className="fill-btn-normal">Contact Now<i className="fa-regular fa-angle-right"></i></span>
                                            <span className="fill-btn-hover">Contact Now<i className="fa-regular fa-angle-right"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="col-xxl-7 col-xl-7 col-lg-6">
                                <div className="bd__faq">
                                    <FaqAccordion
                                        initialOpenId="One"
                                        items={[
                                            {
                                                id: "One",
                                                q: "Do I need a doctor referral for an X-ray?",
                                                a: "For most diagnostic scans, a referral helps us perform the correct study quickly. If you do not have one, our front desk can guide you on the required steps based on your symptoms.",
                                            },
                                            {
                                                id: "Two",
                                                q: "How long does the scan and report take?",
                                                a: "Routine X-ray scans usually take 10 to 20 minutes. Preliminary updates are often available the same day, while finalized reports are shared after radiologist review.",
                                            },
                                            {
                                                id: "Three",
                                                q: "Is X-ray imaging safe?",
                                                a: "Yes. We use modern low-dose digital equipment and follow strict safety standards. Our technicians minimize exposure while maintaining image quality for accurate diagnosis.",
                                            },
                                            {
                                                id: "Four",
                                                q: "Can I collect reports online?",
                                                a: "Yes. Depending on your selected service package, reports can be shared digitally via secure channels, and physical copies remain available at the center if needed.",
                                            },
                                        ]}
                                    />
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
