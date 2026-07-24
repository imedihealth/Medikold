import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Medikold",
  description:
    "Contact Medikold for home healthcare services in Jodhpur including nursing care, doctor visits, diagnostics, and medical support.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Medikold",
    description:
      "Reach Medikold for home healthcare, doctor visits, and nursing support across Jodhpur.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Medikold",
    description:
      "Reach Medikold for home healthcare, doctor visits, and nursing support across Jodhpur.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
