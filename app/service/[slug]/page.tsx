import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";

type ServiceSlugPageProps = {
    params: {
        slug: string;
    };
};

function formatSlug(slug: string) {
    return decodeURIComponent(slug)
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export default function ServiceSlugPage({ params }: ServiceSlugPageProps) {
    const serviceName = formatSlug(params.slug);

    return (
        <PageShell>
            <main>
                <Breadcrumb
                    title={serviceName}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Service", href: "/service" },
                        { label: serviceName },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="service-details-area section-space">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2 mb-15">
                                    <span className="section-subtitle-2 mb-25">SERVICE DETAILS</span>
                                    <h2 className="section-title">{serviceName}</h2>
                                </div>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <p>Our {serviceName.toLowerCase()} service is designed for safe, timely, and reliable delivery of care at home.</p>
                                <p>Each visit follows clear clinical protocols and is supported by our operations team for scheduling, follow-up, and patient support.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="faq__area section-space">
                    <div className="container">
                        <div className="row gy-50">
                            <div className="col-xxl-5 col-xl-5 col-lg-6">
                                <div className="faq__content bd-sticky">
                                    <div className="section-title-wrapper-2 mb-15">
                                        <span className="section-subtitle-2 mb-25">Read Faq</span>
                                        <h2 className="section-title">Common Questions</h2>
                                    </div>
                                    <p className="mb-40">Answers to frequent questions about this service, preparation, timelines, and support.</p>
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
                                                q: "How do I book this service?",
                                                a: "You can book directly from our website or by calling our support team.",
                                            },
                                            {
                                                id: "Two",
                                                q: "How quickly can this be scheduled?",
                                                a: "Most service requests are scheduled the same day depending on availability.",
                                            },
                                            {
                                                id: "Three",
                                                q: "Is this available across Jodhpur?",
                                                a: "Yes, our team serves major areas in and around Jodhpur.",
                                            },
                                        ]}
                                    />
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
