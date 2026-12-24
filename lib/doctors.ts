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
  leadershipRoles: string[];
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
    role: "Longevity, Metabolic Health and Internal Medicine",
    leadershipRoles: [
      "Founding Clinical Partner & Chief Clinical Officer — UN:BLOC",
      "Founder — IMEDI.HEALTH",
      "Founder — ABCD Health",
    ],
    description:
      "Dr. Ashish Kalla specializes in Longevity, Metabolic Health and Internal Medicine. He is Founding Clinical Partner & Chief Clinical Officer — UN:BLOC, Founder — IMEDI.HEALTH, and Founder — ABCD Health, with clinical work covering obesity, diabetes, thyroid disorders, hypertension, and long-term chronic disease care.",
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
      "Gurugram & Delhi NCR (Online Consultations)",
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
