import { BUSINESS_URL } from "./business-config";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export type KeywordPriority = "High" | "Medium";

export type JodhpurKeywordPage = {
  slug: string;
  primaryKeyword: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: "Service";
  intent: "Transactional";
  volume: "High" | "Medium" | "Low";
  kd: "High" | "Medium" | "Low";
  priority: KeywordPriority;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  serviceIncludes: string[];
  idealFor: string[];
  intro: string;
  proofPoint: string;
  faqItems: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
};

export const JODHPUR_KEYWORD_PAGES: JodhpurKeywordPage[] = [
  {
    slug: "online-pharmacy",
    primaryKeyword: "online pharmacy jodhpur",
    title: "Online Pharmacy in Jodhpur",
    metaTitle: "Online Pharmacy in Jodhpur | Medikold",
    metaDescription:
      "Order medicines from Medikold online pharmacy in Jodhpur with prescription support, genuine medicines, refill help, and doorstep delivery.",
    category: "Service",
    intent: "Transactional",
    volume: "High",
    kd: "High",
    priority: "High",
    secondaryKeywords: [
      "online medicine order jodhpur",
      "pharmacy home delivery jodhpur",
      "prescription medicine jodhpur",
      "medical store online jodhpur",
    ],
    longTailKeywords: [
      "order prescription medicines online in jodhpur",
      "same day medicine delivery near pratap nagar jodhpur",
      "online pharmacy for chronic medicines in jodhpur",
      "home delivery pharmacy for senior citizens in jodhpur",
    ],
    serviceIncludes: [
      "Prescription medicine ordering",
      "Repeat refill support",
      "OTC healthcare essentials",
      "Medicine availability confirmation",
      "Doorstep delivery coordination",
    ],
    idealFor: [
      "Patients on regular medication",
      "Families managing post-surgery care",
      "Senior citizens",
      "Busy caregivers",
    ],
    intro:
      "Medikold helps families order medicines online in Jodhpur without repeated pharmacy visits. Share your prescription, confirm availability, and get support for genuine medicines delivered to your doorstep.",
    proofPoint:
      "Useful for chronic-care refills, post-discharge prescriptions, and urgent household healthcare needs across Jodhpur.",
    faqItems: [
      {
        question: "Can I order prescription medicines online in Jodhpur?",
        answer:
          "Yes. Share a valid prescription with Medikold and our team helps confirm medicine availability, dosage clarity, and delivery support in Jodhpur.",
      },
      {
        question: "Do you support recurring medicine refills?",
        answer:
          "Yes. Medikold can help families plan repeat medicine orders for chronic care, elderly care, and long-term treatment needs.",
      },
      {
        question: "Are all medicines available without a prescription?",
        answer:
          "No. Prescription-only and scheduled medicines require a valid prescription as per applicable medical rules.",
      },
    ],
    relatedSlugs: ["medicine-delivery-jodhpur", "home-nursing-services", "senior-care-jodhpur"],
  },
  {
    slug: "medicine-delivery-jodhpur",
    primaryKeyword: "medicine delivery jodhpur",
    title: "Medicine Delivery in Jodhpur",
    metaTitle: "Medicine Delivery in Jodhpur | Medikold",
    metaDescription:
      "Get medicine delivery in Jodhpur for prescriptions, refills, chronic care medicines, and home healthcare essentials through Medikold.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "High",
    priority: "High",
    secondaryKeywords: [
      "medicine home delivery jodhpur",
      "prescription delivery jodhpur",
      "same day medicine delivery jodhpur",
      "pharmacy delivery jodhpur",
    ],
    longTailKeywords: [
      "medicine delivery for elderly patients in jodhpur",
      "prescription medicine delivery near me in jodhpur",
      "urgent medicine delivery in jodhpur",
      "monthly medicine refill delivery jodhpur",
    ],
    serviceIncludes: [
      "Prescription upload support",
      "Medicine verification",
      "Home delivery coordination",
      "Refill reminders",
      "Healthcare essentials delivery",
    ],
    idealFor: [
      "Post-discharge patients",
      "Elderly patients",
      "Chronic disease management",
      "Home nursing cases",
    ],
    intro:
      "Medikold medicine delivery in Jodhpur is built for families who need reliable access to prescribed medicines, refills, and home healthcare supplies without extra travel.",
    proofPoint:
      "Best suited for repeat prescriptions, patient-care supplies, and families already using home nursing or diagnostic services.",
    faqItems: [
      {
        question: "How do I book medicine delivery in Jodhpur?",
        answer:
          "Send your prescription or medicine list through Medikold's booking channel. The team confirms availability and coordinates delivery details.",
      },
      {
        question: "Can medicines be delivered for long-term patients?",
        answer:
          "Yes. Medicine delivery can be planned for chronic patients, senior citizens, and post-operative patients who need recurring refills.",
      },
      {
        question: "Can I combine medicine delivery with nursing care?",
        answer:
          "Yes. Medicine delivery works well alongside nursing, doctor visits, lab tests, and other home healthcare services.",
      },
    ],
    relatedSlugs: ["online-pharmacy", "home-nursing-services", "doctor-at-home"],
  },
  {
    slug: "home-nursing-services",
    primaryKeyword: "home nursing services jodhpur",
    title: "Home Nursing Services in Jodhpur",
    metaTitle: "Home Nursing Services in Jodhpur | Medikold",
    metaDescription:
      "Book trained home nursing services in Jodhpur for patient care, elder care, post-surgery recovery, injections, vitals, and bedside support.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "Medium",
    priority: "High",
    secondaryKeywords: [
      "nurse at home jodhpur",
      "nursing attendant jodhpur",
      "patient care at home jodhpur",
      "home care nurse jodhpur",
    ],
    longTailKeywords: [
      "trained nurse at home for post surgery care in jodhpur",
      "home nursing service for elderly patient in jodhpur",
      "bedridden patient nursing care at home jodhpur",
      "female nurse at home in jodhpur for patient care",
    ],
    serviceIncludes: [
      "Vitals monitoring",
      "Medication support",
      "Post-surgery care",
      "Bedside assistance",
      "Caregiver coordination",
    ],
    idealFor: [
      "Elderly patients",
      "Post-operative recovery",
      "Bedridden patients",
      "Chronic illness care",
    ],
    intro:
      "Medikold provides home nursing services in Jodhpur for families who need trained clinical support at home. The service is structured around patient condition, care duration, and doctor instructions.",
    proofPoint:
      "A strong fit for post-surgery recovery, elder care, chronic disease support, and patients who need regular supervision at home.",
    faqItems: [
      {
        question: "What does a home nurse do in Jodhpur?",
        answer:
          "A home nurse can assist with vitals, medication, mobility, patient hygiene, injections, wound care coordination, and recovery supervision based on the care plan.",
      },
      {
        question: "Can I book home nursing for a few hours?",
        answer:
          "Yes. Care can be arranged based on patient need, from short visits to longer-duration support where available.",
      },
      {
        question: "Is home nursing useful after surgery?",
        answer:
          "Yes. Home nursing is commonly used for wound monitoring, mobility assistance, medication reminders, and post-operative recovery support.",
      },
    ],
    relatedSlugs: ["senior-care-jodhpur", "wound-care-jodhpur", "injections-at-home"],
  },
  {
    slug: "doctor-at-home",
    primaryKeyword: "doctor at home jodhpur",
    title: "Doctor at Home in Jodhpur",
    metaTitle: "Doctor at Home in Jodhpur | Medikold",
    metaDescription:
      "Book doctor at home in Jodhpur for medical consultation, follow-up visits, fever care, elderly care, and home healthcare coordination.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "Medium",
    priority: "High",
    secondaryKeywords: [
      "doctor home visit jodhpur",
      "physician home visit jodhpur",
      "medical consultation at home jodhpur",
      "general doctor at home jodhpur",
    ],
    longTailKeywords: [
      "book doctor home visit for elderly patient in jodhpur",
      "doctor consultation at home near me in jodhpur",
      "home visit doctor for fever in jodhpur",
      "physician home visit for post discharge patient jodhpur",
    ],
    serviceIncludes: [
      "Home medical assessment",
      "Prescription guidance",
      "Follow-up care planning",
      "Diagnostic recommendations",
      "Referral support where needed",
    ],
    idealFor: [
      "Senior citizens",
      "Fever and weakness",
      "Follow-up consultation",
      "Patients who cannot travel",
    ],
    intro:
      "Medikold helps arrange doctor at home services in Jodhpur for patients who need consultation without travelling to a clinic or hospital.",
    proofPoint:
      "Useful for elderly patients, fever cases, follow-up consultation, chronic condition review, and home-care planning.",
    faqItems: [
      {
        question: "Can I book a doctor home visit in Jodhpur?",
        answer:
          "Yes. Medikold helps coordinate doctor home visits based on location, availability, medical need, and preferred time.",
      },
      {
        question: "Can the doctor prescribe medicines during the visit?",
        answer:
          "Yes. After assessment, the doctor may prescribe medicines, suggest tests, or recommend further care if required.",
      },
      {
        question: "Who should choose doctor at home?",
        answer:
          "Doctor home visits are suitable for elderly patients, mobility-limited patients, fever care, follow-ups, and patients who need medical review at home.",
      },
    ],
    relatedSlugs: ["lab-tests-jodhpur", "medicine-delivery-jodhpur", "ecg-at-home"],
  },
  {
    slug: "lab-tests-jodhpur",
    primaryKeyword: "lab tests at home jodhpur",
    title: "Lab Tests at Home in Jodhpur",
    metaTitle: "Lab Tests at Home in Jodhpur | Medikold",
    metaDescription:
      "Book lab tests at home in Jodhpur with doorstep sample collection, blood tests, health packages, and report support from Medikold.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "Medium",
    priority: "High",
    secondaryKeywords: [
      "blood test at home jodhpur",
      "home sample collection jodhpur",
      "pathology test at home jodhpur",
      "diagnostic test at home jodhpur",
    ],
    longTailKeywords: [
      "book blood sample collection at home in jodhpur",
      "full body checkup home sample collection jodhpur",
      "fasting blood test at home in jodhpur",
      "home lab test for senior citizens in jodhpur",
    ],
    serviceIncludes: [
      "Blood sample collection",
      "Routine diagnostics",
      "Preventive health packages",
      "Report sharing support",
      "Doctor follow-up coordination",
    ],
    idealFor: [
      "Routine blood tests",
      "Preventive checkups",
      "Senior citizens",
      "Patients avoiding travel",
    ],
    intro:
      "Medikold lab tests at home in Jodhpur make routine diagnostics easier with doorstep sample collection and support for report sharing.",
    proofPoint:
      "Ideal for fasting tests, elderly patients, chronic disease monitoring, and families who want diagnostics without clinic waiting time.",
    faqItems: [
      {
        question: "Can I book blood sample collection at home in Jodhpur?",
        answer:
          "Yes. Medikold coordinates home sample collection for routine blood tests, preventive packages, and common diagnostic requirements.",
      },
      {
        question: "Are fasting blood tests available at home?",
        answer:
          "Yes. Morning slots can be requested for fasting tests depending on availability and test requirements.",
      },
      {
        question: "How are reports shared?",
        answer:
          "Reports are usually shared digitally after processing, depending on the test type and partner lab turnaround time.",
      },
    ],
    relatedSlugs: ["blood-test-jodhpur", "doctor-at-home", "full-body-checkup-at-home-jodhpur"],
  },
  {
    slug: "blood-test-jodhpur",
    primaryKeyword: "blood test jodhpur",
    title: "Blood Test in Jodhpur with Home Collection",
    metaTitle: "Blood Test in Jodhpur | Home Sample Collection | Medikold",
    metaDescription:
      "Book blood test in Jodhpur with home sample collection for CBC, thyroid, diabetes, lipid profile, liver, kidney, and preventive health checks.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "High",
    priority: "High",
    secondaryKeywords: [
      "blood test at home jodhpur",
      "blood sample collection jodhpur",
      "pathology lab jodhpur home collection",
      "home blood test booking jodhpur",
    ],
    longTailKeywords: [
      "cbc blood test home collection in jodhpur",
      "thyroid blood test at home jodhpur",
      "diabetes blood test home collection jodhpur",
      "lipid profile test at home in jodhpur",
    ],
    serviceIncludes: [
      "CBC and routine blood tests",
      "Diabetes and thyroid tests",
      "Lipid, liver, and kidney profiles",
      "Home sample pickup",
      "Digital report coordination",
    ],
    idealFor: [
      "Fasting tests",
      "Diabetes monitoring",
      "Health checkups",
      "Elderly patients",
    ],
    intro:
      "Book blood tests in Jodhpur with Medikold for home sample collection and convenient report support. The page targets patients who want diagnostic testing without visiting a collection center.",
    proofPoint:
      "Strong for high-intent searches around CBC, thyroid, diabetes, lipid profile, and routine health monitoring.",
    faqItems: [
      {
        question: "Which blood tests can be collected from home?",
        answer:
          "Common tests such as CBC, thyroid profile, diabetes tests, lipid profile, liver profile, kidney profile, and preventive packages can usually be coordinated.",
      },
      {
        question: "Can elderly patients book blood tests at home?",
        answer:
          "Yes. Home sample collection is especially useful for elderly, bedridden, and mobility-limited patients.",
      },
      {
        question: "Do I need a doctor's prescription for blood tests?",
        answer:
          "Many routine tests can be booked directly, while some tests may require doctor guidance depending on the case.",
      },
    ],
    relatedSlugs: ["lab-tests-jodhpur", "doctor-at-home", "senior-care-jodhpur"],
  },
  {
    slug: "ecg-at-home",
    primaryKeyword: "ecg at home jodhpur",
    title: "ECG at Home in Jodhpur",
    metaTitle: "ECG at Home in Jodhpur | Medikold",
    metaDescription:
      "Book ECG at home in Jodhpur with trained technician support, portable ECG setup, cardiac screening, and quick report coordination.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "home ecg service jodhpur",
      "portable ecg jodhpur",
      "cardiac test at home jodhpur",
      "ecg test home visit jodhpur",
    ],
    longTailKeywords: [
      "book portable ecg test at home in jodhpur",
      "ecg home visit for senior citizens jodhpur",
      "cardiac screening at home in jodhpur",
      "urgent ecg test at home near me jodhpur",
    ],
    serviceIncludes: [
      "Portable ECG setup",
      "Technician visit",
      "Recording support",
      "Report coordination",
      "Doctor follow-up guidance where needed",
    ],
    idealFor: [
      "Senior citizens",
      "Follow-up cardiac screening",
      "Patients with mobility limits",
      "Doctor-recommended ECG",
    ],
    intro:
      "Medikold ECG at home in Jodhpur helps patients complete cardiac screening at home using a portable ECG setup and trained visit support.",
    proofPoint:
      "Best for elderly patients, mobility-limited patients, and doctor-recommended cardiac checks.",
    faqItems: [
      {
        question: "Can ECG be done at home in Jodhpur?",
        answer:
          "Yes. Medikold can coordinate ECG at home with portable equipment and trained support based on availability.",
      },
      {
        question: "How long does a home ECG take?",
        answer:
          "The visit is usually quick. Setup, recording, and basic handover often take around 15 to 25 minutes depending on the patient.",
      },
      {
        question: "Is ECG at home safe for senior citizens?",
        answer:
          "Yes. ECG is non-invasive and commonly suitable for elderly patients when performed by trained personnel.",
      },
    ],
    relatedSlugs: ["doctor-at-home", "senior-care-jodhpur", "lab-tests-jodhpur"],
  },
  {
    slug: "oxygen-cylinder-rental",
    primaryKeyword: "oxygen cylinder rent jodhpur",
    title: "Oxygen Cylinder Rent in Jodhpur",
    metaTitle: "Oxygen Cylinder Rent in Jodhpur | Medikold",
    metaDescription:
      "Need oxygen cylinder rent in Jodhpur? Medikold helps coordinate oxygen support, home healthcare equipment, and patient-care assistance.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "oxygen cylinder rental jodhpur",
      "oxygen support at home jodhpur",
      "medical oxygen cylinder jodhpur",
      "oxygen cylinder for home jodhpur",
    ],
    longTailKeywords: [
      "oxygen cylinder rental for home patient in jodhpur",
      "medical oxygen support at home near me jodhpur",
      "oxygen cylinder for elderly patient jodhpur",
      "home healthcare oxygen cylinder rental jodhpur",
    ],
    serviceIncludes: [
      "Oxygen support coordination",
      "Home equipment guidance",
      "Patient-care planning",
      "Nursing support where needed",
      "Doctor follow-up coordination",
    ],
    idealFor: [
      "Home recovery patients",
      "Elderly patients",
      "Respiratory support cases",
      "Post-discharge care",
    ],
    intro:
      "Medikold helps families in Jodhpur coordinate oxygen cylinder rental and related home healthcare support for patients who require oxygen assistance at home.",
    proofPoint:
      "This page supports high-intent equipment searches and should be paired with nursing, doctor visit, and hospital bed rental pages.",
    faqItems: [
      {
        question: "Can I rent an oxygen cylinder for home use in Jodhpur?",
        answer:
          "Medikold can help coordinate oxygen cylinder rental and related home support based on availability and patient requirements.",
      },
      {
        question: "Do I need doctor advice for oxygen support?",
        answer:
          "Yes. Oxygen use should follow doctor guidance, especially for patients with respiratory, cardiac, or post-hospital conditions.",
      },
      {
        question: "Can nursing support be arranged with oxygen equipment?",
        answer:
          "Yes. Nursing or patient-care support can be coordinated where home monitoring and assistance are needed.",
      },
    ],
    relatedSlugs: ["hospital-bed-rental", "home-nursing-services", "doctor-at-home"],
  },
  {
    slug: "hospital-bed-rental",
    primaryKeyword: "hospital bed rental jodhpur",
    title: "Hospital Bed Rental in Jodhpur",
    metaTitle: "Hospital Bed Rental in Jodhpur | Medikold",
    metaDescription:
      "Arrange hospital bed rental in Jodhpur for home care patients, post-surgery recovery, elderly care, and long-term bedside support.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "medical bed on rent jodhpur",
      "patient bed rental jodhpur",
      "hospital bed for home jodhpur",
      "bedridden patient equipment jodhpur",
    ],
    longTailKeywords: [
      "hospital bed on rent for home patient in jodhpur",
      "medical bed rental for elderly patient jodhpur",
      "patient bed rental for post surgery recovery jodhpur",
      "home care hospital bed setup in jodhpur",
    ],
    serviceIncludes: [
      "Hospital bed rental coordination",
      "Home-care equipment guidance",
      "Patient mobility planning",
      "Nursing support alignment",
      "Caregiver assistance planning",
    ],
    idealFor: [
      "Bedridden patients",
      "Post-surgery recovery",
      "Elderly care",
      "Long-term home care",
    ],
    intro:
      "Medikold helps arrange hospital bed rental in Jodhpur for families setting up safer home care for recovering, elderly, or bedridden patients.",
    proofPoint:
      "A focused page for equipment-led home care searches that can convert into nursing, doctor visit, and senior care bookings.",
    faqItems: [
      {
        question: "Who needs a hospital bed at home?",
        answer:
          "Hospital beds are useful for bedridden patients, post-surgery recovery, elderly care, mobility limitations, and patients needing safer positioning.",
      },
      {
        question: "Can I combine hospital bed rental with nursing care?",
        answer:
          "Yes. Medikold can help coordinate nursing support with home-care equipment needs.",
      },
      {
        question: "Is hospital bed rental short-term or long-term?",
        answer:
          "Rental duration depends on patient needs and availability. Families can request short-term or longer-duration support.",
      },
    ],
    relatedSlugs: ["oxygen-cylinder-rental", "home-nursing-services", "senior-care-jodhpur"],
  },
  {
    slug: "wheelchair-rental",
    primaryKeyword: "wheelchair rental jodhpur",
    title: "Wheelchair Rental in Jodhpur",
    metaTitle: "Wheelchair Rental in Jodhpur | Medikold",
    metaDescription:
      "Arrange wheelchair rental in Jodhpur for elderly patients, post-surgery recovery, mobility support, and short-term home healthcare needs.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "wheelchair on rent jodhpur",
      "patient mobility equipment jodhpur",
      "medical equipment rental jodhpur",
      "wheelchair for elderly jodhpur",
    ],
    longTailKeywords: [
      "wheelchair on rent for elderly patient in jodhpur",
      "short term wheelchair rental near me jodhpur",
      "wheelchair rental for post surgery patient jodhpur",
      "home care mobility equipment rental jodhpur",
    ],
    serviceIncludes: [
      "Wheelchair rental coordination",
      "Mobility support planning",
      "Home-care equipment guidance",
      "Patient transfer support advice",
      "Related nursing support options",
    ],
    idealFor: [
      "Elderly patients",
      "Fracture recovery",
      "Post-surgery mobility",
      "Temporary mobility needs",
    ],
    intro:
      "Medikold wheelchair rental in Jodhpur helps patients and caregivers arrange mobility support for short-term recovery, elderly care, or daily movement assistance.",
    proofPoint:
      "A practical service page for low-competition local searches that often lead to broader home healthcare requirements.",
    faqItems: [
      {
        question: "Can I rent a wheelchair for short-term use in Jodhpur?",
        answer:
          "Yes. Wheelchair rental can be coordinated for short-term recovery, doctor visits, and temporary mobility support.",
      },
      {
        question: "Who should use wheelchair rental?",
        answer:
          "It is useful for elderly patients, post-surgery patients, fracture recovery, and anyone with temporary mobility limitations.",
      },
      {
        question: "Can Medikold help with other mobility equipment?",
        answer:
          "Medikold can guide families on related home-care equipment needs depending on patient condition.",
      },
    ],
    relatedSlugs: ["hospital-bed-rental", "senior-care-jodhpur", "physiotherapy-jodhpur"],
  },
  {
    slug: "physiotherapy-jodhpur",
    primaryKeyword: "physiotherapy at home jodhpur",
    title: "Physiotherapy at Home in Jodhpur",
    metaTitle: "Physiotherapy at Home in Jodhpur | Medikold",
    metaDescription:
      "Book physiotherapy at home in Jodhpur for pain relief, mobility recovery, post-surgery rehab, stroke recovery, and elderly rehabilitation.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "Medium",
    priority: "High",
    secondaryKeywords: [
      "home physiotherapy jodhpur",
      "physiotherapist home visit jodhpur",
      "rehabilitation at home jodhpur",
      "post surgery physiotherapy jodhpur",
    ],
    longTailKeywords: [
      "physiotherapist home visit for knee pain in jodhpur",
      "post surgery physiotherapy at home in jodhpur",
      "stroke rehabilitation at home in jodhpur",
      "elderly physiotherapy home service jodhpur",
    ],
    serviceIncludes: [
      "Mobility assessment",
      "Pain relief exercises",
      "Post-surgery rehab",
      "Stroke recovery support",
      "Progress tracking",
    ],
    idealFor: [
      "Orthopedic recovery",
      "Stroke rehabilitation",
      "Elderly mobility",
      "Post-surgery patients",
    ],
    intro:
      "Medikold physiotherapy at home in Jodhpur supports recovery, mobility improvement, and pain management without repeated travel to a clinic.",
    proofPoint:
      "A high-priority keyword page because physiotherapy searches are both local and conversion-oriented.",
    faqItems: [
      {
        question: "Can I book physiotherapy at home in Jodhpur?",
        answer:
          "Yes. Home physiotherapy can be coordinated based on condition, location, therapist availability, and recovery goals.",
      },
      {
        question: "Is physiotherapy at home useful after surgery?",
        answer:
          "Yes. It can help patients rebuild mobility, reduce stiffness, and follow a structured recovery plan after doctor approval.",
      },
      {
        question: "How many sessions are required?",
        answer:
          "The number of sessions depends on diagnosis, recovery stage, pain level, and therapist assessment.",
      },
    ],
    relatedSlugs: ["wheelchair-rental", "senior-care-jodhpur", "home-nursing-services"],
  },
  {
    slug: "senior-care-jodhpur",
    primaryKeyword: "senior citizen care jodhpur",
    title: "Senior Citizen Care in Jodhpur",
    metaTitle: "Senior Citizen Care in Jodhpur | Medikold",
    metaDescription:
      "Book senior citizen care in Jodhpur with home nursing, daily assistance, vitals support, medicine reminders, and caregiver coordination.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "elder care jodhpur",
      "elderly care at home jodhpur",
      "caregiver for senior citizens jodhpur",
      "old age care at home jodhpur",
    ],
    longTailKeywords: [
      "home care for elderly parents in jodhpur",
      "caregiver for senior citizen at home jodhpur",
      "nursing care for bedridden elderly patient jodhpur",
      "medicine reminder and daily care for elderly jodhpur",
    ],
    serviceIncludes: [
      "Daily care assistance",
      "Vitals monitoring",
      "Medication reminders",
      "Mobility support",
      "Family updates",
    ],
    idealFor: [
      "Elderly parents",
      "Bedridden patients",
      "Patients living alone",
      "Chronic care patients",
    ],
    intro:
      "Medikold senior citizen care in Jodhpur helps families support elderly parents at home through practical care, nursing coordination, and daily assistance.",
    proofPoint:
      "This page targets a high-trust local service where family decision-makers search with urgent, practical intent.",
    faqItems: [
      {
        question: "What is included in senior citizen care at home?",
        answer:
          "Care may include daily assistance, medicine reminders, vitals support, mobility help, nursing coordination, and caregiver updates.",
      },
      {
        question: "Can care be arranged for bedridden elderly patients?",
        answer:
          "Yes. Medikold can help plan nursing and patient-care support based on the patient's condition and family requirements.",
      },
      {
        question: "Can senior care include doctor visits and lab tests?",
        answer:
          "Yes. Senior care can be supported with doctor home visits, lab tests at home, pharmacy delivery, and equipment rental where needed.",
      },
    ],
    relatedSlugs: ["home-nursing-services", "doctor-at-home", "lab-tests-jodhpur"],
  },
  {
    slug: "injections-at-home",
    primaryKeyword: "injection at home jodhpur",
    title: "Injection at Home in Jodhpur",
    metaTitle: "Injection at Home in Jodhpur | Medikold",
    metaDescription:
      "Book injection at home in Jodhpur with trained nursing support for prescribed injections, IV support, diabetes care, and post-treatment needs.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "injection service at home jodhpur",
      "nurse for injection jodhpur",
      "iv injection at home jodhpur",
      "injection home visit jodhpur",
    ],
    longTailKeywords: [
      "book nurse for injection at home in jodhpur",
      "prescribed injection home service near me jodhpur",
      "diabetes injection support at home jodhpur",
      "iv drip and injection service at home jodhpur",
    ],
    serviceIncludes: [
      "Prescribed injection support",
      "Nursing visit coordination",
      "Vitals awareness",
      "Sterile procedure guidance",
      "Post-injection observation guidance",
    ],
    idealFor: [
      "Prescribed injections",
      "Diabetes care",
      "Post-surgery patients",
      "Elderly patients",
    ],
    intro:
      "Medikold injection at home in Jodhpur helps patients receive prescribed injections through trained nursing support without travelling to a clinic.",
    proofPoint:
      "A focused low-competition service page with strong conversion intent from patients and caregivers.",
    faqItems: [
      {
        question: "Can I book a nurse for injection at home in Jodhpur?",
        answer:
          "Yes. Medikold can coordinate trained nursing support for prescribed injections based on availability and patient location.",
      },
      {
        question: "Is a prescription required for injection at home?",
        answer:
          "Yes. Injection service should be based on a valid prescription or doctor instruction.",
      },
      {
        question: "Can injections be combined with home nursing care?",
        answer:
          "Yes. Injection visits can be part of a broader nursing or post-treatment care plan.",
      },
    ],
    relatedSlugs: ["home-nursing-services", "doctor-at-home", "medicine-delivery-jodhpur"],
  },
  {
    slug: "wound-care-jodhpur",
    primaryKeyword: "wound dressing at home jodhpur",
    title: "Wound Dressing at Home in Jodhpur",
    metaTitle: "Wound Dressing at Home in Jodhpur | Medikold",
    metaDescription:
      "Book wound dressing at home in Jodhpur for post-surgery dressing, bedsore care, diabetic wound care, and trained nursing support.",
    category: "Service",
    intent: "Transactional",
    volume: "Low",
    kd: "Low",
    priority: "Medium",
    secondaryKeywords: [
      "wound care jodhpur",
      "dressing at home jodhpur",
      "surgical dressing at home jodhpur",
      "bedsore dressing jodhpur",
    ],
    longTailKeywords: [
      "post surgery wound dressing at home in jodhpur",
      "diabetic wound care nurse at home jodhpur",
      "bedsore dressing service at home jodhpur",
      "suture wound dressing home visit jodhpur",
    ],
    serviceIncludes: [
      "Post-surgery dressing",
      "Wound observation",
      "Diabetic wound support",
      "Bedsore dressing coordination",
      "Doctor escalation guidance",
    ],
    idealFor: [
      "Post-operative wounds",
      "Bedridden patients",
      "Diabetic wounds",
      "Elderly patients",
    ],
    intro:
      "Medikold wound dressing at home in Jodhpur supports patients who need safer dressing care at home after surgery, injury, or long-term immobility.",
    proofPoint:
      "This page captures specific conversion searches that broader nursing pages often miss.",
    faqItems: [
      {
        question: "Can wound dressing be done at home in Jodhpur?",
        answer:
          "Yes. Medikold can coordinate trained support for wound dressing at home based on doctor instructions and wound condition.",
      },
      {
        question: "Do you support post-surgery dressing?",
        answer:
          "Yes. Post-surgery dressing, suture-area observation, and recovery support can be coordinated at home.",
      },
      {
        question: "When should a wound be shown to a doctor?",
        answer:
          "If there is fever, increasing pain, swelling, pus, bad smell, or bleeding, the patient should be reviewed by a doctor quickly.",
      },
    ],
    relatedSlugs: ["home-nursing-services", "injections-at-home", "doctor-at-home"],
  },
  {
    slug: "x-ray-at-home-jodhpur",
    primaryKeyword: "x ray at home in jodhpur",
    title: "X-ray at Home in Jodhpur",
    metaTitle: "X-ray at Home in Jodhpur | Medikold",
    metaDescription:
      "Book X-ray at home in Jodhpur with Medikold for portable diagnostic support, doctor-recommended imaging, elderly patients, and post-injury care.",
    category: "Service",
    intent: "Transactional",
    volume: "Medium",
    kd: "Medium",
    priority: "High",
    secondaryKeywords: [
      "x ray home service jodhpur",
      "portable x ray jodhpur",
      "xray at home jodhpur",
      "digital x ray at home jodhpur",
    ],
    longTailKeywords: [
      "book x ray at home for elderly patient in jodhpur",
      "portable x ray service near me in jodhpur",
      "home x ray for bedridden patient in jodhpur",
      "doctor recommended x ray at home in jodhpur",
    ],
    serviceIncludes: [
      "Portable X-ray coordination",
      "Home visit scheduling",
      "Doctor prescription guidance",
      "Digital report support",
      "Follow-up diagnostic coordination",
    ],
    idealFor: [
      "Bedridden patients",
      "Elderly patients",
      "Post-injury evaluation",
      "Patients advised imaging by a doctor",
    ],
    intro:
      "Medikold helps families book X-ray at home in Jodhpur for patients who cannot easily travel to a diagnostic centre. The service is useful when a doctor has advised imaging and the patient needs doorstep diagnostic support.",
    proofPoint:
      "Best suited for elderly, bedridden, post-injury, and mobility-limited patients who need portable X-ray coordination at home.",
    faqItems: [
      {
        question: "Can I book an X-ray at home in Jodhpur?",
        answer:
          "Yes. Medikold can help coordinate portable X-ray at home in Jodhpur based on location, availability, and the doctor's imaging advice.",
      },
      {
        question: "Is a doctor's prescription needed for home X-ray?",
        answer:
          "A doctor's recommendation is preferred because X-ray imaging should be done only when clinically required and with the correct body part and view mentioned.",
      },
      {
        question: "Who should use X-ray at home service?",
        answer:
          "It is most helpful for elderly, bedridden, injured, post-operative, or mobility-limited patients who find it difficult to visit a diagnostic centre.",
      },
    ],
    relatedSlugs: ["lab-tests-jodhpur", "doctor-at-home", "ecg-at-home"],
  },
];

export const JODHPUR_KEYWORD_PAGE_BY_SLUG = new Map(
  JODHPUR_KEYWORD_PAGES.map((page) => [page.slug, page])
);

export const HIGH_PRIORITY_JODHPUR_PAGES = JODHPUR_KEYWORD_PAGES.filter(
  (page) => page.priority === "High"
);

export function buildJodhpurPath(slug: string) {
  return `/jodhpur/${slug}`;
}

export function buildJodhpurCanonicalUrl(slug: string) {
  return `${BASE_URL}${buildJodhpurPath(slug)}`;
}
