import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Breadcrumb from "../../components/Breadcrumb";
import Newsletter from "../../components/Newsletter";
import RelatedBlogLinks from "../../components/RelatedBlogLinks";
import { SchemaScript } from "../../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import { fetchBlogPosts, getRelevantBlogPosts } from "@/lib/blog-seo";
import {
  JODHPUR_KEYWORD_PAGE_BY_SLUG,
  JODHPUR_KEYWORD_PAGES,
  buildJodhpurCanonicalUrl,
  buildJodhpurPath,
} from "@/lib/jodhpur-keywords";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import type { BreadcrumbItem, LDJsonSchema } from "@/lib/schema";

type JodhpurSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return JODHPUR_KEYWORD_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: JodhpurSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = JODHPUR_KEYWORD_PAGE_BY_SLUG.get(slug);

  if (!page) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = buildJodhpurCanonicalUrl(page.slug);
  const keywords = [
    page.primaryKeyword,
    ...page.secondaryKeywords,
    ...page.longTailKeywords,
  ];

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: keywords.join(", "),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: `${BUSINESS_URL}/medikold-2.png`,
          alt: `${page.title} by ${BUSINESS_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function JodhpurSlugPage({ params }: JodhpurSlugPageProps) {
  const { slug } = await params;
  const page = JODHPUR_KEYWORD_PAGE_BY_SLUG.get(slug);

  if (!page) notFound();

  const blogResponse = await fetchBlogPosts({ limit: 100 });
  const canonicalUrl = buildJodhpurCanonicalUrl(page.slug);
  const relatedPages = page.relatedSlugs
    .map((relatedSlug) => JODHPUR_KEYWORD_PAGE_BY_SLUG.get(relatedSlug))
    .filter(Boolean);
  const relatedBlogPosts = getRelevantBlogPosts({
    posts: blogResponse.data,
    keywords: [
      page.title,
      page.primaryKeyword,
      ...page.secondaryKeywords,
      ...page.longTailKeywords,
      ...page.serviceIncludes,
      ...page.idealFor,
    ],
  });

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", url: BUSINESS_URL },
    { label: "Jodhpur Services", url: `${BUSINESS_URL}/jodhpur` },
    { label: page.title, url: canonicalUrl },
  ];

  const serviceSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.primaryKeyword,
    description: page.metaDescription,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    isPartOf: {
      "@type": "WebSite",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
    audience: {
      "@type": "PeopleAudience",
      geographicArea: {
        "@type": "City",
        name: "Jodhpur",
      },
      requiredMinAge: 0,
    },
    areaServed: {
      "@type": "City",
      name: "Jodhpur",
      containedInPlace: {
        "@type": "State",
        name: "Rajasthan",
      },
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
      servicePhone: BUSINESS_PHONE[0],
      availableLanguage: ["English", "Hindi"],
    },
    serviceOutput: page.serviceIncludes.map((item) => ({
      "@type": "Thing",
      name: item,
    })),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      areaServed: "Jodhpur, Rajasthan",
      url: canonicalUrl,
    },
  };

  const serviceWebPageSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: page.title,
    headline: page.title,
    description: page.metaDescription,
    url: canonicalUrl,
    inLanguage: "en-IN",
    mainEntity: serviceSchema,
    about: {
      "@type": "Service",
      name: page.title,
      serviceType: page.primaryKeyword,
    },
  };

  const faqItems = page.faqItems.map((item, index) => ({
    id: String(index + 1),
    q: item.question,
    a: item.answer,
  }));

  return (
    <PageShell>
      <main>
        <SchemaScript
          id={`${page.slug}-local-service-schema`}
          schema={[
            serviceWebPageSchema,
            serviceSchema,
            generateBreadcrumbSchema(breadcrumbItems),
            generateFAQSchema(page.faqItems),
          ]}
        />

        <Breadcrumb
          title={page.title}
          items={[
            { label: "Home", href: "/" },
            { label: "Jodhpur Services", href: "/jodhpur" },
            { label: page.title },
          ]}
          bgImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1920&auto=format&fit=crop"
        />

        {/* ── MAIN CONTENT AREA ── */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="flex flex-col lg:flex-row gap-10 xl:gap-16 items-start">

              {/* ── LEFT: MAIN ARTICLE ── */}
              <div className="w-full lg:w-[65%] xl:w-[68%] min-w-0">

                {/* Page header */}
                <div className="mb-10">
                  <span
                    className="inline-block font-bold uppercase tracking-widest text-theme-primary mb-4"
                    style={{ fontSize: "13px", letterSpacing: "0.1em" }}
                  >
                    Jodhpur Home Healthcare
                  </span>
                  <h1
                    className="font-extrabold text-slate-900 leading-tight mb-6"
                    style={{ fontSize: "42px", lineHeight: "1.15" }}
                  >
                    {page.title}
                  </h1>
                  <p
                    className="text-slate-600 leading-relaxed mb-4"
                    style={{ fontSize: "18px", lineHeight: "1.75" }}
                  >
                    {page.intro}
                  </p>
                  <p
                    className="text-slate-600 leading-relaxed"
                    style={{ fontSize: "18px", lineHeight: "1.75" }}
                  >
                    {page.proofPoint}
                  </p>
                </div>

                {/* Service Includes / Best For cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
                  <div className="rounded-2xl border border-slate-200 p-7 bg-slate-50">
                    <h2
                      className="font-bold text-slate-900 mb-5"
                      style={{ fontSize: "20px" }}
                    >
                      Service Includes
                    </h2>
                    <ul className="m-0 p-0 list-none" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {page.serviceIncludes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start text-slate-700"
                          style={{ fontSize: "16px", gap: "12px" }}
                        >
                          <span className="text-theme-primary font-bold flex-shrink-0" style={{ marginTop: "2px" }}>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-7 bg-slate-50">
                    <h2
                      className="font-bold text-slate-900 mb-5"
                      style={{ fontSize: "20px" }}
                    >
                      Best For
                    </h2>
                    <ul className="m-0 p-0 list-none" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {page.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start text-slate-700"
                          style={{ fontSize: "16px", gap: "12px" }}
                        >
                          <span className="text-theme-primary font-bold flex-shrink-0" style={{ marginTop: "2px" }}>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* ── People also search for — SEO tag strip, looks editorial ── */}
                <div
                  className="rounded-2xl mb-14"
                  style={{
                    background: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    padding: "28px 32px",
                  }}
                >
                  <p
                    className="font-semibold text-slate-400 uppercase tracking-widest mb-4"
                    style={{ fontSize: "11px", letterSpacing: "0.12em" }}
                  >
                    People also search for
                  </p>
                  <div className="flex flex-wrap" style={{ gap: "10px" }}>
                    {[page.primaryKeyword, ...page.secondaryKeywords, ...page.longTailKeywords].map(
                      (keyword, i) => (
                        <span
                          key={keyword}
                          className="rounded-lg font-medium"
                          style={{
                            fontSize: "14px",
                            padding: "8px 16px",
                            lineHeight: "1",
                            background: i === 0 ? "#4B55FB" : "#fff",
                            color: i === 0 ? "#fff" : "#334155",
                            border: i === 0 ? "none" : "1px solid #CBD5E1",
                          }}
                        >
                          {keyword}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <RelatedBlogLinks posts={relatedBlogPosts} />

                {/* ── FAQ ── */}
                <section>
                  <div className="mb-8">
                    <span
                      className="inline-block font-bold uppercase tracking-widest text-theme-primary mb-3"
                      style={{ fontSize: "13px", letterSpacing: "0.1em" }}
                    >
                      FAQ
                    </span>
                    <h2
                      className="font-bold text-slate-900"
                      style={{ fontSize: "32px", lineHeight: "1.2" }}
                    >
                      Common Questions
                    </h2>
                  </div>

                  {/* Custom FAQ — explicit px sizes to override base stylesheet */}
                  <div className="flex flex-col" style={{ gap: "12px" }}>
                    {faqItems.map((item) => (
                      <details
                        key={item.id}
                        className="group rounded-2xl overflow-hidden"
                        style={{ border: "1px solid #E2E8F0", background: "#fff" }}
                        {...(item.id === faqItems[0]?.id ? { open: true } : {})}
                      >
                        <summary
                          className="flex items-center justify-between cursor-pointer font-semibold text-slate-800 select-none"
                          style={{
                            fontSize: "17px",
                            padding: "20px 24px",
                            listStyle: "none",
                            gap: "16px",
                          }}
                        >
                          <span>{item.q}</span>
                          {/* chevron rotates via CSS */}
                          <svg
                            className="flex-shrink-0 transition-transform duration-300 group-open:rotate-180"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#94A3B8"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <div
                          className="text-slate-600 leading-relaxed"
                          style={{
                            fontSize: "16px",
                            lineHeight: "1.75",
                            padding: "0 24px 22px",
                            borderTop: "1px solid #F1F5F9",
                            paddingTop: "18px",
                          }}
                        >
                          {item.a}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              </div>

              {/* ── RIGHT: STICKY SIDEBAR ── */}
              <aside className="w-full lg:w-[35%] xl:w-[32%] flex-shrink-0">
                <div
                  className="rounded-2xl border border-slate-200 p-7 bg-white lg:sticky lg:top-28"
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
                >
                  {/* Label */}
                  <p
                    className="font-bold uppercase tracking-widest text-theme-primary mb-3"
                    style={{ fontSize: "12px", letterSpacing: "0.1em" }}
                  >
                    Book This Service
                  </p>

                  {/* Heading */}
                  <h2
                    className="font-extrabold text-slate-900 mb-3 leading-snug"
                    style={{ fontSize: "22px", lineHeight: "1.3" }}
                  >
                    Need {page.primaryKeyword.replace("jodhpur", "in Jodhpur")}?
                  </h2>

                  {/* Sub-copy */}
                  <p
                    className="text-slate-500 mb-6 leading-relaxed"
                    style={{ fontSize: "15px", lineHeight: "1.65" }}
                  >
                    Share the patient requirement and Medikold will help coordinate
                    the right home healthcare support.
                  </p>

                  {/* CTA buttons */}
                  <div className="flex flex-col gap-3 mb-6">
                    <Link href="/appointment" className="fill-btn w-full text-center">
                      <span className="fill-btn-inner">
                        <span className="fill-btn-normal">
                          Book Appointment
                          <i className="fa-regular fa-angle-right ml-1" />
                        </span>
                        <span className="fill-btn-hover">
                          Book Appointment
                          <i className="fa-regular fa-angle-right ml-1" />
                        </span>
                      </span>
                    </Link>
                    <Link
                      href="tel:+919116146665"
                      className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-theme-primary font-bold"
                      style={{ fontSize: "15px", padding: "12px 16px" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      Call +91 91161 46665
                    </Link>
                  </div>

                  {/* Related services */}
                  {relatedPages.length > 0 && (
                    <div className="border-t border-slate-100 pt-5">
                      <h3
                        className="font-bold text-slate-900 uppercase tracking-wide mb-3"
                        style={{ fontSize: "12px", letterSpacing: "0.08em" }}
                      >
                        Related Services
                      </h3>
                      <div className="flex flex-col gap-2">
                        {relatedPages.map((related) => (
                          <Link
                            key={related!.slug}
                            href={buildJodhpurPath(related!.slug)}
                            className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 hover:text-theme-primary hover:border-theme-primary/30 transition-colors group font-semibold text-slate-800"
                            style={{ fontSize: "15px", padding: "13px 16px" }}
                          >
                            <span>{related!.title}</span>
                            <svg
                              className="text-slate-400 group-hover:text-theme-primary transition-colors flex-shrink-0 ml-2"
                              width="14" height="14" viewBox="0 0 24 24" fill="none"
                              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                            >
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>

            </div>
          </div>
        </section>

        <Newsletter />
      </main>
    </PageShell>
  );
}
