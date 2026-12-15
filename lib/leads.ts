import type { LeadFormType } from "./turnstile-actions";

export type { LeadFormType } from "./turnstile-actions";
export {
  BLOG_ENQUIRY_TURNSTILE_ACTION,
  FORM_TURNSTILE_ACTIONS,
} from "./turnstile-actions";

/** Returns true only when Turnstile verification and the sheet endpoint confirm a saved row. */
export async function submitLead(
  formType: LeadFormType,
  data: Record<string, string>,
  turnstileToken: string,
): Promise<boolean> {
  if (!turnstileToken) {
    return false;
  }

  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        formType,
        data,
        pageUrl: window.location.href,
        "cf-turnstile-response": turnstileToken,
      }),
    });
    const result = (await response.json().catch(() => null)) as {
      success?: boolean;
    } | null;
    return response.ok && result?.success === true;
  } catch (error) {
    console.error(`[leads] Failed to submit ${formType}:`, error);
    return false;
  }
}
