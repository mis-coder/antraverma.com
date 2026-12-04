// Short-lived signed download tokens. Format: base64url("<expiryMs>") + "." + base64url(HMAC-SHA256).

const TOKEN_TTL_MS: number = 15 * 60 * 1000;
const encoder: TextEncoder = new TextEncoder();

function getSecret(): string {
  const secret: string | undefined = process.env.DOWNLOAD_TOKEN_SECRET;
  if (!secret) {
    throw new Error("DOWNLOAD_TOKEN_SECRET is not set; refusing to sign or verify download tokens.");
  }
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary: string = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]*$/.test(value)) return null;
  try {
    const padded: string = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
    const binary: string = atob(padded);
    const out: Uint8Array = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

async function sign(payload: string, secret: string): Promise<Uint8Array> {
  const key: CryptoKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig: ArrayBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return new Uint8Array(sig);
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  // Compare over the full length of the longer input; fold length mismatch into the result.
  let diff: number = a.length ^ b.length;
  const len: number = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

export async function createDownloadToken(): Promise<string> {
  const secret: string = getSecret();
  const expiry: string = String(Date.now() + TOKEN_TTL_MS);
  const signature: Uint8Array = await sign(expiry, secret);
  return `${toBase64Url(encoder.encode(expiry))}.${toBase64Url(signature)}`;
}

export async function verifyDownloadToken(token: string): Promise<boolean> {
  const secret: string = getSecret();
  try {
    if (typeof token !== "string" || token.length === 0 || token.length > 512) return false;
    const parts: string[] = token.split(".");
    if (parts.length !== 2) return false;
    const expiryBytes: Uint8Array | null = fromBase64Url(parts[0]);
    const givenSig: Uint8Array | null = fromBase64Url(parts[1]);
    if (!expiryBytes || !givenSig) return false;
    const expiry: string = new TextDecoder().decode(expiryBytes);
    if (!/^\d{1,16}$/.test(expiry)) return false;
    const expectedSig: Uint8Array = await sign(expiry, secret);
    const valid: boolean = timingSafeEqual(givenSig, expectedSig);
    return valid && Number(expiry) > Date.now();
  } catch {
    return false;
  }
}
