import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark, Container, Icon, SectionHeading } from "./brand";
import { COMPANY, type SiteContent } from "@/lib/site/content";
import { LOCALE_META, type Locale } from "@/lib/site/i18n";
import type { Post } from "@/lib/site/posts";

export function Operations({ c }: { c: SiteContent["operations"] }) {
  return (
    <section id="operations" className="relative overflow-hidden bg-[#0b1f45] py-20 sm:py-28 text-white dark:bg-[#081633]">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(40rem 20rem at 90% 0%, rgb(6 182 212 / 0.18), transparent 60%), radial-gradient(40rem 24rem at 0% 100%, rgb(29 78 216 / 0.35), transparent 60%)",
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading tag={c.tag} title={c.title} lead={c.lead} tone="inverse" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((it) => (
            <div key={it.name} className="bg-[#0b1f45] p-6 dark:bg-[#081633]">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-cyan-300">
                <Icon name={it.icon} />
              </div>
              <h3 className="mt-4 font-bold">{it.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/75">{it.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-blue-100/60">{c.note}</p>
      </Container>
    </section>
  );
}

export function Process({ c }: { c: SiteContent["process"] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading tag={c.tag} title={c.title} />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {c.steps.map((s, i) => (
            <li key={s.name} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-accent text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < c.steps.length - 1 && <span className="hidden h-px flex-1 bg-border lg:block" aria-hidden="true" />}
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function About({ c }: { c: SiteContent["about"] }) {
  return (
    <section id="about" className="border-y border-border bg-soft py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-[#0b0f19] lg:mx-0">
              <Image src="/images/chan-dung.jpg" alt={c.photoAlt} fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover" />
            </div>
            <dl className="mx-auto mt-6 max-w-sm space-y-3 rounded-xl border border-border bg-card p-5 text-sm lg:mx-0">
              {c.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SectionHeading tag={c.tag} title={c.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
              {c.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {c.principles.map((pr) => (
                <li key={pr.name} className="rounded-xl border border-border bg-card p-5">
                  <p className="font-bold text-ink">{pr.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pr.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function formatDate(date: string, locale: Locale) {
  // vi: 1/12/2026 · en: December 1, 2026
  return new Date(`${date}T00:00:00+07:00`).toLocaleDateString(LOCALE_META[locale].dateLocale, {
    day: "numeric",
    month: locale === "vi" ? "numeric" : "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
}

/** Bìa bài viết: ảnh chụp sản phẩm, hoặc bìa màu thương hiệu (không lặp tiêu đề) khi bài không có ảnh. */
export function PostCover({ post, sizes }: { post: Post; sizes: string }) {
  if (post.cover) {
    return <Image src={post.cover} alt="" fill sizes={sizes} className="object-cover object-top" />;
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#0f2a5c] via-[#1d4ed8] to-[#06b6d4]">
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "18px 18px" }}
        aria-hidden="true"
      />
      <BrandMark className="relative h-16 w-16 drop-shadow-lg" id={`cover-${post.slug}`} />
    </div>
  );
}

export function Articles({ c, posts, locale }: { c: SiteContent["articles"]; posts: Post[]; locale: Locale }) {
  return (
    <section id="articles" className="py-20 sm:py-28">
      <Container>
        <SectionHeading tag={c.tag} title={c.title} lead={c.lead} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post) => {
            const t = post.text[locale];
            return (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-[0_16px_32px_-20px_rgb(15_42_92/0.35)]"
              >
                <div className="relative aspect-video border-b border-border bg-soft">
                  <PostCover post={post} sizes="(min-width: 768px) 360px, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-muted">
                    {formatDate(post.date, locale)} · {post.minutes} {c.minutes}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-ink group-hover:text-accent transition-colors">{t.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{t.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent">
                    {c.read}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function Footer({ c, nav, locale }: { c: SiteContent["footer"]; nav: SiteContent["nav"]; locale: Locale }) {
  const home = `/${locale}`;
  const vi = locale === "vi";
  return (
    <footer className="border-t border-border bg-soft">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" id="ftr" />
              <span className="font-extrabold tracking-tight text-ink">GIA KIỆM SỐ</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{c.tagline}</p>
          </div>
          <nav className="grid content-start gap-2.5 text-sm">
            <a href={`${home}#products`} className="text-muted hover:text-ink">{nav.products}</a>
            <a href={`${home}#operations`} className="text-muted hover:text-ink">{nav.operations}</a>
            <a href={`${home}#about`} className="text-muted hover:text-ink">{nav.about}</a>
            <a href={`${home}#articles`} className="text-muted hover:text-ink">{nav.articles}</a>
            <a href={`${home}#contact`} className="text-muted hover:text-ink">{nav.contact}</a>
          </nav>
          <div className="space-y-2.5 text-sm text-muted">
            <p className="font-semibold text-ink">{vi ? COMPANY.legalNameVi : COMPANY.legalNameEn}</p>
            <p>
              {c.taxCode}: {COMPANY.taxCode}
            </p>
            <p>{vi ? COMPANY.addressVi : COMPANY.addressEn}</p>
            <p>
              <a href={COMPANY.phoneHref} className="hover:text-ink">{COMPANY.phone}</a>
              {" · "}
              <a href={`mailto:${COMPANY.email}`} className="hover:text-ink">{COMPANY.email}</a>
            </p>
            <p>
              <a href={COMPANY.website} target="_blank" rel="noopener noreferrer" className="hover:text-ink">giakiemso.com</a>
              {" · "}
              <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Facebook</a>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {c.rights}
        </p>
      </Container>
    </footer>
  );
}
