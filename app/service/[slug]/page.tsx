import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import FaqAccordion from "../../components/FaqAccordion";
import RelatedBlogLinks from "../../components/RelatedBlogLinks";
import { SchemaScript } from "../../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import { fetchBlogPosts, getRelevantBlogPosts } from "@/lib/blog-seo";
import {
    generateFAQSchema,
    generateBreadcrumbSchema,
} from "@/lib/schema";
import type { BreadcrumbItem, LDJsonSchema } from "@/lib/schema";
import {
    SERVICE_PAGES,
    SERVICE_PAGE_BY_SLUG,
    buildServiceCanonicalUrl,
} from "@/lib/services";

type ServiceSlugPageProps = {
    params: Promise<{ slug: string }>;
};

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
    return SERVICE_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: ServiceSlugPageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = SERVICE_PAGE_BY_SLUG.get(slug);

    if (!service) {
        return {
            title: "Service Not Found",
            description: "The requested service page could not be found.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const title = `${service.name} in Jodhpur | ${BUSINESS_NAME}`;
    const canonicalUrl = buildServiceCanonicalUrl(service.slug);

    return {
        title,
        description: service.seoDescription,
        keywords: service.keywords.join(", "),
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title,
            description: service.seoDescription,
            url: canonicalUrl,
            type: "website",
            images: [
                {
                    url: service.image,
                    alt: `${service.name} by ${BUSINESS_NAME}`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: service.seoDescription,
            images: [service.image],
        },
    };
}

export default async function ServiceSlugPage({ params }: ServiceSlugPageProps) {
    const { slug } = await params;
    const service = SERVICE_PAGE_BY_SLUG.get(slug);

    if (!service) {
        notFound();
    }

    const blogResponse = await fetchBlogPosts({ limit: 100 });
    const relatedBlogPosts = getRelevantBlogPosts({
        posts: blogResponse.data,
        keywords: [
            service.name,
            service.seoDescription,
            ...service.keywords,
            ...service.detailParagraphs,
        ],
    });

    const canonicalUrl = buildServiceCanonicalUrl(service.slug);
    const breadcrumbItems: BreadcrumbItem[] = [
        { label: "Home", url: BUSINESS_URL },
        { label: "Services", url: `${BUSINESS_URL}/service` },
        { label: service.name, url: canonicalUrl },
    ];

    const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
    const faqSchema = generateFAQSchema(service.faqItems);
    const serviceSchema: LDJsonSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.name,
        description: service.seoDescription,
        serviceType: service.name,
        url: canonicalUrl,
        image: service.image,
        areaServed: {
            "@type": "City",
            name: "Jodhpur",
        },
        provider: {
            "@type": "MedicalBusiness",
            name: BUSINESS_NAME,
            url: BUSINESS_URL,
            telephone: BUSINESS_PHONE[0],
        },
        availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: canonicalUrl,
        },
    };

    const faqItems = service.faqItems.map((item, index) => ({
        id: String(index + 1),
        q: item.question,
        a: item.answer,
    }));

    return (
        <PageShell>
            <main>
                <SchemaScript
                    schema={[serviceSchema, breadcrumbSchema, faqSchema]}
                    id={`${service.slug}-schema`}
                />

                <Breadcrumb
                    title={service.name}
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Services", href: "/service" },
                        { label: service.name },
                    ]}
                    bgImage="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1920&auto=format&fit=crop"
                />

                <section className="service-details-area section-space">
                    <div className="container">
                        <div className="row gy-50 align-items-center">
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="section-title-wrapper-2 mb-15">
                                    <span className="section-subtitle-2 mb-25">SERVICE DETAILS</span>
                                    <h2 className="section-title">{service.name}</h2>
                                </div>
                                <p>{service.detailParagraphs[0]}</p>
                                <p>{service.detailParagraphs[1]}</p>
                                <Link href="/appointment" className="fill-btn mt-30 inline-flex">
                                    <span className="fill-btn-inner">
                                        <span className="fill-btn-normal">Book Appointment<i className="fa-regular fa-angle-right"></i></span>
                                        <span className="fill-btn-hover">Book Appointment<i className="fa-regular fa-angle-right"></i></span>
                                    </span>
                                </Link>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6">
                                <div className="service-details-thumb w-img">
                                    <img
                                        src={service.image}
                                        alt={`${service.name} service by ${BUSINESS_NAME}`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="pb-20 bg-white">
                    <div className="container">
                        <RelatedBlogLinks posts={relatedBlogPosts} />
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
                                        initialOpenId={faqItems[0]?.id}
                                        items={faqItems}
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
