import { NextResponse } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";
import {
  FORM_TURNSTILE_ACTIONS,
  type LeadFormType,
} from "@/lib/turnstile-actions";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwoXMLuw9wm2sNLJdYwIc90KtZaH4CIrC5zaI9hTD2vNHOpHpMw4-pTVDRJu93iCTmrQQ/exec";

const FORM_TYPES = new Set<string>(Object.keys(FORM_TURNSTILE_ACTIONS));

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      formType?: string;
      data?: Record<string, unknown>;
      pageUrl?: unknown;
      "cf-turnstile-response"?: unknown;
      turnstileToken?: unknown;
    } | null;

    if (
      !body ||
      typeof body.formType !== "string" ||
      !FORM_TYPES.has(body.formType) ||
      typeof body.data !== "object" ||
      !body.data ||
      Array.isArray(body.data)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid enquiry." },
        { status: 400 },
      );
    }

    const expectedAction =
      FORM_TURNSTILE_ACTIONS[body.formType as LeadFormType];
    const token = body["cf-turnstile-response"] ?? body.turnstileToken;
    const verification = await verifyTurnstileToken({
      token,
      expectedAction,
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

    const fields = Object.fromEntries(
      Object.entries(body.data)
        .filter(
          ([key, value]) =>
            key.length < 60 &&
            typeof value === "string" &&
            value.length <= 2000,
        )
        .map(([key, value]) => [key, String(value).trim()]),
    );

    if (!Object.keys(fields).length) {
      return NextResponse.json(
        { success: false, message: "No enquiry details provided." },
        { status: 400 },
      );
    }

    const payload = new URLSearchParams({
      formType: body.formType,
      pageUrl: typeof body.pageUrl === "string" ? body.pageUrl.slice(0, 500) : "",
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      ...fields,
    });

    const upstream = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    const result = (await upstream.json().catch(() => null)) as {
      result?: string;
    } | null;

    if (!upstream.ok || result?.result !== "success") {
      console.error(
        "Medikold lead endpoint rejected enquiry",
        upstream.status,
        result,
      );
      return NextResponse.json(
        { success: false, message: "Could not save the enquiry." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Medikold lead submission failed", error);
    return NextResponse.json(
      { success: false, message: "Could not save the enquiry." },
      { status: 502 },
    );
  }
}
