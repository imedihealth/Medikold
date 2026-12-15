export type LeadFormType =
  | "Home Appointment Request"
  | "Appointment Page"
  | "Contact Form"
  | "Pharmacy Order"
  | "Newsletter Signup"
  | "Equipment Inquiry";

export const TURNSTILE_SITEKEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY || "0x4AAAAAAGwq_naSHfphEabU";

export const FORM_TURNSTILE_ACTIONS: Record<LeadFormType, string> = {
  "Home Appointment Request": "home_appointment",
  "Appointment Page": "appointment_page",
  "Contact Form": "contact_form",
  "Pharmacy Order": "pharmacy_order",
  "Newsletter Signup": "newsletter_signup",
  "Equipment Inquiry": "equipment_inquiry",
};

export const BLOG_ENQUIRY_TURNSTILE_ACTION = "blog_enquiry";
