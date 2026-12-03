"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "app/components/ui/button";
import { Card } from "app/components/ui/card";

type Status = "idle" | "submitting" | "success";

export function EmailForm({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [downloadUrl, setDownloadUrl] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data: { ok?: boolean; downloadUrl?: string; message?: string; error?: string } =
        await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        if (data.downloadUrl) {
          setDownloadUrl(data.downloadUrl);
          window.location.href = data.downloadUrl;
        }
        return;
      }
      setError(
        data.message ||
          data.error ||
          (res.status === 400
            ? "That email does not look right. Please check it and try again."
            : "Something went wrong. Please try again.")
      );
    } catch {
      setError("Could not reach the server. Please try again.");
    }
    setStatus("idle");
  }

  if (status === "success" && !downloadUrl) {
    return (
      <Card className={className} role="status">
        <p className="font-display text-lg font-semibold">Thanks, you are on the list.</p>
      </Card>
    );
  }

  if (status === "success") {
    return (
      <Card className={className} role="status">
        <p className="font-display text-lg font-semibold">
          Your download is starting.
        </p>
        <p className="font-body text-[15px] leading-[1.45] mt-1">
          If nothing happens,{" "}
          <a
            href={downloadUrl}
            className="font-semibold underline decoration-2 underline-offset-2 hover:bg-amber"
          >
            download the kit here
          </a>
          .
        </p>
        <p className="font-body text-[13px] text-muted mt-2">
          This link expires in 15 minutes.
        </p>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <form onSubmit={onSubmit} noValidate={false}>
        <label
          htmlFor="kit-email"
          className="block font-display text-[13px] font-semibold mb-2"
        >
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="kit-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "kit-email-error" : undefined}
            className="flex-1 min-w-0 bg-card font-body text-[15px] text-ink placeholder:text-faint border-2 border-ink rounded-[12px] px-4 py-3 focus:outline-none focus:ring-[3px] focus:ring-blue"
          />
          {/* Honeypot: hidden from humans, bots fill it. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={status === "submitting"} className="disabled:opacity-60 disabled:cursor-not-allowed">
            {status === "submitting" ? "Sending..." : "Get the kit"}
          </Button>
        </div>
        {error ? (
          <p
            id="kit-email-error"
            role="alert"
            className="font-body text-[14px] text-ink mt-3 border-l-4 border-coral pl-3"
          >
            {error}
          </p>
        ) : (
          <p className="font-body text-[13px] text-muted mt-3">
            Free. One email, no spam.
          </p>
        )}
      </form>
    </Card>
  );
}
