import type { Metadata } from "next";

const DESCRIPTION =
  "Explore Medikold medical equipment partners, diagnostic devices, aesthetic platforms, regenerative therapy systems, and clinical technology support.";

export const metadata: Metadata = {
  title: "Medical Equipment Partners & Clinical Technology",
  description: DESCRIPTION,
  alternates: {
    canonical: "/medical-equipment",
  },
  openGraph: {
    title: "Medical Equipment Partners & Clinical Technology | Medikold",
    description: DESCRIPTION,
    url: "/medical-equipment",
    type: "website",
    images: [{ url: "/medikold-2.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Equipment Partners & Clinical Technology | Medikold",
    description: DESCRIPTION,
  },
};

export default function MedicalEquipmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
