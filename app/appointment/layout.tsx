import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
    title: "Book Appointment",
    description:
        "Book a home healthcare appointment with Medikold in Jodhpur for nursing care, doctor visits, ECG, diagnostics, pharmacy, and rehabilitation services.",
    canonicalPath: "/appointment",
    ogTitle: "Book Home Healthcare Appointment | Medikold",
    ogDescription:
        "Schedule home healthcare appointments in Jodhpur for doctor consultation, nursing support, diagnostics, and rehabilitation.",
    images: [
        {
            url: "https://images.unsplash.com/photo-1612277795421-9bc7706a4a41?q=80&w=1600&auto=format&fit=crop",
            alt: "Book appointment for home healthcare",
        },
    ],
});

export default function AppointmentLayout({ children }: { children: React.ReactNode }) {
    return children;
}
