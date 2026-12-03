import { createDownloadToken } from "app/lib/download-token";

export const runtime = "nodejs";

const EMAIL_RE: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// The only place the n8n webhook is referenced. Swap this function to change email providers.
async function forwardToN8n(email: string): Promise<void> {
  const url: string | undefined = process.env.N8N_SUBSCRIBE_WEBHOOK_URL;
  if (!url) {
    throw new Error("N8N_SUBSCRIBE_WEBHOOK_URL is not configured");
  }
  const res: Response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      source: "productivity-os",
      subscribedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Subscribe webhook responded with status ${res.status}`);
  }
}

export async function POST(request: Request): Promise<Response> {
  let body: { email?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Send a JSON body with an email field." }, { status: 400 });
  }

  // Honeypot: a filled field means a bot. Pretend success, forward nothing.
  if (typeof body?.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const email: string = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    await forwardToN8n(email);
  } catch (err: unknown) {
    // Never block the download over a list failure.
    console.error("subscribe: failed to record email", err);
  }

  const token: string = await createDownloadToken();
  return Response.json({ ok: true, downloadUrl: `/api/download?t=${token}` });
}
