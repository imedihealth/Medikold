import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import Link from "next/link";
import ServiceFaq from "./ServiceFaq";
import { SchemaScript } from "../components/SchemaScript";
import { SERVICE_PAGES } from "@/lib/services";
import {
  HIGH_PRIORITY_JODHPUR_PAGES,
  buildJodhpurCanonicalUrl,
  buildJodhpurPath,
} from "@/lib/jodhpur-keywords";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateItemListSchema,
  generateWebPageSchema,
} from "@/lib/schema";
import type { FAQItem, BreadcrumbItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Medikold services including home nursing, doctor visits, ECG, diagnostics, rehabilitation, and pharmacy support in Jodhpur.",
  alternates: {
    canonical: "/service",
  },
  openGraph: {
    title: "Services",
    description:
      "Explore Medikold services including home nursing, doctor visits, ECG, diagnostics, rehabilitation, and pharmacy support in Jodhpur.",
    url: "/service",
    type: "website",
  },
};

export default function ServicePage() {
  const services = SERVICE_PAGES;
  const localKeywordPages = HIGH_PRIORITY_JODHPUR_PAGES;

  // FAQ data in schema-ready format
  const servicePageFAQs: FAQItem[] = [
    {
      question: "How do I book an appointment?",
      answer:
        "You can book through our online form or call our support team. We will confirm your preferred date, doctor availability, and required documents before your visit.",
    },
    {
      question: "How quickly can home care start?",
      answer:
        "In most cases, initial assessment and service onboarding starts within 24 to 48 hours. Urgent requests are prioritized whenever possible.",
    },
    {
      question: "What should I bring for my first visit?",
      answer:
        "Please carry a valid ID, previous prescriptions or reports, and your insurance details if applicable. This helps our team create a faster and more accurate care plan.",
    },
    {
      question: "Can I consult a specialist online?",
      answer:
        "Yes, selected specialties offer tele-consultation. After booking, you will receive a secure meeting link and guidance for sharing your reports in advance.",
    },
  ];

  // Breadcrumb for navigation schema
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", url: "https://medikold.com" },
    { label: "Services", url: "https://medikold.com/service" },
  ];

  // Generate schemas (server-side)
  const faqSchema = generateFAQSchema(servicePageFAQs);
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const legacyServiceItems = services.map((service) => ({
    name: service.name,
    url: `${BUSINESS_URL}/service/${service.slug}`,
    description: service.shortDescription,
    image: service.image,
  }));
  const localServiceItems = localKeywordPages.map((page) => ({
    name: page.title,
    url: buildJodhpurCanonicalUrl(page.slug),
    description: page.metaDescription,
  }));
  const collectionPageSchema = generateWebPageSchema({
    name: "Medikold Services",
    url: `${BUSINESS_URL}/service`,
    description: metadata.description as string,
    pageType: "CollectionPage",
    isPartOf: {
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
  });
  const itemListSchema = generateItemListSchema("Medikold Service Listings", [
    ...legacyServiceItems,
    ...localServiceItems,
  ]);

  // Legacy format for display state management
  const faqs = [
    {
      id: "One",
      q: "How do I book an appointment?",
      a: "You can book through our online form or call our support team. We will confirm your preferred date, doctor availability, and required documents before your visit.",
    },
    {
      id: "Two",
      q: "How quickly can home care start?",
      a: "In most cases, initial assessment and service onboarding starts within 24 to 48 hours. Urgent requests are prioritized whenever possible.",
    },
    {
      id: "Three",
      q: "What should I bring for my first visit?",
      a: "Please carry a valid ID, previous prescriptions or reports, and your insurance details if applicable. This helps our team create a faster and more accurate care plan.",
    },
    {
      id: "Four",
      q: "Can I consult a specialist online?",
      a: "Yes, selected specialties offer tele-consultation. After booking, you will receive a secure meeting link and guidance for sharing your reports in advance.",
    },
  ];

  return (
    <PageShell>
      <main>
        {/* Inject SEO schemas into page head */}
        <SchemaScript
          schema={[faqSchema, breadcrumbSchema, collectionPageSchema, itemListSchema]}
          id="service-page-schema"
        />

        <Breadcrumb
          title="Service"
          items={[{ label: "Home", href: "/" }, { label: "Service" }]}
          bgImage="https://medikold.com/wp-content/uploads/2024/03/imgpsh_fullsize_anim.jpg"
        />

        {/* Service area */}
        <section className="bg-gray-50 py-24 md:py-32">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="mk-service-grid mb-16">
              {services.map((s) => (
                <article className="mk-service-card" key={s.slug}>
                  <Link
                    href={`/service/${s.slug}`}
                    className="mk-service-media"
                  >
                    <img src={s.image} alt={s.name} />
                    <h4 className="mk-service-title">{s.name}</h4>
                  </Link>
                  <div className="mk-service-body">
                    <p className="mk-service-copy">{s.shortDescription}</p>
                    <Link
                      href={`/service/${s.slug}`}
                      className="mk-service-cta"
                    >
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
                  <span className="fill-btn-normal">
                    View More <i className="fa-regular fa-angle-right ml-1"></i>
                  </span>
                  <span className="fill-btn-hover">
                    View More <i className="fa-regular fa-angle-right ml-1"></i>
                  </span>
                </span>
              </Link>
              <div className="mt-5">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-2 font-bold text-theme-primary"
                  style={{ textDecoration: "none", fontSize: "15px" }}
                >
                  Read service booking FAQs
                  <i className="fa-regular fa-angle-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            {/* Section header */}
            <div
              style={{
                maxWidth: "620px",
                margin: "0 auto 56px",
                textAlign: "center",
              }}
            >
              <span
                className="inline-block font-bold uppercase text-theme-primary mb-4"
                style={{ fontSize: "13px", letterSpacing: "0.12em" }}
              >
                Jodhpur
              </span>
              <h2
                className="font-extrabold text-slate-900 mb-4"
                style={{ fontSize: "38px", lineHeight: "1.15" }}
              >
                Home healthcare across Jodhpur
              </h2>
              <p
                className="text-slate-500"
                style={{ fontSize: "17px", lineHeight: "1.8" }}
              >
                Whether you need a nurse at home, medicine delivered, or a
                doctor visit — Medikold covers all major areas in Jodhpur.
              </p>
            </div>

            {/* Service cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {localKeywordPages.map((page) => (
                <Link
                  key={page.slug}
                  href={buildJodhpurPath(page.slug)}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition-all flex flex-col"
                  style={{ padding: "26px", textDecoration: "none" }}
                >
                  <h3
                    className="font-bold text-slate-900 mb-3 group-hover:text-theme-primary transition-colors"
                    style={{ fontSize: "19px", lineHeight: "1.3" }}
                  >
                    {page.title}
                  </h3>
                  <p
                    className="text-slate-500 flex-1"
                    style={{
                      fontSize: "15px",
                      lineHeight: "1.75",
                      margin: "0 0 20px",
                    }}
                  >
                    {page.metaDescription}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 font-bold text-theme-primary group-hover:gap-3 transition-all"
                    style={{ fontSize: "14px" }}
                  >
                    View {page.title}
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <Link href="/jodhpur" className="fill-btn">
                <span className="fill-btn-inner">
                  <span className="fill-btn-normal">
                    See all Jodhpur services{" "}
                    <i className="fa-regular fa-angle-right ml-1"></i>
                  </span>
                  <span className="fill-btn-hover">
                    See all Jodhpur services{" "}
                    <i className="fa-regular fa-angle-right ml-1"></i>
                  </span>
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
                    <span className="fill-btn-normal">
                      Know More{" "}
                      <i className="fa-regular fa-angle-right ml-1"></i>
                    </span>
                    <span className="fill-btn-hover">
                      Know More{" "}
                      <i className="fa-regular fa-angle-right ml-1"></i>
                    </span>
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
                  Find answers to frequently asked questions about our medical
                  services, Know Mores, and billing.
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
                <ServiceFaq initialOpenId="One" items={faqs} />
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>
    </PageShell>
  );
}
