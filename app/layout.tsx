import type { Metadata } from "next";
import Script from "next/script";
import { SchemaScript } from "./components/SchemaScript";
import {
  generateOrganizationSchema,
  generateMedicalBusinessSchema,
  generateWebSiteSchema,
} from "@/lib/schema";
import {
  businessConfig,
  BUSINESS_SOCIAL_LINKS,
} from "@/lib/business-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://medikold.com"),
  title: {
    default: "Medikold | Home Healthcare Services & Medical Equipment in Jodhpur",
    template: "%s | Medikold",
  },
  description:
    "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, X-ray, lab tests, and medical equipment services across Jodhpur.",
  openGraph: {
    title: "Medikold | Home Healthcare Services & Medical Equipment in Jodhpur",
    description:
      "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, X-ray, lab tests, and medical equipment services across Jodhpur.",
    siteName: "Medikold",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/medikold-2.png",
        width: 225,
        height: 225,
        alt: "Medikold",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medikold | Home Healthcare Services & Medical Equipment in Jodhpur",
    description:
      "Medikold brings home nursing, doctor at home, online pharmacy, medicine delivery, ECG, X-ray, lab tests, and medical equipment services across Jodhpur.",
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
    priceRange: businessConfig.priceRange,
    sameAs: BUSINESS_SOCIAL_LINKS,
  });
  const websiteSchema = generateWebSiteSchema({
    name: businessConfig.name,
    url: businessConfig.url,
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://challenges.cloudflare.com" />

        {/* Cloudflare Turnstile (explicit render for multi-form + modal support) */}
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
        />

        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YREVV9ZPNK"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YREVV9ZPNK');
          `}
        </Script>

        {/* CSS */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/fontawesome-pro.css" />
        <link rel="stylesheet" href="/assets/css/spacing.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />

        {/* JSON-LD Schema for SEO */}
        <SchemaScript
          schema={[organizationSchema, medicalBusinessSchema, websiteSchema]}
          id="business-schema"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
