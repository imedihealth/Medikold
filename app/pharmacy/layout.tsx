import type { Metadata } from "next";

const DESCRIPTION =
  "Order prescription and OTC medicines online for fast home delivery across Jodhpur. Medikold coordinates medicine delivery across Jodhpur; availability and timing are confirmed with each order.";

export const metadata: Metadata = {
  title: "Online Pharmacy & Medicine Delivery in Jodhpur",
  description: DESCRIPTION,
  alternates: {
    canonical: "/pharmacy",
  },
  openGraph: {
    title: "Online Pharmacy & Medicine Delivery in Jodhpur | Medikold",
    description: DESCRIPTION,
    url: "/pharmacy",
    type: "website",
    images: [{ url: "/medikold-2.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Pharmacy & Medicine Delivery in Jodhpur | Medikold",
    description: DESCRIPTION,
  },
};

export default function PharmacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
