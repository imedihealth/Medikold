import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Medikold for home healthcare services in Jodhpur including nursing care, doctor visits, diagnostics, and medical support.",
  canonicalPath: "/contact",
  ogTitle: "Contact Medikold | Home Healthcare Support in Jodhpur",
  ogDescription:
    "Reach Medikold for home healthcare, doctor visits, and nursing support across Jodhpur.",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
