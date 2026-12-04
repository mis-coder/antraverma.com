import { readFile } from "node:fs/promises";
import path from "node:path";
import { verifyDownloadToken } from "app/lib/download-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const token: string = new URL(request.url).searchParams.get("t") ?? "";
  const allowed: boolean = await verifyDownloadToken(token);
  if (!allowed) {
    return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store" } });
  }

  const file: Buffer = await readFile(path.join(process.cwd(), "private", "ai-os-starter-kit.zip"));
  return new Response(new Uint8Array(file), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="ai-os-starter-kit.zip"',
      "Content-Length": String(file.length),
      "Cache-Control": "no-store",
    },
  });
}
