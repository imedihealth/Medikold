import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book Appointment",
    description:
        "Book a home healthcare appointment with Medikold in Jodhpur for nursing care, doctor visits, ECG, diagnostics, pharmacy, and rehabilitation services.",
    alternates: {
        canonical: "/appointment",
    },
    openGraph: {
        title: "Book Home Healthcare Appointment | Medikold",
        description:
            "Schedule home healthcare appointments in Jodhpur for doctor consultation, nursing support, diagnostics, and rehabilitation.",
        url: "/appointment",
        type: "website",
        images: [
            {
                url: "https://images.unsplash.com/photo-1612277795421-9bc7706a4a41?q=80&w=1600&auto=format&fit=crop",
                alt: "Book appointment for home healthcare",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Book Home Healthcare Appointment | Medikold",
        description:
            "Schedule home healthcare appointments in Jodhpur for doctor consultation, nursing support, diagnostics, and rehabilitation.",
        images: [
            "https://images.unsplash.com/photo-1612277795421-9bc7706a4a41?q=80&w=1600&auto=format&fit=crop",
        ],
    },
};

export default function AppointmentLayout({ children }: { children: React.ReactNode }) {
    return children;
}
