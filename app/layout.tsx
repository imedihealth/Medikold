import type { Metadata } from "next";
import Script from "next/script";
import Scripts from "./components/Scripts";
import { SchemaScript } from "./components/SchemaScript";
import {
  generateOrganizationSchema,
  generateMedicalBusinessSchema,
} from "@/lib/schema";
import {
  businessConfig,
  BUSINESS_SOCIAL_LINKS,
} from "@/lib/business-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://medikold.com"),
  title: {
    default: "Medikold | Home Healthcare Services in Jodhpur",
    template: "%s | Medikold",
  },
  description:
    "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, lab tests, ambulance support, and medical equipment services across Jodhpur.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Medikold | Home Healthcare Services in Jodhpur",
    description:
      "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, lab tests, and medical equipment services across Jodhpur.",
    url: "/",
    siteName: "Medikold",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/medikold-2.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medikold | Home Healthcare Services in Jodhpur",
    description:
      "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, lab tests, and medical equipment services across Jodhpur.",
    images: ["/medikold-2.png"],
  },
  icons: {
    icon: [
      { url: "/medikold-2.png", type: "image/png" },
    ],
    shortcut: "/medikold-2.png",
    apple: "/medikold-2.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Generate Organization Schema
  const organizationSchema = generateOrganizationSchema({
    name: businessConfig.name,
    url: businessConfig.url,
    logo: businessConfig.logo,
    image: businessConfig.image,
    description: businessConfig.description,
    address: businessConfig.address,
    telephone: businessConfig.phone,
    email: businessConfig.email,
    sameAs: BUSINESS_SOCIAL_LINKS,
  });

  // Generate Medical Business Schema
  const medicalBusinessSchema = generateMedicalBusinessSchema({
    name: businessConfig.name,
    url: businessConfig.url,
    logo: businessConfig.logo,
    image: businessConfig.image,
    description: businessConfig.description,
    address: businessConfig.address,
    geo: businessConfig.geo,
    telephone: businessConfig.phone,
    email: businessConfig.email,
    contactPoints: businessConfig.contactPoints,
    openingHours: businessConfig.openingHours,
    areaServed: businessConfig.areaServed,
    services: businessConfig.services,
    rating: businessConfig.rating,
    priceRange: businessConfig.priceRange,
    sameAs: BUSINESS_SOCIAL_LINKS,
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/medikold-2.png" />

        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YREVV9ZPNK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YREVV9ZPNK');
          `}
        </Script>

        {/* CSS */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/meanmenu.min.css" />
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/swiper.min.css" />
        <link rel="stylesheet" href="/assets/css/slick.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/fontawesome-pro.css" />
        <link rel="stylesheet" href="/assets/css/spacing.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />

        {/* JSON-LD Schema for SEO */}
        <SchemaScript
          schema={[organizationSchema, medicalBusinessSchema]}
          id="business-schema"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* Scripts client component handles all JS loading with onLoad callbacks */}
        <Scripts />
      </body>
    </html>
  );
}
