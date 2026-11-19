import { BUSINESS_URL } from "./business-config";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export type RootCarePage = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intentLabel: string;
  intro: string;
  proofPoint: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
  serviceIncludes: string[];
  idealFor: string[];
  faqItems: Array<{ question: string; answer: string }>;
  relatedUrls: Array<{ label: string; href: string }>;
};

export const ROOT_CARE_PAGES: RootCarePage[] = [
  {
    slug: "burn-care",
    title: "Burn Care at Home in Jodhpur",
    metaTitle: "Burn Care at Home in Jodhpur | Medikold",
    metaDescription:
      "Get burn care at home in Jodhpur with nursing support, dressing coordination, recovery monitoring, and doctor-guided home healthcare planning.",
    primaryKeyword: "burn care at home jodhpur",
    secondaryKeywords: [
      "burn dressing at home jodhpur",
      "burn wound care jodhpur",
      "nurse for burn care jodhpur",
      "home wound care for burns",
    ],
    intentLabel: "Burn Recovery Support",
    intro:
      "Medikold helps families coordinate burn care at home in Jodhpur for patients who need dressing support, recovery monitoring, and safe follow-up care after a doctor has assessed the burn.",
    proofPoint:
      "This page is built for high-intent searches from caregivers looking for practical burn wound care support without repeated travel.",
    sections: [
      {
        heading: "When burn care at home is useful",
        body:
          "Home support is useful after initial medical assessment, especially when the patient needs regular dressing, wound observation, pain-aware handling, hygiene support, and caregiver guidance.",
      },
      {
        heading: "How Medikold supports recovery",
        body:
          "The care plan can include nursing coordination, dressing schedule support, infection-warning awareness, medicine delivery, and doctor follow-up coordination where required.",
      },
      {
        heading: "Important safety note",
        body:
          "Severe burns, burns on the face or genitals, electrical burns, chemical burns, fever, pus, increasing pain, or spreading redness need urgent doctor or hospital evaluation.",
      },
    ],
    serviceIncludes: [
      "Burn dressing coordination",
      "Wound observation support",
      "Nursing visit planning",
      "Medicine and supply coordination",
      "Doctor follow-up guidance",
    ],
    idealFor: [
      "Post-treatment burn recovery",
      "Minor-to-moderate wounds after doctor review",
      "Elderly patients",
      "Patients needing repeated dressing",
    ],
    faqItems: [
      {
        question: "Can burn dressing be done at home in Jodhpur?",
        answer:
          "Yes, burn dressing support can be coordinated at home after a doctor has assessed the wound and given care instructions.",
      },
      {
        question: "When should a burn patient go to hospital?",
        answer:
          "Hospital care is needed for severe burns, facial burns, chemical or electrical burns, breathing issues, fever, pus, spreading redness, or worsening pain.",
      },
      {
        question: "Can burn care be combined with medicine delivery?",
        answer:
          "Yes. Medikold can help coordinate medicines, dressing supplies, nursing support, and doctor follow-up where needed.",
      },
    ],
    relatedUrls: [
      { label: "Wound Dressing at Home", href: "/jodhpur/wound-care-jodhpur" },
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
      { label: "Doctor at Home", href: "/jodhpur/doctor-at-home" },
    ],
  },
  {
    slug: "stroke-paralysis-care",
    title: "Stroke & Paralysis Care at Home in Jodhpur",
    metaTitle: "Stroke & Paralysis Care at Home in Jodhpur | Medikold",
    metaDescription:
      "Arrange stroke and paralysis care at home in Jodhpur with nursing support, mobility care, physiotherapy coordination, and long-term patient support.",
    primaryKeyword: "stroke paralysis care at home jodhpur",
    secondaryKeywords: [
      "stroke care at home jodhpur",
      "paralysis patient care jodhpur",
      "home nursing for stroke patient",
      "stroke rehabilitation at home jodhpur",
    ],
    intentLabel: "Long-Term Neuro Care",
    intro:
      "Medikold supports stroke and paralysis care at home in Jodhpur by helping families coordinate nursing, mobility assistance, physiotherapy, medication routines, and follow-up care.",
    proofPoint:
      "This page targets families looking for ongoing care after discharge, especially where the patient needs daily support and structured recovery planning.",
    sections: [
      {
        heading: "Care needs after stroke or paralysis",
        body:
          "Many patients need help with mobility, feeding, hygiene, medication reminders, pressure sore prevention, physiotherapy exercises, and regular monitoring.",
      },
      {
        heading: "Home care coordination",
        body:
          "Medikold can help families align nursing visits, physiotherapy, medicine delivery, and doctor review based on the patient's recovery stage.",
      },
      {
        heading: "Family support matters",
        body:
          "A clear care routine helps reduce caregiver stress and keeps the patient safer at home, especially during the first weeks after discharge.",
      },
    ],
    serviceIncludes: [
      "Patient-care routine planning",
      "Nursing support coordination",
      "Mobility and transfer assistance",
      "Physiotherapy alignment",
      "Bed sore prevention awareness",
    ],
    idealFor: [
      "Post-stroke patients",
      "Paralysis patients",
      "Bedridden patients",
      "Long-term home recovery",
    ],
    faqItems: [
      {
        question: "Can stroke patients be cared for at home?",
        answer:
          "Yes, many stroke patients can receive structured home support after hospital discharge, depending on doctor advice and patient condition.",
      },
      {
        question: "Does paralysis care include physiotherapy?",
        answer:
          "Physiotherapy is often important for mobility and recovery. Medikold can help coordinate physiotherapy at home where suitable.",
      },
      {
        question: "Can nursing and mobility support be arranged for a paralysis patient?",
        answer:
          "Yes. Nursing, physiotherapy, medicine delivery, doctor follow-up, and caregiver support can be coordinated based on patient requirements.",
      },
    ],
    relatedUrls: [
      { label: "Physiotherapy at Home", href: "/jodhpur/physiotherapy-jodhpur" },
      { label: "Senior Care", href: "/jodhpur/senior-care-jodhpur" },
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
    ],
  },
  {
    slug: "dressing-at-home",
    title: "Dressing at Home in Jodhpur",
    metaTitle: "Dressing at Home in Jodhpur | Medikold",
    metaDescription:
      "Book dressing at home in Jodhpur for surgical wounds, diabetic wounds, burns, bedsores, and post-treatment wound care support.",
    primaryKeyword: "dressing at home jodhpur",
    secondaryKeywords: [
      "wound dressing at home jodhpur",
      "surgical dressing at home",
      "nurse for dressing jodhpur",
      "bedsore dressing at home jodhpur",
    ],
    intentLabel: "Wound Dressing Service",
    intro:
      "Medikold provides dressing at home coordination in Jodhpur for patients who need safe wound care support after surgery, injury, burns, diabetes-related wounds, or prolonged bed rest.",
    proofPoint:
      "This page catches a direct transactional keyword that patients and caregivers use when they already need service.",
    sections: [
      {
        heading: "Types of dressing support",
        body:
          "Home dressing may be needed for surgical wounds, sutures, burns, diabetic wounds, bedsores, abscess drainage sites, and injury-related wounds.",
      },
      {
        heading: "Why home dressing helps",
        body:
          "It reduces travel for recovering patients and helps caregivers keep wound care more consistent when repeated dressing is required.",
      },
      {
        heading: "When to call a doctor",
        body:
          "Fever, pus, bad smell, increasing redness, swelling, bleeding, or worsening pain should be reviewed by a doctor quickly.",
      },
    ],
    serviceIncludes: [
      "Surgical dressing support",
      "Bedsore dressing coordination",
      "Burn wound dressing support",
      "Diabetic wound observation",
      "Doctor escalation guidance",
    ],
    idealFor: [
      "Post-surgery patients",
      "Burn recovery",
      "Bedridden patients",
      "Diabetic wound care",
    ],
    faqItems: [
      {
        question: "Can I book dressing at home in Jodhpur?",
        answer:
          "Yes. Medikold can coordinate dressing at home based on wound type, doctor instructions, location, and availability.",
      },
      {
        question: "Is dressing at home safe after surgery?",
        answer:
          "It can be safe when done according to doctor instructions with proper hygiene and trained support.",
      },
      {
        question: "Can dressing supplies be arranged?",
        answer:
          "Medikold can help coordinate medicines and dressing supplies where required.",
      },
    ],
    relatedUrls: [
      { label: "Wound Dressing at Home", href: "/jodhpur/wound-care-jodhpur" },
      { label: "Burn Care", href: "/burn-care" },
      { label: "Injection at Home", href: "/injection-at-home" },
    ],
  },
  {
    slug: "cancer-care-at-home-what-to-ask-your-doctor",
    title: "Cancer Care at Home: What to Ask Your Doctor",
    metaTitle: "Cancer Care at Home: What to Ask Your Doctor | Medikold",
    metaDescription:
      "Planning cancer care at home? Use this Medikold guide to ask your doctor about nursing care, symptoms, medicines, nutrition, emergency signs, and home support.",
    primaryKeyword: "cancer care at home questions",
    secondaryKeywords: [
      "cancer care at home jodhpur",
      "home nursing for cancer patient",
      "palliative care at home jodhpur",
      "questions to ask doctor for cancer home care",
    ],
    intentLabel: "Care Planning Guide",
    intro:
      "Cancer care at home should be planned with the treating doctor. This Medikold guide helps families ask clearer questions before arranging nursing, medicines, nutrition support, and symptom monitoring at home.",
    proofPoint:
      "The page supports informational searches while linking patients toward home nursing, doctor follow-up, medicine delivery, and palliative support.",
    sections: [
      {
        heading: "Ask about daily care needs",
        body:
          "Ask what support the patient needs for bathing, feeding, mobility, wound care, catheter care, medicine timing, and symptom tracking.",
      },
      {
        heading: "Ask about warning signs",
        body:
          "Clarify which symptoms need urgent care, including fever, breathing difficulty, uncontrolled pain, confusion, bleeding, dehydration, or sudden weakness.",
      },
      {
        heading: "Ask about home nursing and follow-up",
        body:
          "Discuss whether home nursing, palliative support, physiotherapy, lab tests, or doctor visits are appropriate for the patient's current stage.",
      },
    ],
    serviceIncludes: [
      "Doctor-question checklist",
      "Home nursing planning",
      "Medicine routine support",
      "Symptom-monitoring guidance",
      "Family care coordination",
    ],
    idealFor: [
      "Families planning home care",
      "Palliative support discussions",
      "Post-treatment recovery",
      "Caregiver preparation",
    ],
    faqItems: [
      {
        question: "Can cancer care be managed at home?",
        answer:
          "Some supportive care can be managed at home, but the plan should always follow the treating doctor's advice and the patient's condition.",
      },
      {
        question: "What should I ask before arranging home nursing?",
        answer:
          "Ask about medicine timing, hygiene needs, wound care, nutrition, emergency symptoms, infection risk, and how often follow-up is needed.",
      },
      {
        question: "Can Medikold support cancer patients at home?",
        answer:
          "Medikold can help coordinate home nursing, medicine delivery, lab tests, doctor follow-up, and family support where appropriate.",
      },
    ],
    relatedUrls: [
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
      { label: "Medicine Delivery", href: "/jodhpur/medicine-delivery-jodhpur" },
      { label: "Doctor at Home", href: "/jodhpur/doctor-at-home" },
    ],
  },
  {
    slug: "post-knee-replacement-care",
    title: "Post Knee Replacement Care at Home in Jodhpur",
    metaTitle: "Post Knee Replacement Care at Home in Jodhpur | Medikold",
    metaDescription:
      "Arrange post knee replacement care at home in Jodhpur with nursing support, physiotherapy coordination, wound dressing, mobility care, and recovery planning.",
    primaryKeyword: "post knee replacement care jodhpur",
    secondaryKeywords: [
      "knee replacement care at home",
      "post surgery care at home jodhpur",
      "physiotherapy after knee replacement jodhpur",
      "nursing care after knee surgery",
    ],
    intentLabel: "Post-Surgery Recovery",
    intro:
      "Medikold helps families arrange post knee replacement care at home in Jodhpur, including nursing support, dressing coordination, physiotherapy alignment, mobility care, and medicine routines.",
    proofPoint:
      "This page targets post-surgery families who need structured home support during the most important recovery period.",
    sections: [
      {
        heading: "What care is needed after knee replacement",
        body:
          "Patients often need wound dressing, medication reminders, walking support, fall prevention, swelling observation, physiotherapy, and follow-up coordination.",
      },
      {
        heading: "Why home care improves recovery",
        body:
          "A structured home routine helps patients avoid missed exercises, unsafe movement, delayed dressing, and caregiver confusion.",
      },
      {
        heading: "When to seek urgent advice",
        body:
          "Increasing pain, fever, pus, chest pain, breathing difficulty, calf swelling, wound discharge, or sudden immobility should be reviewed urgently.",
      },
    ],
    serviceIncludes: [
      "Post-surgery nursing support",
      "Wound dressing coordination",
      "Physiotherapy alignment",
      "Mobility assistance",
      "Medicine routine support",
    ],
    idealFor: [
      "Knee replacement recovery",
      "Elderly orthopedic patients",
      "Post-discharge home care",
      "Families needing caregiver support",
    ],
    faqItems: [
      {
        question: "Can knee replacement recovery be supported at home?",
        answer:
          "Yes. Many patients recover at home with doctor-guided nursing, physiotherapy, wound care, and safe mobility support.",
      },
      {
        question: "Is physiotherapy important after knee replacement?",
        answer:
          "Yes. Physiotherapy is usually important for mobility, strength, and range of motion after surgeon approval.",
      },
      {
        question: "Can Medikold arrange dressing and physiotherapy together?",
        answer:
          "Yes. Medikold can help coordinate nursing, dressing, physiotherapy, medicine delivery, and recovery support.",
      },
    ],
    relatedUrls: [
      { label: "Physiotherapy at Home", href: "/jodhpur/physiotherapy-jodhpur" },
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
      { label: "Senior Care", href: "/jodhpur/senior-care-jodhpur" },
    ],
  },
  {
    slug: "injection-at-home",
    title: "Nurse for Prescribed Injections & IV Care at Home",
    metaTitle: "Nurse for Prescribed Injections & IV Care at Home | Medikold",
    metaDescription:
      "Coordinate a trained nurse for prescribed IM, SC, diabetes, and IV injections at home in Jodhpur with prescription verification and safe care protocols.",
    primaryKeyword: "nurse for injection at home jodhpur",
    secondaryKeywords: [
      "prescribed injection support jodhpur",
      "injection service at home",
      "iv injection at home jodhpur",
      "home nurse injection service",
    ],
    intentLabel: "Prescribed Nursing Procedure",
    intro:
      "Medikold helps patients book injection at home in Jodhpur for prescribed injections where trained nursing support and safe administration are needed.",
    proofPoint:
      "This root page supports old indexed search demand while the newer Jodhpur page targets the same transactional service cluster.",
    sections: [
      {
        heading: "When injection at home helps",
        body:
          "Home injection support is useful for elderly patients, post-surgery patients, diabetes care, mobility-limited patients, and repeated prescribed injections.",
      },
      {
        heading: "Prescription-first service",
        body:
          "Injection service should be based on a valid prescription or doctor instruction so the right medicine, dose, route, and timing are clear.",
      },
      {
        heading: "Can this be part of a care plan?",
        body:
          "Yes. Injection visits can be combined with nursing care, medicine delivery, wound dressing, lab tests, and doctor follow-up.",
      },
    ],
    serviceIncludes: [
      "Prescribed injection support",
      "Nursing visit coordination",
      "Diabetes injection assistance",
      "Post-treatment observation awareness",
      "Medicine delivery alignment",
    ],
    idealFor: [
      "Prescribed injections",
      "Elderly patients",
      "Post-surgery care",
      "Repeated injection schedules",
    ],
    faqItems: [
      {
        question: "Can I book injection at home in Jodhpur?",
        answer:
          "Yes. Medikold can help coordinate nursing support for prescribed injections at home in Jodhpur.",
      },
      {
        question: "Is a prescription needed?",
        answer:
          "Yes. A valid prescription or doctor instruction is needed before injection support is arranged.",
      },
      {
        question: "Can injection service be booked with other care?",
        answer:
          "Yes. It can be combined with home nursing, medicine delivery, wound care, and doctor follow-up.",
      },
    ],
    relatedUrls: [
      { label: "Jodhpur Injection Page", href: "/jodhpur/injections-at-home" },
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
      { label: "Medicine Delivery", href: "/jodhpur/medicine-delivery-jodhpur" },
    ],
  },
  {
    slug: "urostomy-care-at-home",
    title: "Urostomy Care at Home in Jodhpur",
    metaTitle: "Urostomy Care at Home in Jodhpur | Medikold",
    metaDescription:
      "Arrange urostomy care at home in Jodhpur with nursing support, pouch-change assistance, skin care awareness, infection warning signs, and caregiver guidance.",
    primaryKeyword: "urostomy care at home jodhpur",
    secondaryKeywords: [
      "stoma care at home jodhpur",
      "urostomy nursing care",
      "pouch change support jodhpur",
      "home nursing for urostomy patient",
    ],
    intentLabel: "Specialized Nursing Care",
    intro:
      "Medikold helps families coordinate urostomy care at home in Jodhpur for patients who need pouch-change support, skin care awareness, hygiene routines, and caregiver guidance after surgery.",
    proofPoint:
      "This keeps the previously indexed URL active and turns it into a focused support page instead of losing its search value.",
    sections: [
      {
        heading: "What urostomy care involves",
        body:
          "Care may include pouch emptying guidance, pouch-change support, skin observation, leakage awareness, hygiene routines, and supply planning.",
      },
      {
        heading: "Why trained support matters",
        body:
          "Proper technique helps reduce leakage, skin irritation, infection risk, caregiver stress, and unnecessary hospital visits.",
      },
      {
        heading: "Warning signs to watch",
        body:
          "Fever, severe skin irritation, bleeding, reduced urine output, bad smell, pus, pain, or sudden leakage issues should be discussed with a doctor.",
      },
    ],
    serviceIncludes: [
      "Urostomy care coordination",
      "Pouch-change assistance",
      "Skin care awareness",
      "Caregiver education",
      "Doctor escalation guidance",
    ],
    idealFor: [
      "Post-surgery urostomy patients",
      "Elderly patients",
      "Caregivers learning stoma care",
      "Long-term home nursing",
    ],
    faqItems: [
      {
        question: "Can urostomy care be supported at home?",
        answer:
          "Yes. Home nursing support can help with pouch-change routines, hygiene, skin observation, and caregiver guidance.",
      },
      {
        question: "What should caregivers monitor?",
        answer:
          "Caregivers should monitor leakage, skin irritation, urine output changes, fever, pain, bleeding, and signs of infection.",
      },
      {
        question: "Can Medikold arrange supplies and nursing together?",
        answer:
          "Medikold can help coordinate nursing support and guide families on supplies based on patient requirements.",
      },
    ],
    relatedUrls: [
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
      { label: "Dressing at Home", href: "/dressing-at-home" },
      { label: "Doctor at Home", href: "/jodhpur/doctor-at-home" },
    ],
  },
  {
    slug: "why-should-you-get-injections-done-at-home",
    title: "Why Should You Get Injections Done at Home?",
    metaTitle: "Why Get Injections Done at Home? | Medikold",
    metaDescription:
      "Learn when injections at home make sense, who benefits, what safety checks matter, and how Medikold coordinates prescribed injection support in Jodhpur.",
    primaryKeyword: "why get injections done at home",
    secondaryKeywords: [
      "injection at home benefits",
      "nurse for injection at home",
      "injection at home jodhpur",
      "home injection service safety",
    ],
    intentLabel: "Injection Care Guide",
    intro:
      "Getting injections done at home can help patients avoid travel, reduce waiting time, and keep prescribed treatment routines consistent when nursing support is properly coordinated.",
    proofPoint:
      "This page supports informational search intent and links users toward the transactional injection-at-home booking page.",
    sections: [
      {
        heading: "Who benefits most",
        body:
          "Home injection support is useful for elderly patients, post-surgery patients, mobility-limited patients, chronic-care patients, and patients who need repeated prescribed injections.",
      },
      {
        heading: "Safety checks matter",
        body:
          "Before any injection, the prescription, medicine name, dose, timing, route, allergy history, and storage instructions should be clear.",
      },
      {
        heading: "When clinic or hospital care is better",
        body:
          "Patients with severe allergy history, unstable vitals, emergency symptoms, or unclear prescriptions should be reviewed by a doctor or hospital instead.",
      },
    ],
    serviceIncludes: [
      "Home injection awareness",
      "Prescription checklist",
      "Safety preparation guidance",
      "Booking pathway",
      "Related nursing support",
    ],
    idealFor: [
      "Patients comparing options",
      "Caregivers planning repeat injections",
      "Elderly patients",
      "Post-treatment support",
    ],
    faqItems: [
      {
        question: "Is getting injections at home convenient?",
        answer:
          "Yes. It can reduce travel, waiting time, and stress for patients who have a valid prescription and need nursing support.",
      },
      {
        question: "Are home injections safe?",
        answer:
          "They can be safe when based on doctor instructions, correct medicine handling, and trained support.",
      },
      {
        question: "How do I book injection at home with Medikold?",
        answer:
          "Use the injection-at-home page or contact Medikold with the prescription and patient details so the team can coordinate availability.",
      },
    ],
    relatedUrls: [
      { label: "Book Injection at Home", href: "/injection-at-home" },
      { label: "Jodhpur Injection Service", href: "/jodhpur/injections-at-home" },
      { label: "Home Nursing Services", href: "/jodhpur/home-nursing-services" },
    ],
  },
];

export const ROOT_CARE_PAGE_BY_SLUG = new Map(
  ROOT_CARE_PAGES.map((page) => [page.slug, page])
);

export function buildRootCarePath(slug: string) {
  return `/${slug}`;
}

export function buildRootCareCanonicalUrl(slug: string) {
  return `${BASE_URL}${buildRootCarePath(slug)}`;
}
