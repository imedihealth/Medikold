import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import Breadcrumb from "../components/Breadcrumb";
import FaqAccordion from "../components/FaqAccordion";
import { SchemaScript } from "../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_URL } from "@/lib/business-config";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
} from "@/lib/schema";
import type { BreadcrumbItem, FAQItem } from "@/lib/schema";

const FAQ_URL = `${BUSINESS_URL}/faq`;

const faqItems: FAQItem[] = [
  {
    question: "Which home healthcare services does Medikold provide in Jodhpur?",
    answer:
      "Medikold helps with home nursing, doctor at home, medicine delivery, online pharmacy, lab tests, blood tests, ECG, X-ray at home, injections, wound dressing, physiotherapy, senior care, oxygen cylinder rental, hospital bed rental, and related home healthcare support in Jodhpur.",
  },
  {
    question: "How do I book a home healthcare service?",
    answer:
      "You can book a service through the appointment page, contact page, phone call, or WhatsApp. The Medikold team confirms the patient details, location, service requirement, preferred time, and any prescription or report needed.",
  },
  {
    question: "Is Medikold available across Jodhpur?",
    answer:
      "Medikold serves major residential areas in and around Jodhpur. Exact availability depends on the service type, patient location, time slot, and team availability.",
  },
  {
    question: "Can I book a doctor visit at home in Jodhpur?",
    answer:
      "Yes. Medikold can help coordinate doctor home visits for consultation, follow-up care, elderly patients, fever or weakness, and home healthcare planning based on availability.",
  },
  {
    question: "Can lab tests, blood tests, ECG, and X-ray be done at home?",
    answer:
      "Yes. Medikold supports home diagnostics such as lab tests, blood sample collection, ECG at home, and X-ray at home where available and medically appropriate.",
  },
  {
    question: "Do I need a prescription for injections or X-ray at home?",
    answer:
      "A prescription or doctor recommendation is preferred for injections and X-ray services because these should be performed only when clinically required and with correct instructions.",
  },
  {
    question: "Can I rent medical equipment like oxygen cylinders or hospital beds?",
    answer:
      "Yes. Medikold can help coordinate medical equipment rental such as oxygen cylinders, hospital beds, wheelchairs, and related patient-care equipment based on availability.",
  },
  {
    question: "Is home nursing useful after surgery?",
    answer:
      "Yes. Home nursing is commonly used after surgery for vitals monitoring, medication support, wound dressing coordination, mobility support, and patient recovery supervision.",
  },
  {
    question: "How quickly can a service start?",
    answer:
      "Many requests can be confirmed the same day, but timing depends on service urgency, location, required professional, and available slots.",
  },
  {
    question: "How can I contact Medikold quickly?",
    answer: `You can call Medikold at ${BUSINESS_PHONE[0]} or use the contact and appointment pages to request a callback or service confirmation.`,
  },
];

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Medikold home healthcare services in Jodhpur, including home nursing, doctor visits, diagnostics, X-ray, ECG, injections, medicine delivery, and equipment rental.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | Medikold",
    description:
      "Answers to common questions about Medikold home healthcare, diagnostics, pharmacy, nursing, doctor visits, and equipment rental in Jodhpur.",
    url: FAQ_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Medikold",
    description:
      "Answers to common questions about Medikold home healthcare services in Jodhpur.",
  },
};

export default function FAQPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", url: BUSINESS_URL },
    { label: "FAQ", url: FAQ_URL },
  ];
  const accordionItems = faqItems.map((item, index) => ({
    id: String(index + 1),
    q: item.question,
    a: item.answer,
  }));
  const faqSchema = generateFAQSchema(faqItems);
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const webpageSchema = generateWebPageSchema({
    name: "Frequently Asked Questions",
    url: FAQ_URL,
    description: metadata.description as string,
    pageType: "WebPage",
    isPartOf: {
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
    mainEntity: faqSchema,
  });

  return (
    <PageShell>
      <main>
        <SchemaScript
          id="faq-page-schema"
          schema={[webpageSchema, breadcrumbSchema, faqSchema]}
        />

        <Breadcrumb
          title="Frequently Asked Questions"
          items={[
            { label: "Home", href: "/" },
            { label: "FAQ" },
          ]}
          bgImage="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1920&auto=format&fit=crop"
        />

        <style>{`
          .mk-faq-page {
            background: #fff;
          }

          .mk-faq-page .mk-faq-kicker {
            display: inline-block;
            font-size: 13px;
            line-height: 1;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            font-weight: 800;
            color: #4B55FB;
            margin-bottom: 16px;
          }

          .mk-faq-page .mk-faq-title {
            font-size: clamp(34px, 4vw, 52px);
            line-height: 1.08;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 16px;
            letter-spacing: 0;
          }

          .mk-faq-page .mk-faq-lead {
            font-size: 18px;
            line-height: 1.75;
            color: #64748b;
            max-width: 720px;
            margin: 0 auto;
          }

          .mk-faq-page .mk-faq-panel {
            border: 1px solid #dbe3ef;
            background: #f8fafc;
            border-radius: 18px;
            padding: clamp(16px, 2vw, 28px);
            margin-bottom: 32px;
          }

          .mk-faq-page .accordion {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .mk-faq-page .accordion-item {
            border: 1px solid #dbe3ef;
            border-radius: 12px;
            overflow: hidden;
            background: #fff;
          }

          .mk-faq-page .accordion-button {
            width: 100%;
            min-height: 56px;
            padding: 17px 18px;
            font-size: 16px;
            line-height: 1.35;
            font-weight: 800;
            color: #0f172a;
            background: #fff;
            text-align: left;
            box-shadow: none;
          }

          .mk-faq-page .accordion-button:not(.collapsed) {
            color: #172554;
            background: #dbeafe;
          }

          .mk-faq-page .accordion-body {
            padding: 18px;
            border-top: 1px solid #e2e8f0;
          }

          .mk-faq-page .accordion-body p {
            font-size: 17px;
            line-height: 1.75;
            color: #475569;
            margin: 0;
          }

          .mk-faq-page .mk-faq-card {
            border: 1px solid #dbe3ef;
            border-radius: 16px;
            background: #fff;
            padding: 24px;
            text-decoration: none;
            transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
          }

          .mk-faq-page .mk-faq-card:hover {
            border-color: #b9c8ff;
            box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
            transform: translateY(-2px);
          }

          .mk-faq-page .mk-faq-card h2 {
            font-size: 21px;
            line-height: 1.25;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 10px;
          }

          .mk-faq-page .mk-faq-card p {
            font-size: 16px;
            line-height: 1.7;
            color: #64748b;
            margin: 0;
          }

          @media (max-width: 640px) {
            .mk-faq-page {
              padding-top: 56px;
            }

            .mk-faq-page .mk-faq-title {
              font-size: 32px;
            }

            .mk-faq-page .mk-faq-lead {
              font-size: 16px;
            }

            .mk-faq-page .accordion-button {
              font-size: 15px;
              padding: 16px;
            }

            .mk-faq-page .accordion-body p {
              font-size: 16px;
            }
          }
        `}</style>

        <section className="mk-faq-page py-20 md:py-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
              <span className="mk-faq-kicker">
                Help Center
              </span>
              <h1 className="mk-faq-title">
                Common questions about Medikold services
              </h1>
              <p className="mk-faq-lead">
                Quick answers about booking home healthcare, diagnostics,
                pharmacy, nursing, doctor visits, and equipment support in Jodhpur.
              </p>
            </div>

            <div className="mk-faq-panel">
              <FaqAccordion items={accordionItems} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/jodhpur"
                className="mk-faq-card"
              >
                <h2>Browse services</h2>
                <p>
                  Explore all home healthcare services available in Jodhpur.
                </p>
              </Link>
              <Link
                href="/appointment"
                className="mk-faq-card"
              >
                <h2>Book appointment</h2>
                <p>
                  Request a callback or schedule a home healthcare visit.
                </p>
              </Link>
              <Link
                href="/contact"
                className="mk-faq-card"
              >
                <h2>Contact Medikold</h2>
                <p>
                  Talk to the team for service availability and urgent support.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
