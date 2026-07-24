/**
 * Shared client helper for submitting site forms to the Medikold
 * Google Apps Script Web App, which logs each lead into a Google Sheet
 * (one tab per formType) and emails a notification.
 *
 * See apps-script/medikold-leads.gs for the corresponding server script.
 */

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwoXMLuw9wm2sNLJdYwIc90KtZaH4CIrC5zaI9hTD2vNHOpHpMw4-pTVDRJu93iCTmrQQ/exec";

export type LeadFormType =
  | "Home Appointment Request"
  | "Appointment Page"
  | "Contact Form"
  | "Checkout / Order Inquiry"
  | "Pharmacy Order"
  | "Newsletter Signup"
  | "Equipment Inquiry";

/**
 * Fire-and-forget submission to the Apps Script Web App.
 * Uses no-cors because Apps Script Web Apps don't return browser-readable
 * CORS headers; the response is opaque but the write still succeeds server-side.
 */
export async function submitLead(
  formType: LeadFormType,
  data: Record<string, string>
): Promise<boolean> {
  const payload = new URLSearchParams({
    formType,
    pageUrl: typeof window !== "undefined" ? window.location.href : "",
    timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    ...data,
  });

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload.toString(),
    });
    return true;
  } catch (error) {
    console.error(`[leads] Failed to submit "${formType}":`, error);
    return false;
  }
}
