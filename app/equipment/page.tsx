import React from "react";
import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Hero from "../components/equipment/Hero";
import PartnerSection, { Equipment } from "../components/equipment/PartnerSection";
import { SchemaScript } from "../components/SchemaScript";
import { BUSINESS_NAME, BUSINESS_URL } from "@/lib/business-config";
import {
  generateBreadcrumbSchema,
  generateItemListSchema,
  generateWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, toAbsoluteUrl } from "@/lib/seo-metadata";

import { equipmentMockData } from "../data/equipment";

const PAGE_URL = `${BUSINESS_URL}/equipment`;
const PAGE_DESCRIPTION =
  "Browse Medikold's medical equipment showcase — hyperbaric oxygen chambers, aesthetic platforms, body composition analyzers, and rehabilitation systems from global partners.";

export const metadata: Metadata = buildPageMetadata({
  title: "Medical Equipment Showcase | Partner Technologies",
  description: PAGE_DESCRIPTION,
  canonicalPath: "/equipment",
  ogTitle: "Medical Equipment Showcase | Medikold",
  images: equipmentMockData[0]
    ? [{ url: equipmentMockData[0].image, alt: equipmentMockData[0].name }]
    : undefined,
});

export default function EquipmentShowcasePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Home", url: BUSINESS_URL },
    { label: "Equipment Showcase", url: PAGE_URL },
  ]);
  const collectionSchema = generateWebPageSchema({
    name: "Medical Equipment Showcase",
    url: PAGE_URL,
    description: PAGE_DESCRIPTION,
    pageType: "CollectionPage",
    isPartOf: { name: BUSINESS_NAME, url: BUSINESS_URL },
  });
  const itemListSchema = generateItemListSchema(
    "Medikold Equipment Partners",
    equipmentMockData.map((eq) => ({
      name: `${eq.partner} - ${eq.name}`,
      url: `${PAGE_URL}/${eq.id}`,
      description: eq.description,
      image: toAbsoluteUrl(eq.image),
    }))
  );

  return (
    <PageShell headerVariant="transparent">
      <main className="font-sans antialiased overflow-hidden bg-[#141414]">
        <SchemaScript
          id="equipment-list-schema"
          schema={[breadcrumbSchema, collectionSchema, itemListSchema]}
        />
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
            Medikold © 2026
          </div>
          <div className="flex justify-center gap-8 flex-wrap">
            {[
              { label: "Instagram", href: "https://www.instagram.com/medikoldjodhpur/" },
              { label: "LinkedIn", href: "https://www.linkedin.com/company/medikold/" },
              { label: "Twitter / X", href: "https://x.com/medikold" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-white/40 tracking-[0.14em] uppercase font-normal no-underline transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
