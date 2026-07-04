// ONLY UI CHANGES APPLIED — LOGIC SAME

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "./Breadcrumb";
import Newsletter from "./Newsletter";
import PageShell from "./PageShell";
import RelatedBlogLinks from "./RelatedBlogLinks";
import { SchemaScript } from "./SchemaScript";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import { fetchBlogPosts, getRelevantBlogPosts } from "@/lib/blog-seo";
import type { RootCarePage } from "@/lib/root-care-pages";
import { buildRootCareCanonicalUrl } from "@/lib/root-care-pages";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import type { BreadcrumbItem, LDJsonSchema } from "@/lib/schema";

type CarePageTemplateProps = {
  page: RootCarePage;
};

export function buildCarePageMetadata(page: RootCarePage): Metadata {
  const canonicalUrl = buildRootCareCanonicalUrl(page.slug);

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords].join(", "),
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

export default async function CarePageTemplate({ page }: CarePageTemplateProps) {
  const canonicalUrl = buildRootCareCanonicalUrl(page.slug);
  const blogResponse = await fetchBlogPosts({ limit: 100 });
  const relatedBlogPosts = getRelevantBlogPosts({
    posts: blogResponse.data,
    keywords: [
      page.title,
      page.primaryKeyword,
      ...page.secondaryKeywords,
      ...page.serviceIncludes,
      ...page.idealFor,
      ...page.sections.flatMap((section) => [section.heading, section.body]),
    ],
  });

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", url: BUSINESS_URL },
    { label: page.title, url: canonicalUrl },
  ];

  const serviceSchema: LDJsonSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: page.title,
    headline: page.title,
    description: page.metaDescription,
    url: canonicalUrl,
    about: page.primaryKeyword,
    provider: {
      "@type": "MedicalBusiness",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      telephone: BUSINESS_PHONE[0],
    },
    areaServed: {
      "@type": "City",
      name: "Jodhpur",
    },
  };

  return (
    <PageShell>
      <main>
        <SchemaScript
          id={`${page.slug}-care-page-schema`}
          schema={[
            serviceSchema,
            generateBreadcrumbSchema(breadcrumbItems),
            generateFAQSchema(page.faqItems),
          ]}
        />

        <Breadcrumb
          title={page.title}
          items={[
            { label: "Home", href: "/" },
            { label: page.title },
          ]}
          bgImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1920&auto=format&fit=crop"
        />

        <section className="py-16 bg-white">
          <div className="container">
            <div className="flex flex-col lg:flex-row gap-10 xl:gap-16 items-start">

              {/* LEFT */}
              <div className="w-full lg:w-[65%] xl:w-[68%] min-w-0">

                {/* Header */}
                <div className="mb-10">
                  <span className="inline-block font-bold uppercase tracking-widest text-theme-primary mb-4 text-[13px]">
                    {page.intentLabel}
                  </span>

                  <h1 className="font-extrabold text-slate-900 leading-tight mb-6 text-[42px]">
                    {page.title}
                  </h1>

                  <p className="text-slate-600 leading-relaxed mb-4 text-[18px]">
                    {page.intro}
                  </p>

                  <p className="text-slate-600 leading-relaxed text-[18px]">
                    {page.proofPoint}
                  </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
                  <div className="rounded-2xl border border-slate-200 p-7 bg-slate-50">
                    <h2 className="font-bold text-slate-900 mb-5 text-[20px]">
                      What This Covers
                    </h2>
                    <ul className="flex flex-col gap-[14px]">
                      {page.serviceIncludes.map((item) => (
                        <li key={item} className="flex items-start gap-[12px] text-slate-700 text-[16px]">
                          <span className="text-theme-primary font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-7 bg-slate-50">
                    <h2 className="font-bold text-slate-900 mb-5 text-[20px]">
                      Best For
                    </h2>
                    <ul className="flex flex-col gap-[14px]">
                      {page.idealFor.map((item) => (
                        <li key={item} className="flex items-start gap-[12px] text-slate-700 text-[16px]">
                          <span className="text-theme-primary font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sections */}
                <div className="mb-14">
                  {page.sections.map((section) => (
                    <section key={section.heading} className="mb-9">
                      <h2 className="font-bold text-slate-900 mb-4 text-[28px]">
                        {section.heading}
                      </h2>
                      <p className="text-slate-600 text-[17px] leading-[1.8]">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>

                {/* Keywords */}
                <div className="rounded-2xl mb-14 bg-[#F8FAFC] border border-[#E2E8F0] p-[28px]">
                  <p className="font-semibold text-slate-400 uppercase tracking-widest mb-4 text-[11px]">
                    People also search for
                  </p>

                  <div className="flex flex-wrap gap-[10px]">
                    {[page.primaryKeyword, ...page.secondaryKeywords].map((keyword, i) => (
                      <span
                        key={keyword}
                        className="rounded-lg font-medium text-[14px] px-[16px] py-[8px]"
                        style={{
                          background: i === 0 ? "#4B55FB" : "#fff",
                          color: i === 0 ? "#fff" : "#334155",
                          border: i === 0 ? "none" : "1px solid #CBD5E1",
                        }}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <RelatedBlogLinks posts={relatedBlogPosts} />

                {/* FAQ (UPDATED TO ACCORDION UI) */}
                <section>
                  <div className="mb-8">
                    <span className="inline-block font-bold uppercase tracking-widest text-theme-primary mb-3 text-[13px]">
                      FAQ
                    </span>
                    <h2 className="font-bold text-slate-900 text-[32px]">
                      Common Questions
                    </h2>
                  </div>

                  <div className="flex flex-col gap-[12px]">
                    {page.faqItems.map((faq, index) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl overflow-hidden border border-slate-200 bg-white"
                        {...(index === 0 ? { open: true } : {})}
                      >
                        <summary className="flex justify-between items-center cursor-pointer text-[17px] font-semibold text-slate-800 px-[24px] py-[20px]">
                          <span>{faq.question}</span>
                          <svg
                            className="transition-transform group-open:rotate-180"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 9l-7 7-7-7" stroke="#94A3B8" strokeWidth="2.5" fill="none"/>
                          </svg>
                        </summary>
                        <div className="text-slate-600 text-[16px] px-[24px] pb-[22px] pt-[18px] border-t border-slate-100">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              </div>

              {/* RIGHT SIDEBAR (UPDATED UI) */}
              <aside className="w-full lg:w-[35%] xl:w-[32%] flex-shrink-0">
                <div className="rounded-2xl border border-slate-200 p-7 bg-white lg:sticky lg:top-28 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">

                  <p className="font-bold uppercase tracking-widest text-theme-primary mb-3 text-[12px]">
                    Book This Service
                  </p>

                  <h2 className="font-extrabold text-slate-900 mb-3 text-[22px]">
                    Need help with {page.primaryKeyword.replace("jodhpur", "in Jodhpur")}?
                  </h2>

                  <p className="text-slate-500 mb-6 text-[15px]">
                    Share the patient requirement and our team will help coordinate support.
                  </p>

                  <div className="flex flex-col gap-3 mb-6">
                    <Link href="/appointment" className="fill-btn w-full text-center">
                      Book Appointment
                    </Link>

                    <Link
                      href="tel:+919116146665"
                      className="flex items-center justify-center gap-2 border border-slate-200 rounded-xl text-theme-primary font-bold text-[15px] py-[12px]"
                    >
                      Call +91 91161 46665
                    </Link>
                  </div>

                  <div className="border-t pt-5">
                    <h3 className="font-bold text-slate-900 uppercase text-[12px] mb-3">
                      Related Pages
                    </h3>

                    <div className="flex flex-col gap-2">
                      {page.relatedUrls.map((related) => (
                        <Link
                          key={related.href}
                          href={related.href}
                          className="flex justify-between items-center bg-slate-50 border border-slate-200 rounded-xl px-[16px] py-[13px] text-[15px] font-semibold"
                        >
                          {related.label}
                        </Link>
                      ))}
                    </div>
                  </div>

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
