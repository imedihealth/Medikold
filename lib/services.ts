import { BUSINESS_URL } from "./business-config";
import type { FAQItem } from "./schema";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export interface ServicePageData {
  slug: string;
  jodhpurPath: string;
  name: string;
  icon: string;
  image: string;
  shortDescription: string;
  seoDescription: string;
  detailParagraphs: [string, string];
  faqItems: FAQItem[];
  keywords: string[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "nursing-home-care",
    jodhpurPath: "/jodhpur/home-nursing-services",
    name: "Nursing Home Care",
    icon: "service-icon-1.svg",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Expert nursing care from qualified professionals in the comfort of your home.",
    seoDescription:
      "Professional nursing home care in Jodhpur by trained staff for post-operative support, elder care, and chronic condition management at home.",
    detailParagraphs: [
      "Our nursing home care program is designed for families who need dependable clinical support without moving patients out of their home environment.",
      "From vital monitoring and medication administration to mobility assistance and recovery supervision, our team follows clear care protocols with regular updates for caregivers.",
    ],
    faqItems: [
      {
        question: "Who should opt for nursing home care?",
        answer:
          "Nursing home care is ideal for post-surgery recovery, elderly support, chronic disease monitoring, and patients who need regular medical supervision at home.",
      },
      {
        question: "Are your nurses certified?",
        answer:
          "Yes. We assign trained and verified nursing professionals based on the patient condition and required level of care.",
      },
      {
        question: "Can we book short-term and long-term care?",
        answer:
          "Yes. You can choose hourly, daily, and long-duration care plans depending on medical needs and doctor recommendations.",
      },
    ],
    keywords: [
      "nursing home care jodhpur",
      "home nursing services",
      "post operative nursing",
      "elder care at home",
    ],
  },
  {
    slug: "doctor-home-visit",
    jodhpurPath: "/jodhpur/doctor-at-home",
    name: "Doctor Home Visit",
    icon: "service-icon-2.svg",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Get diagnosed and treated by vetted doctors without the hassle of visiting a clinic.",
    seoDescription:
      "Book doctor home visit services in Jodhpur for consultation, diagnosis, and follow-up treatment from experienced medical professionals.",
    detailParagraphs: [
      "Doctor home visits help patients receive timely consultations while avoiding travel stress, long waiting times, and unnecessary exposure in crowded clinics.",
      "Our doctors perform assessment, review medical history, prescribe treatment, and guide follow-up plans with referrals for diagnostics where needed.",
    ],
    faqItems: [
      {
        question: "How quickly can a doctor be assigned?",
        answer:
          "In most locations we schedule visits the same day or next day based on urgency, doctor availability, and your preferred time slot.",
      },
      {
        question: "Can doctors prescribe medicines during home visit?",
        answer:
          "Yes. Doctors can provide prescriptions, suggest tests, and guide immediate care after clinical assessment.",
      },
      {
        question: "Do you offer follow-up consultations?",
        answer:
          "Yes. Follow-up can be arranged as repeat home visits or tele-consultation depending on recovery status.",
      },
    ],
    keywords: [
      "doctor at home jodhpur",
      "home doctor consultation",
      "medical consultation at home",
      "home visit physician",
    ],
  },
  {
    slug: "ecg-at-home",
    jodhpurPath: "/jodhpur/ecg-at-home",
    name: "ECG at Home",
    icon: "service-icon-3.svg",
    image:
      "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Certified technicians perform safe and precise ECG tests with instant digital reports.",
    seoDescription:
      "ECG at home service in Jodhpur with trained technicians, reliable equipment, and quick digital reporting for early cardiac assessment.",
    detailParagraphs: [
      "Our ECG at home service enables accurate cardiac screening at your doorstep using calibrated devices and trained technicians.",
      "Reports are shared quickly and can be forwarded to your consulting doctor for faster diagnosis and treatment decisions.",
    ],
    faqItems: [
      {
        question: "How long does an ECG test take at home?",
        answer:
          "The complete process usually takes around 15 to 25 minutes including setup, recording, and report handover.",
      },
      {
        question: "Do I need to prepare before an ECG?",
        answer:
          "Wear comfortable clothing and avoid heavy physical activity right before the test for better reading accuracy.",
      },
      {
        question: "Can senior citizens take ECG at home safely?",
        answer:
          "Yes. ECG is non-invasive and safe for all age groups including elderly patients.",
      },
    ],
    keywords: [
      "ecg test at home",
      "home ecg service jodhpur",
      "cardiac test at home",
      "portable ecg booking",
    ],
  },
  {
    slug: "pharmacy-services",
    jodhpurPath: "/jodhpur/online-pharmacy",
    name: "Pharmacy Services",
    icon: "service-icon-4.svg",
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Order your medicines online and get them delivered to your doorstep quickly.",
    seoDescription:
      "Reliable pharmacy services in Jodhpur with genuine medicines, repeat order support, and doorstep delivery for home care patients.",
    detailParagraphs: [
      "Our pharmacy team ensures timely access to genuine medicines and home healthcare essentials with clear ordering support.",
      "You can upload prescriptions, request refills, and schedule recurring deliveries to avoid treatment interruptions.",
    ],
    faqItems: [
      {
        question: "Do you deliver medicines the same day?",
        answer:
          "Same-day delivery is available in many areas depending on medicine availability and the time of order.",
      },
      {
        question: "Is prescription mandatory for all medicines?",
        answer:
          "Prescription is required for scheduled and controlled medicines as per medical regulations.",
      },
      {
        question: "Can I set up recurring medicine deliveries?",
        answer:
          "Yes. We can arrange refill reminders and scheduled deliveries for long-term treatments.",
      },
    ],
    keywords: [
      "pharmacy services jodhpur",
      "online medicine delivery",
      "prescription medicine home delivery",
      "refill medicine service",
    ],
  },
  {
    slug: "lab-services",
    jodhpurPath: "/jodhpur/lab-tests-jodhpur",
    name: "Lab Services",
    icon: "service-icon-5.svg",
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Hassle-free sample collection from your home for a wide range of diagnostic tests.",
    seoDescription:
      "Home lab services in Jodhpur including blood tests and diagnostics with doorstep sample collection and timely report delivery.",
    detailParagraphs: [
      "Our home lab services make diagnostics accessible with doorstep sample collection by trained phlebotomists.",
      "We coordinate test booking, sample handling, and report sharing so patients can consult doctors without delays.",
    ],
    faqItems: [
      {
        question: "Which tests are available for home sample collection?",
        answer:
          "Most routine blood, urine, and preventive health profile tests are available for home collection.",
      },
      {
        question: "How soon are reports delivered?",
        answer:
          "Turnaround depends on test type. Routine reports are often shared within 24 hours.",
      },
      {
        question: "Can I book fasting tests for morning slots?",
        answer:
          "Yes. You can request early morning slots for fasting and time-sensitive diagnostics.",
      },
    ],
    keywords: [
      "lab test at home jodhpur",
      "diagnostic services at home",
      "blood sample collection",
      "home pathology services",
    ],
  },
  {
    slug: "rehabilitation",
    jodhpurPath: "/jodhpur/physiotherapy-jodhpur",
    name: "Rehabilitation",
    icon: "service-icon-6.svg",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1400&auto=format&fit=crop",
    shortDescription:
      "Customized physiotherapy and rehabilitation programs to help you recover faster.",
    seoDescription:
      "Personalized rehabilitation and physiotherapy services at home in Jodhpur for injury recovery, mobility restoration, and long-term wellness.",
    detailParagraphs: [
      "Our rehabilitation plans are personalized for patients recovering from injuries, surgeries, or neurological and orthopedic conditions.",
      "We focus on mobility, pain reduction, and gradual strength rebuilding with supervised sessions and progress tracking.",
    ],
    faqItems: [
      {
        question: "Who can benefit from rehabilitation at home?",
        answer:
          "Patients recovering from surgery, fractures, stroke, and mobility disorders can benefit from structured home rehabilitation.",
      },
      {
        question: "How many sessions are usually needed?",
        answer:
          "Session count depends on diagnosis and goals. Your therapist provides a plan after the first assessment.",
      },
      {
        question: "Do you provide post-surgery physiotherapy?",
        answer:
          "Yes. We offer guided post-surgery physiotherapy with clinically appropriate progression.",
      },
    ],
    keywords: [
      "rehabilitation services jodhpur",
      "home physiotherapy",
      "post surgery rehab",
      "mobility recovery program",
    ],
  },
];

export const SERVICE_PAGE_BY_SLUG = new Map(
  SERVICE_PAGES.map((service) => [service.slug, service])
);

export function buildServicePath(slug: string) {
  const matched = SERVICE_PAGE_BY_SLUG.get(slug);
  return matched ? matched.jodhpurPath : `/service/${slug}`;
}

export function buildServiceCanonicalUrl(slug: string) {
  return `${BASE_URL}${buildServicePath(slug)}`;
}
