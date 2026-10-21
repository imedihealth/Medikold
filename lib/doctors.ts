import { BUSINESS_URL } from "./business-config";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export interface DoctorProfile {
  slug: string;
  name: string;
  registrationNumber: string;
  registrationCouncil: string;
  registrationYear: number;
  registrationStatus: string;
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
    registrationNumber: "08/33770",
    registrationCouncil: "Medical Council of India (MCI)",
    registrationYear: 2008,
    registrationStatus: "Active",
    credentials: "MBBS, DNB (General Medicine), FCCM",
    role: "Longevity, Metabolic Health and Internal Medicine Specialist",
    description:
      "Dr. Ashish Kalla is a Longevity, Metabolic Health and Internal Medicine Specialist whose clinical work includes obesity, diabetes, thyroid disorders, hypertension, and long-term chronic disease care.",
    experience: "20+ years of clinical experience, as stated on his practice website",
    expertise: [
      "Internal Medicine",
      "Metabolic Health",
      "Obesity Care",
      "Diabetes Care",
      "Thyroid Disorders",
      "Hypertension",
      "Chronic Disease Care",
    ],
    education: [
      "MBBS — College of Medical Sciences, Bharatpur (2002)",
      "DNB (General Medicine) — National Board of Examinations, New Delhi (2008)",
      "FCCM — Apollo Hospitals (2009)",
    ],
    locations: [
      "iMedi Health, 5th Floor, Tower D, Urban Square, Sector 62, Gurugram",
    ],
    image: "/dr-ashish-kalla.jpg",
    coverImage: "/dr-ashish-kalla.jpg",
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
