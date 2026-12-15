import "server-only";

type TurnstileSiteverifyResponse = {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

function getAllowedHostnames(): Set<string> {
  const configured = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);

  if (configured.length > 0) {
    return new Set(configured);
  }

  // Only allow localhost/127.0.0.1 automatically in local non-production dev.
  if (process.env.NODE_ENV !== "production") {
    return new Set(["localhost", "127.0.0.1"]);
  }

  return new Set();
}

function getClientIp(request: Request): string | undefined {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return undefined;
}

export async function verifyTurnstileToken({
  token,
  expectedAction,
  request,
}: {
  token: unknown;
  expectedAction: string;
  request: Request;
}): Promise<{ ok: boolean; errorCodes?: string[] }> {
  const secret = process.env.TURNSTILE_SECRET?.trim();
  const expectedHostnames = getAllowedHostnames();

  if (
    !secret ||
    expectedHostnames.size === 0 ||
    typeof token !== "string" ||
    token.length === 0 ||
    token.length > 2048
  ) {
    return { ok: false };
  }

  const remoteip = getClientIp(request);

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: new URLSearchParams({
          secret,
          response: token,
          ...(remoteip ? { remoteip } : {}),
        }),
      },
    );

    if (!response.ok) {
      return { ok: false };
    }

    const result =
      (await response.json()) as TurnstileSiteverifyResponse | null;

    if (
      !result ||
      result.success !== true ||
      result.action !== expectedAction ||
      typeof result.hostname !== "string" ||
      !expectedHostnames.has(result.hostname.toLowerCase())
    ) {
      return { ok: false, errorCodes: result?.["error-codes"] };
    }

    return { ok: true };
  } catch (error) {
    console.error("Turnstile siteverify request failed", error);
    return { ok: false };
  }
}
