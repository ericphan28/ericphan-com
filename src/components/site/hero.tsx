import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "./brand";
import type { SiteContent } from "@/lib/site/content";

export function Hero({ c, secondaryHref }: { c: SiteContent["hero"]; secondaryHref: string }) {
  return (
    <section className="hero-bg relative overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="fade-up inline-flex items-start gap-2 rounded-2xl sm:rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-sm font-medium text-muted">
              <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h1 className="fade-up anim-d1 mt-6 text-[2.35rem] leading-[1.12] sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.025em] text-ink text-balance">
              {c.title}
            </h1>
            <p className="fade-up anim-d2 mt-6 max-w-2xl text-lg leading-relaxed text-muted">{c.lead}</p>
            <div className="fade-up anim-d3 mt-8 flex flex-wrap gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-white shadow-sm hover:bg-accent-dark transition-colors"
              >
                {c.primary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={secondaryHref}
                target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-semibold text-ink hover:border-accent/40 hover:bg-card-hover transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent" />
                {c.secondary}
              </a>
            </div>
          </div>

          {/* Thẻ người đứng đầu + các hệ thống đang chạy */}
          <aside className="fade-up anim-d2 mx-auto w-full max-w-sm lg:max-w-none rounded-2xl border border-border bg-card p-5 shadow-[0_24px_48px_-24px_rgb(15_42_92/0.25)]">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#0b0f19]">
                <Image src="/images/chan-dung.jpg" alt={c.card.name} fill sizes="80px" className="object-cover" priority />
              </div>
              <div>
                <p className="text-lg font-bold text-ink">{c.card.name}</p>
                <p className="text-sm text-muted">{c.card.role}</p>
              </div>
            </div>
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{c.card.liveTitle}</p>
              <ul className="mt-3 space-y-2">
                {c.card.live.map((domain) => (
                  <li key={domain}>
                    <a
                      href={`https://${domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 -mx-2.5 hover:bg-soft transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-40 motion-safe:animate-ping" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                        </span>
                        <span className="truncate text-sm font-medium text-ink">{domain}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <dl className="fade-up anim-d4 mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 sm:grid-cols-4">
          {c.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">{s.value}</dd>
              <dd className="mt-1 text-sm leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
