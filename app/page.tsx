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

export default function Home() {
  return (
    <PageShell headerVariant="transparent">
      <main>
        <BentoHero />
        {/* <FeaturesSection /> */}
        <AboutSection />
        <ServicesSection />
       
        <WhyChooseSection />
        <BrandsSection />
        <TestimonialsSection />
       
        <TeamSection />
        <AppointmentFormSection />
      </main>
    </PageShell>
  );
}
