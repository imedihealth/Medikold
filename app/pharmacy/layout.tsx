import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-metadata";

const DESCRIPTION =
  "Order prescription and OTC medicines online for home delivery across Jodhpur. Medikold coordinates medicine availability and doorstep delivery across Jodhpur.";

export const metadata: Metadata = buildPageMetadata({
  title: "Online Pharmacy & Medicine Delivery in Jodhpur",
  description: DESCRIPTION,
  canonicalPath: "/pharmacy",
  ogTitle: "Online Pharmacy & Medicine Delivery in Jodhpur | Medikold",
});

export default function PharmacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
