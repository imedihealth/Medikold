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
export const BUSINESS_PHONE = ["+91-9116146665"];
export const BUSINESS_DESCRIPTION =
  "Medikold provides home healthcare and medical services in Jodhpur, Rajasthan, including 24/7 home nursing care by arrangement, doctor home visits, wound care, and injections.";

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
    "@type": "Service",
    name: "Home Nursing Services",
    description: "Qualified home nursing care in Jodhpur, including 24/7 nursing by arrangement",
    url: "https://medikold.com/jodhpur/home-nursing-services",
  },
  {
    "@type": "Service",
    name: "Doctor at Home",
    description: "Doctor home visit consultations and follow-up care in Jodhpur",
    url: "https://medikold.com/jodhpur/doctor-at-home",
  },
  {
    "@type": "Service",
    name: "Online Pharmacy & Medicine Delivery",
    description: "Prescription and OTC medicine delivery across Jodhpur",
    url: "https://medikold.com/jodhpur/online-pharmacy",
  },
  {
    "@type": "Service",
    name: "Wound Dressing at Home",
    description: "Post-surgical, burn, diabetic, and bedsore wound dressing at home in Jodhpur",
    url: "https://medikold.com/jodhpur/wound-care-jodhpur",
  },
  {
    "@type": "Service",
    name: "Injection at Home",
    description: "Prescribed injection and IV nursing support at home in Jodhpur",
    url: "https://medikold.com/jodhpur/injections-at-home",
  },
  {
    "@type": "Service",
    name: "ECG at Home",
    description: "Portable electrocardiogram testing performed at home in Jodhpur",
    url: "https://medikold.com/jodhpur/ecg-at-home",
  },
  {
    "@type": "Service",
    name: "X-ray at Home",
    description: "Portable X-ray coordination for patients at home in Jodhpur",
    url: "https://medikold.com/jodhpur/x-ray-at-home-jodhpur",
  },
  {
    "@type": "Service",
    name: "Lab Tests at Home",
    description: "Doorstep blood sample collection and diagnostic testing in Jodhpur",
    url: "https://medikold.com/jodhpur/lab-tests-jodhpur",
  },
  {
    "@type": "Service",
    name: "Physiotherapy at Home",
    description: "Therapeutic rehabilitation and home physiotherapy in Jodhpur",
    url: "https://medikold.com/jodhpur/physiotherapy-jodhpur",
  },
  {
    "@type": "Service",
    name: "Senior Citizen Care",
    description: "Home care assistance, vitals monitoring, and nursing support for seniors in Jodhpur",
    url: "https://medikold.com/jodhpur/senior-care-jodhpur",
  },
];

export const BUSINESS_AREA_SERVED = ["Jodhpur", "Rajasthan", "India"];

export const BUSINESS_SOCIAL_LINKS = [
  "https://www.facebook.com/PHARMACYJODHPUR/", // Update with actual link
  "https://www.instagram.com/medikoldjodhpur/",
  "https://x.com/medikold",
  "https://www.linkedin.com/company/medikold/",
];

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
  priceRange: BUSINESS_PRICE_RANGE,
};
