"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { SiteContent } from "@/lib/site/content";
import type { Locale } from "@/lib/site/i18n";

type Status = "idle" | "sending" | "ok" | "fail";

const field =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-[0.95rem] text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function ContactForm({ c, locale }: { c: SiteContent["contact"]["form"]; locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/lien-he", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("fail");
    }
  }

  if (status === "ok") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-success" aria-hidden="true" />
        <p className="mt-4 text-lg font-semibold text-ink">{c.ok}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h3 className="text-xl font-bold text-ink">{c.title}</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{c.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{c.org}</span>
          <input name="org" maxLength={150} autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{c.reach}</span>
          <input name="reach" required maxLength={120} placeholder={c.reachHint} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{c.need}</span>
          <select name="need" className={field} defaultValue={c.needs[0]}>
            {c.needs.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-ink">{c.message}</span>
          <textarea name="message" required rows={5} maxLength={3000} placeholder={c.messageHint} className={`${field} resize-y`} />
        </label>
        {/* Bẫy máy gửi rác: người thật không thấy ô này */}
        <label className="hidden" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "sending" ? c.sending : c.send}
      </button>
      {status === "fail" && (
        <p className="mt-4 text-sm font-medium text-red-600 dark:text-red-400" role="alert">
          {c.fail}
        </p>
      )}
    </form>
  );
}
