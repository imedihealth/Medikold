import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import Newsletter from "../components/Newsletter";
import { SchemaScript } from "../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
  HIGH_PRIORITY_JODHPUR_PAGES,
  JODHPUR_KEYWORD_PAGES,
  buildJodhpurCanonicalUrl,
  buildJodhpurPath,
} from "@/lib/jodhpur-keywords";
import { ROOT_CARE_PAGES, buildRootCarePath } from "@/lib/root-care-pages";
import {
  generateBreadcrumbSchema,
  generateItemListSchema,
  generateOfferCatalogSchema,
  generateWebPageSchema,
} from "@/lib/schema";
import type { LDJsonSchema } from "@/lib/schema";

const canonicalUrl = `${BUSINESS_URL}/jodhpur`;

export const metadata: Metadata = {
  title: "Home Healthcare Services in Jodhpur | Medikold",
  description:
    "Explore Medikold's Jodhpur home healthcare services including online pharmacy, medicine delivery, home nursing, doctor visits, lab tests, X-ray, ECG, physiotherapy, equipment rental, and ambulance support.",
  keywords:
    "home healthcare services in Jodhpur, online pharmacy Jodhpur, medicine delivery Jodhpur, home nursing services Jodhpur, doctor at home Jodhpur, lab tests at home Jodhpur, x ray at home in jodhpur",
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: "Home Healthcare Services in Jodhpur | Medikold",
    description:
      "Local home healthcare service hub for high-intent Jodhpur searches across pharmacy, nursing, doctor visits, diagnostics, X-ray, equipment, and ambulance support.",
    url: canonicalUrl,
    type: "website",
  },
};

export default function JodhpurHubPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Jodhpur Services", url: canonicalUrl },
  ]);

  const serviceItems = JODHPUR_KEYWORD_PAGES.map((page) => ({
    name: page.title,
    url: buildJodhpurCanonicalUrl(page.slug),
    description: page.metaDescription,
  }));

  const collectionPageSchema = generateWebPageSchema({
    name: "Home Healthcare Services in Jodhpur",
    url: canonicalUrl,
    description: metadata.description as string,
    pageType: "CollectionPage",
    isPartOf: {
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Medikold Jodhpur Home Healthcare Services",
      numberOfItems: serviceItems.length,
    },
  });
  const itemListSchema = generateItemListSchema(
    "Medikold Jodhpur Home Healthcare Services",
    serviceItems
  );
  const offerCatalogSchema = generateOfferCatalogSchema(
    "Medikold Jodhpur Service Catalog",
    serviceItems
  );

  return (
    <PageShell>
      <main>
        <SchemaScript
          id="jodhpur-service-hub-schema"
          schema={[breadcrumbSchema, collectionPageSchema, itemListSchema, offerCatalogSchema]}
        />

        <Breadcrumb
          title="Home Healthcare Services in Jodhpur"
          items={[
            { label: "Home", href: "/" },
            { label: "Jodhpur Services" },
          ]}
          bgImage="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1920&auto=format&fit=crop"
        />

        <section className="py-20 bg-white">
          <div className="container">

            {/* ── Page header ── */}
            <div style={{ maxWidth: "720px", margin: "0 auto 72px", textAlign: "center" }}>
              <span
                className="inline-block font-bold uppercase text-theme-primary mb-4"
                style={{ fontSize: "13px", letterSpacing: "0.12em" }}
              >
                Jodhpur Services
              </span>
              <h1
                className="font-extrabold text-slate-900 mb-5"
                style={{ fontSize: "48px", lineHeight: "1.1" }}
              >
                Home Healthcare Services in Jodhpur
              </h1>
              <p
                className="text-slate-500"
                style={{ fontSize: "18px", lineHeight: "1.8" }}
              >
                Get professional healthcare at your doorstep — from pharmacy delivery and
                lab tests to nursing care and physiotherapy, all coordinated by {BUSINESS_NAME}.
              </p>
            </div>

            {/* ── Service cards grid ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {JODHPUR_KEYWORD_PAGES.map((page) => (
                <Link
                  key={page.slug}
                  href={buildJodhpurPath(page.slug)}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col"
                  style={{ padding: "28px", textDecoration: "none" }}
                >
                  {/* Title */}
                  <h2
                    className="font-bold text-slate-900 mb-3 group-hover:text-theme-primary transition-colors"
                    style={{ fontSize: "20px", lineHeight: "1.3" }}
                  >
                    {page.title}
                  </h2>

                  {/* Description */}
                  <p
                    className="text-slate-500 mb-6 flex-1"
                    style={{ fontSize: "15px", lineHeight: "1.75" }}
                  >
                    {page.metaDescription}
                  </p>

                  {/* Service link */}
                  <span
                    className="inline-flex items-center gap-1.5 font-bold text-theme-primary group-hover:gap-3 transition-all"
                    style={{ fontSize: "15px" }}
                  >
                    View {page.title}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>

            {/* ── Popular services dark banner ── */}
            <section
              className="rounded-2xl text-white"
              style={{ background: "#0F172A", padding: "52px" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

                {/* Left: copy */}
                <div>
                  <p
                    className="font-bold uppercase text-blue-300 mb-4"
                    style={{ fontSize: "12px", letterSpacing: "0.12em" }}
                  >
                    Most Requested
                  </p>
                  <h2
                    className="font-bold text-white mb-4"
                    style={{ fontSize: "28px", lineHeight: "1.25" }}
                  >
                    Our most popular services in Jodhpur
                  </h2>
                  <p
                    className="text-slate-400 mb-8"
                    style={{ fontSize: "16px", lineHeight: "1.75" }}
                  >
                    These are the services Jodhpur patients book most — available at your
                    doorstep, coordinated by {BUSINESS_NAME}.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl font-bold text-white transition-colors"
                    style={{
                      fontSize: "15px",
                      padding: "14px 26px",
                      background: "#4B55FB",
                    }}
                  >
                    Book a service
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>

                {/* Right: service links using human-readable titles */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {HIGH_PRIORITY_JODHPUR_PAGES.map((page) => (
                    <Link
                      key={page.slug}
                      href={buildJodhpurPath(page.slug)}
                      className="group rounded-xl font-semibold text-white transition-all hover:bg-white/15"
                      style={{
                        fontSize: "16px",
                        padding: "20px 24px",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <span>{page.title}</span>
                      <svg
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="rgba(255,255,255,0.35)" strokeWidth="2.5"
                        strokeLinecap="round" strokeLinejoin="round"
                        className="flex-shrink-0 group-hover:stroke-white transition-colors"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>

              </div>
            </section>

            <section className="mt-16">
              <div style={{ maxWidth: "720px", margin: "0 auto 40px", textAlign: "center" }}>
                <span
                  className="inline-block font-bold uppercase text-theme-primary mb-4"
                  style={{ fontSize: "13px", letterSpacing: "0.12em" }}
                >
                  Specialized Care
                </span>
                <h2
                  className="font-extrabold text-slate-900 mb-4"
                  style={{ fontSize: "36px", lineHeight: "1.15" }}
                >
                  Care guides and recovery support pages
                </h2>
                <p
                  className="text-slate-500"
                  style={{ fontSize: "17px", lineHeight: "1.8" }}
                >
                  Helpful pages for specific home healthcare needs, recovery planning, and nursing support.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {ROOT_CARE_PAGES.map((page) => (
                  <Link
                    key={page.slug}
                    href={buildRootCarePath(page.slug)}
                    className="group rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition-all"
                    style={{ padding: "22px", textDecoration: "none" }}
                  >
                    <p
                      className="font-bold uppercase text-theme-primary mb-3"
                      style={{ fontSize: "11px", letterSpacing: "0.1em" }}
                    >
                      {page.intentLabel}
                    </p>
                    <h3
                      className="font-bold text-slate-900 group-hover:text-theme-primary transition-colors"
                      style={{ fontSize: "18px", lineHeight: "1.35" }}
                    >
                      {page.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </section>

        <Newsletter />
      </main>
    </PageShell>
  );
}
