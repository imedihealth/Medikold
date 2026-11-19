import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-metadata";

const DESCRIPTION =
  "Qualified, registered nurses and trained caregivers available 24/7 by arrangement for post-surgical recovery, elder care, IV therapy, chronic illness management, and palliative care at home in Jodhpur.";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Nursing Care in Jodhpur | 24/7 Qualified Nurses",
  description: DESCRIPTION,
  canonicalPath: "/homecare",
  ogTitle: "Home Nursing Care in Jodhpur | Medikold",
});

export default function HomecareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
