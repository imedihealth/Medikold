/**
 * Medikold Business Configuration
 * Centralized business details used across all schemas
 */

import {
  PostalAddress,
  GeoCoordinates,
  ContactPoint,
  OpeningHoursSpecification,
  MedicalService,
} from "./schema";

// ============================================================================
// BUSINESS CONSTANTS
// ============================================================================

export const BUSINESS_NAME = "Medikold";
export const BUSINESS_URL = "https://medikold.com";
export const BUSINESS_LOGO = "https://medikold.com/medikold-2.png";
export const BUSINESS_IMAGE =
  "https://medikold.com/medikold-2.png";
export const BUSINESS_EMAIL = ["contact@medikold.com", "support@medikold.com"];
export const BUSINESS_PHONE = ["+91-9116146665", "+91-9116146665"];
export const BUSINESS_DESCRIPTION =
  "Medikold provides comprehensive home healthcare and medical services in Jodhpur, Rajasthan. We offer professional nursing care, doctor home visits, wound care, injections, and 24/7 emergency medical support.";

export const BUSINESS_ADDRESS: PostalAddress = {
  "@type": "PostalAddress",
  streetAddress: "A-46A, U.I.T Colony, Pratap Nagar",
  addressLocality: "Jodhpur",
  addressRegion: "Rajasthan",
  postalCode: "342003",
  addressCountry: "IN",
};

export const BUSINESS_GEO: GeoCoordinates = {
  "@type": "GeoCoordinates",
  latitude: 26.283535,
  longitude: 72.9918069,
};

export const BUSINESS_CONTACT_POINTS: ContactPoint[] = [
  {
    "@type": "ContactPoint",
    telephone: "+91-9116146665",
    contactType: "Customer Service",
    email: "contact@medikold.com",
    areaServed: "India",
  },
  {
    "@type": "ContactPoint",
    telephone: "+91-9116146665",
    contactType: "Support",
    email: "support@medikold.com",
  },
  {
    "@type": "ContactPoint",
    telephone: "+91-9116146665",
    contactType: "Emergency Support",
  },
];

export const BUSINESS_OPENING_HOURS: OpeningHoursSpecification[] = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "22:30",
  },
];

export const BUSINESS_SERVICES: MedicalService[] = [
  {
    "@type": "MedicalBusiness",
    name: "Nursing Home Care",
    description: "Professional nursing care for patients at home",
  },
  {
    "@type": "MedicalBusiness",
    name: "Doctor Home Visit",
    description: "Expert doctors visiting your home for consultation",
  },
  {
    "@type": "MedicalBusiness",
    name: "Wound Care",
    description: "Professional wound care and management services",
  },
  {
    "@type": "MedicalBusiness",
    name: "Injections & IV",
    description: "Medical injection and IV therapy services",
  },
  {
    "@type": "MedicalBusiness",
    name: "ECG at Home",
    description: "Electrocardiogram testing performed at your location",
  },
  {
    "@type": "MedicalBusiness",
    name: "X-ray at Home",
    description: "Portable X-ray coordination for patients at home in Jodhpur",
  },
  {
    "@type": "MedicalBusiness",
    name: "Post-Operative Care",
    description: "Comprehensive care after surgical procedures",
  },
  {
    "@type": "MedicalBusiness",
    name: "Chronic Disease Management",
    description: "Ongoing care management for chronic health conditions",
  },
  {
    "@type": "MedicalBusiness",
    name: "Physiotherapy",
    description: "Therapeutic rehabilitation and physical therapy",
  },
];

export const BUSINESS_AREA_SERVED = ["Jodhpur", "Rajasthan", "India"];

export const BUSINESS_SOCIAL_LINKS = [
  "https://www.facebook.com/PHARMACYJODHPUR/", // Update with actual links
  "https://www.instagram.com/medikold_diagnosticcentre/",
  "https://www.twitter.com/medikold",
  "https://www.linkedin.com/company/medikold/",
];

// ============================================================================
// OPTIONAL: Rating Data (Update with actual ratings)
// ============================================================================

export const BUSINESS_RATING = {
  ratingValue: 5,
  reviewCount: 10,
};

// ============================================================================
// OPTIONAL: Price Range (If applicable)
// ============================================================================

export const BUSINESS_PRICE_RANGE = "$$";

// ============================================================================
// EXPORT CONVENIENCE OBJECT
// ============================================================================

export const businessConfig = {
  name: BUSINESS_NAME,
  url: BUSINESS_URL,
  logo: BUSINESS_LOGO,
  image: BUSINESS_IMAGE,
  email: BUSINESS_EMAIL,
  phone: BUSINESS_PHONE,
  description: BUSINESS_DESCRIPTION,
  address: BUSINESS_ADDRESS,
  geo: BUSINESS_GEO,
  contactPoints: BUSINESS_CONTACT_POINTS,
  openingHours: BUSINESS_OPENING_HOURS,
  services: BUSINESS_SERVICES,
  areaServed: BUSINESS_AREA_SERVED,
  socialLinks: BUSINESS_SOCIAL_LINKS,
  rating: BUSINESS_RATING,
  priceRange: BUSINESS_PRICE_RANGE,
};
