import { BUSINESS_URL } from "./business-config";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export interface DoctorProfile {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  description: string;
  experience: string;
  expertise: string[];
  education: string[];
  locations: string[];
  image: string;
  coverImage: string;
}

export const DOCTOR_PROFILES: DoctorProfile[] = [
  {
    slug: "dr-ashish-kalla",
    name: "Dr. Ashish Kalla",
    credentials: "MBBS, DNB (General Medicine), FCCM (Apollo Hospitals)",
    role: "General Physician & Consultation Doctor",
    description:
      "Dr. Ashish Kalla is a General Physician with focused expertise in obesity treatment, medical weight loss, metabolic health, and long-standing uncontrolled diabetes. He practices at Kalyani Hospital (Sector 14) and Veriezon Hospital (Sector 52) in Gurugram.",
    experience: "13+ years in Internal Medicine & Critical Care",
    expertise: [
      "Medical Weight Loss Planning",
      "Obesity and Metabolic Risk Management",
      "Diabetes Management",
      "Respiratory Disease Care",
      "Rheumatology and Renal Care",
      "Critical Care Management",
      "Cardiac Health Monitoring",
      "Infectious Disease Control",
    ],
    education: [
      "MBBS - College of Medical Sciences, Bharatpur (2002)",
      "DNB - General Medicine, DNB Board, New Delhi (2008)",
      "FCCM - Apollo Hospitals (2009)",
    ],
    locations: [
      "Veriezon Hospital, Plot No 164P & 165P, Indira Colony 1, Sector 52, Gurugram",
      "Kalyani Hospital, Mehrauli-Gurgaon Rd, Anamika Enclave, Sector 14, Gurugram",
    ],
    image: "https://www.drashishkalla.com/assets/images/hero-banner/hero_banner.jpeg",
    coverImage:
      "https://www.drashishkalla.com/assets/images/hero-banner/hero_banner.jpeg",
  },
];

export const DOCTOR_PROFILE_BY_SLUG = new Map(
  DOCTOR_PROFILES.map((doctor) => [doctor.slug, doctor])
);

export function buildDoctorPath(slug: string) {
  return `/doctor/${slug}`;
}

export function buildDoctorCanonicalUrl(slug: string) {
  return `${BASE_URL}${buildDoctorPath(slug)}`;
}
