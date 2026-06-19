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
    credentials:
      "MBBS, DNB (Internal Medicine), ECFMG (USA), Fellowship in Endocrinology & Diabetic Complications (USA), Fellowship in Gastroenterology (USA), MRCP (UK)",
    role:
      "Senior Consultant - Internal Medicine | Metabolic Health Specialist | Senior Longevity Consultant",
    description:
      "Dr. Ashish Kalla is a Senior Consultant in Internal Medicine, Metabolic Health Specialist, and Senior Longevity Consultant with advanced international training in endocrinology, diabetic complications, and gastroenterology.",
    experience:
      "Senior Consultant experience in Internal Medicine, metabolic health, diabetic complications, gastroenterology, and longevity care",
    expertise: [
      "Internal Medicine",
      "Metabolic Health",
      "Longevity Medicine",
      "Diabetes Management",
      "Diabetic Complications",
      "Endocrinology",
      "Gastroenterology",
      "Preventive Health",
      "Chronic Disease Management",
    ],
    education: [
      "MBBS",
      "DNB - Internal Medicine",
      "ECFMG - USA",
      "Fellowship in Endocrinology & Diabetic Complications - USA",
      "Fellowship in Gastroenterology - USA",
      "MRCP - UK",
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
