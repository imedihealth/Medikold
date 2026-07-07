import type { Metadata } from "next";

const DESCRIPTION =
  "Qualified, registered nurses and trained caregivers available 24/7 for post-surgical recovery, elder care, IV therapy, chronic illness management, and palliative care at home in Jodhpur.";

export const metadata: Metadata = {
  title: "Home Nursing Care in Jodhpur | 24/7 Qualified Nurses",
  description: DESCRIPTION,
  alternates: {
    canonical: "/homecare",
  },
  openGraph: {
    title: "Home Nursing Care in Jodhpur | Medikold",
    description: DESCRIPTION,
    url: "/homecare",
    type: "website",
    images: [{ url: "/medikold-2.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Nursing Care in Jodhpur | Medikold",
    description: DESCRIPTION,
  },
};

export default function HomecareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
