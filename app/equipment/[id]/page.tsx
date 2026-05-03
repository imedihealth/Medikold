import React from "react";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import { equipmentMockData } from "../../data/equipment";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ArrowUpRight } from "lucide-react";

interface EquipmentDetailPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return equipmentMockData.map((equipment) => ({
    id: equipment.id,
  }));
}

export default async function EquipmentDetailPage({ params }: EquipmentDetailPageProps) {
  const resolvedParams = await params;
  const equipment = equipmentMockData.find((eq) => eq.id === resolvedParams.id);

  if (!equipment) {
    notFound();
  }

  return (
    <PageShell headerVariant="solid">
      <main className="font-sans antialiased bg-white text-[#262626] min-h-screen">
        <style dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
          body { font-family: 'Inter', Helvetica, Arial, sans-serif; }
        `}} />

        {/* Back navigation */}
        <div className="pt-24 px-[clamp(24px,5vw,80px)]">
          <Link 
            href="/equipment" 
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#757575] hover:text-[#1c69d4] transition-colors"
          >
            <ChevronLeft size={16} />
            Back to Showcase
          </Link>
        </div>

        {/* Content Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 mt-8 lg:mt-16 border-t border-[#262626]/[0.12]">
          {/* Text Detail */}
          <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[#262626]/[0.12] px-[clamp(32px,6vw,64px)] py-[clamp(48px,8vw,80px)]">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-bold tracking-[0.1em] text-[#bbbbbb]">
                {equipment.id}
              </span>
              <div className="text-[11px] font-normal tracking-[0.14em] uppercase text-[#1c69d4] leading-[1.3]">
                {equipment.tagline}
              </div>
            </div>
            
            <div className="relative h-8 w-32 mb-10 self-start">
              <Image
                src={equipment.logo}
                alt={equipment.partner}
                fill
                className="object-contain object-left grayscale"
              />
            </div>
            
            <h1 className="font-light leading-[1.15] uppercase tracking-[0.01em] text-[clamp(40px,5vw,72px)] text-[#262626] mb-8">
              {equipment.name}
            </h1>
            
            <p className="text-[16px] leading-[1.8] text-[#757575] font-light max-w-[480px] mb-12">
              {equipment.fullDescription || equipment.description}
            </p>

            {equipment.specifications && (
              <div className="mb-10 max-w-[480px]">
                <h3 className="text-[11px] font-bold tracking-[0.1em] text-[#262626] mb-6 uppercase">Technical Specifications</h3>
                <div className="border-t border-[#262626]/[0.12]">
                  {equipment.specifications.map((spec, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:justify-between py-4 border-b border-[#262626]/[0.12] gap-2">
                      <span className="text-[13px] text-[#757575]">{spec.label}</span>
                      <span className="text-[14px] font-medium text-[#262626] sm:text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {equipment.features && (
              <div className="mb-12 max-w-[480px]">
                <h3 className="text-[11px] font-bold tracking-[0.1em] text-[#262626] mb-6 uppercase">Key Features</h3>
                <ul className="space-y-4">
                  {equipment.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="w-1.5 h-1.5 bg-[#1c69d4] mt-2 shrink-0 rounded-none" />
                      <span className="text-[15px] leading-[1.6] text-[#757575] font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-4 px-8 py-4 bg-[#262626] text-white text-[13px] font-bold tracking-[0.14em] uppercase hover:bg-[#1c69d4] transition-all rounded-none shadow-md hover:shadow-xl w-fit"
              >
                Enquire Now
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Image Panel */}
          <div className="relative min-h-[500px] lg:min-h-[800px]">
            <Image
              src={equipment.image}
              alt={equipment.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale-[15%] contrast-[1.06]"
            />
          </div>
        </section>

        {/* Footer */}
        <section className="px-[clamp(36px,6vw,88px)] py-16 bg-[#141414] text-white border-t border-white/[0.08] text-center">
          <div className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#bbbbbb] leading-[1.3] mb-8">
            MEDITEK © 2026
          </div>
          <div className="flex justify-center gap-8 flex-wrap">
            {["Instagram", "LinkedIn", "Vimeo"].map((link) => (
              <a
                key={link}
                href={`#${link}`}
                className="text-[10px] text-white/40 tracking-[0.14em] uppercase font-normal no-underline transition-colors duration-200 hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
