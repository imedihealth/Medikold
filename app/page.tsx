import type { Metadata } from "next";
import { SchemaScript } from "./components/SchemaScript";
import PageShell from "./components/PageShell";
import BentoHero from "./components/home/BentoHero";
import FeaturesSection from "./components/home/FeaturesSection";
import AboutSection from "./components/home/AboutSection";
import ServicesSection from "./components/home/ServicesSection";
import AppointmentCTASection from "./components/home/AppointmentCTASection";
import WhyChooseSection from "./components/home/WhyChooseSection";
import BrandsSection from "./components/home/BrandsSection";
import TestimonialsSection from "./components/home/TestimonialsSection";
import SkillSection from "./components/home/SkillSection";
import TeamSection from "./components/home/TeamSection";
import AppointmentFormSection from "./components/home/AppointmentFormSection";
import BlogSection from "./components/home/BlogSection";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
  JODHPUR_KEYWORD_PAGES,
  buildJodhpurCanonicalUrl,
} from "@/lib/jodhpur-keywords";
import {
  generateItemListSchema,
  generateOfferCatalogSchema,
  generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Home Healthcare Services in Jodhpur",
  description:
    "Book home healthcare services in Jodhpur with Medikold including home nursing, doctor at home, online pharmacy, medicine delivery, lab tests, X-ray, ECG, and patient-care support.",
  keywords:
    "home healthcare services in Jodhpur, home nursing services Jodhpur, doctor at home Jodhpur, online pharmacy Jodhpur, medicine delivery Jodhpur, lab tests at home Jodhpur, x ray at home in jodhpur",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Home Healthcare Services in Jodhpur",
    description:
      "Book home nursing, doctor visits, ECG, X-ray, pharmacy delivery, diagnostics, and patient-care services at home with Medikold.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Healthcare Services in Jodhpur",
    description:
      "Book home nursing, doctor visits, ECG, X-ray, pharmacy delivery, diagnostics, and patient-care services at home with Medikold.",
  },
};

export default function Home() {
  const homepageServiceItems = JODHPUR_KEYWORD_PAGES.slice(0, 12).map((page) => ({
    name: page.title,
    url: buildJodhpurCanonicalUrl(page.slug),
    description: page.metaDescription,
  }));
  const homepageSchema = generateWebPageSchema({
    name: "Home Healthcare Services in Jodhpur",
    url: BUSINESS_URL,
    description: metadata.description as string,
    pageType: "MedicalWebPage",
    isPartOf: {
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
    },
    about: {
      "@type": "MedicalBusiness",
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      areaServed: {
        "@type": "City",
        name: "Jodhpur",
      },
    },
  });
  const serviceCatalogSchema = generateOfferCatalogSchema(
    "Medikold Home Healthcare Services in Jodhpur",
    homepageServiceItems
  );
  const serviceItemListSchema = generateItemListSchema(
    "Homepage Healthcare Services Carousel",
    homepageServiceItems
  );

  return (
    <PageShell headerVariant="transparent">
      <main>
        <SchemaScript
          id="homepage-aeo-schema"
          schema={[homepageSchema, serviceCatalogSchema, serviceItemListSchema]}
        />
        <BentoHero />
         <ServicesSection />
        {/* <FeaturesSection /> */}
        <AboutSection />
       
       
        <WhyChooseSection />
        <TestimonialsSection />
       
        
        <AppointmentFormSection />
      </main>
    </PageShell>
  );
}
