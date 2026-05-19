import type { Metadata } from "next";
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
  return (
    <PageShell headerVariant="transparent">
      <main>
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
