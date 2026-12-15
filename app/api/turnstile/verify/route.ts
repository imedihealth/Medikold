import { NextResponse } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { BLOG_ENQUIRY_TURNSTILE_ACTION } from "@/lib/turnstile-actions";

const ALLOWED_ACTIONS = new Set<string>([BLOG_ENQUIRY_TURNSTILE_ACTION]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: unknown;
      "cf-turnstile-response"?: unknown;
      turnstileToken?: unknown;
    } | null;

    const action =
      typeof body?.action === "string" && ALLOWED_ACTIONS.has(body.action)
        ? body.action
        : null;

    if (!action) {
      return NextResponse.json(
        { success: false, message: "Invalid verification action." },
        { status: 400 },
      );
    }

    const token = body?.["cf-turnstile-response"] ?? body?.turnstileToken;
    const verification = await verifyTurnstileToken({
      token,
      expectedAction: action,
      request,
    });

    if (!verification.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete the human verification and try again.",
        },
        { status: 403 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Turnstile verification endpoint error", error);
    return NextResponse.json(
      { success: false, message: "Verification failed. Please try again." },
      { status: 403 },
    );
  }
}
