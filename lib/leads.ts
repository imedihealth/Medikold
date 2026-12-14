export type LeadFormType =
  | "Home Appointment Request"
  | "Appointment Page"
  | "Contact Form"
  | "Pharmacy Order"
  | "Newsletter Signup"
  | "Equipment Inquiry";

/** Returns true only when the sheet endpoint confirms a saved row. */
export async function submitLead(formType: LeadFormType, data: Record<string, string>): Promise<boolean> {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formType, data, pageUrl: window.location.href }),
    });
    const result = (await response.json()) as { success?: boolean } | null;
    return response.ok && result?.success === true;
  } catch (error) {
    console.error(`[leads] Failed to submit ${formType}:`, error);
    return false;
  }
}
