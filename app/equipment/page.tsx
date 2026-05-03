import React from "react";
import PageShell from "../components/PageShell";
import Hero from "../components/equipment/Hero";
import PartnerSection, { Equipment } from "../components/equipment/PartnerSection";

import { equipmentMockData } from "../data/equipment";

export default function EquipmentShowcasePage() {
  return (
    <PageShell headerVariant="transparent">
      <main className="font-sans antialiased overflow-hidden bg-[#141414]">
        <style dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
          body { font-family: 'Inter', Helvetica, Arial, sans-serif; }
        `}} />
        
        <Hero />
        <PartnerSection equipments={equipmentMockData} />
        
        {/* Modular Footer mimicking the clean aesthetic */}
        <section className="px-[clamp(36px,6vw,88px)] py-[clamp(64px,8vw,112px)] bg-[#141414] text-white border-t border-white/[0.08] text-center">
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
