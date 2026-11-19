import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-metadata";

const DESCRIPTION =
  "Explore Medikold medical equipment partners, diagnostic devices, aesthetic platforms, regenerative therapy systems, and clinical technology support.";

export const metadata: Metadata = buildPageMetadata({
  title: "Medical Equipment Partners & Clinical Technology",
  description: DESCRIPTION,
  canonicalPath: "/medical-equipment",
  ogTitle: "Medical Equipment Partners & Clinical Technology | Medikold",
});

export default function MedicalEquipmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
