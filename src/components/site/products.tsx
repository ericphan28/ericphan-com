import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Container, Icon, SectionHeading } from "./brand";
import type { Product, SiteContent } from "@/lib/site/content";

function domainOf(href?: string) {
  if (!href) return "";
  try {
    return new URL(href).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function StatusBadge({ status, label }: { status: NonNullable<Product["status"]>; label: string }) {
  const tone =
    status === "live"
      ? "bg-success/10 text-success"
      : status === "pilot"
        ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
        : "bg-slate-500/10 text-muted";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

/** Ảnh chụp màn hình trong khung trình duyệt (thanh địa chỉ = tên miền thật). */
function Screenshot({ src, alt, domain, sizes, priority }: { src: string; alt: string; domain: string; sizes: string; priority?: boolean }) {
  return (
    <div className="browser-frame">
      <div className="flex items-center gap-2 border-b border-border bg-soft px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        {domain && (
          <span className="mx-auto truncate rounded-md bg-card px-3 py-0.5 text-xs text-muted border border-border">{domain}</span>
        )}
      </div>
      <div className="relative aspect-16/10">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" priority={priority} />
      </div>
    </div>
  );
}

export function Products({ c }: { c: SiteContent["products"] }) {
  return (
    <section id="products" className="py-20 sm:py-28">
      <Container>
        <SectionHeading tag={c.tag} title={c.title} lead={c.lead} />

        <div className="mt-14 space-y-20 sm:space-y-24">
          {c.featured.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                {p.image && (
                  <div className={flip ? "lg:order-2" : ""}>
                    <Screenshot
                      src={p.image}
                      alt={p.imageAlt || p.name}
                      domain={domainOf(p.links?.[0]?.href)}
                      sizes="(min-width: 1024px) 560px, 100vw"
                      priority={i === 0}
                    />
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-accent">{c.sectorNames[p.sector]}</span>
                    {p.status && <StatusBadge status={p.status} label={c.status[p.status]} />}
                  </div>
                  <h3 className="mt-3 text-2xl sm:text-[1.7rem] font-bold leading-snug tracking-[-0.015em] text-ink text-balance">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
                  {p.points && (
                    <ul className="mt-5 space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed text-foreground/90">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.links && (
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                      {p.links.map((l, li) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            li === 0
                              ? "inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
                              : "inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
                          }
                        >
                          {l.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <h3 className="mt-24 text-xl font-bold text-ink">{c.moreTitle}</h3>
        {/* Thẻ có ảnh và thẻ chỉ chữ để hai lưới riêng cho các hàng đều nhau */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.more.filter((p) => p.image).map((p) => (
            <MoreCard key={p.id} p={p} c={c} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.more.filter((p) => !p.image).map((p) => (
            <MoreCard key={p.id} p={p} c={c} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function MoreCard({ p, c }: { p: Product; c: SiteContent["products"] }) {
  return (
            <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-[0_16px_32px_-20px_rgb(15_42_92/0.35)]">
              {p.image && (
                <div className="relative aspect-16/10 border-b border-border bg-soft">
                  <Image src={p.image} alt={p.imageAlt || p.name} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">{c.sectorNames[p.sector]}</span>
                  {p.status && <StatusBadge status={p.status} label={c.status[p.status]} />}
                </div>
                <h4 className="mt-2.5 text-lg font-bold text-ink">{p.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                {p.links?.[0] && (
                  <a
                    href={p.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
                  >
                    {p.links[0].label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
  );
}

export function Sectors({ c }: { c: SiteContent["sectors"] }) {
  return (
    <section className="border-y border-border bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading tag={c.tag} title={c.title} lead={c.lead} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.items.map((s) => (
            <div key={s.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-bg text-accent">
                <Icon name={s.icon} />
              </div>
              <h3 className="mt-4 font-bold text-ink">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
