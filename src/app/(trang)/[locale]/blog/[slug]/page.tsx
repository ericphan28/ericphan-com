import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { ArticleBody } from "@/components/site/article-body";
import { PostCover, formatDate } from "@/components/site/sections";
import { COMPANY, getContent } from "@/lib/site/content";
import { POSTS, getPost } from "@/lib/site/posts";
import { LOCALES, LOCALE_META, SITE_URL, alternates, isLocale } from "@/lib/site/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => POSTS.map((p) => ({ locale, slug: p.slug })));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post || !isLocale(locale)) return {};
  const t = post.text[locale];
  return {
    title: t.title,
    description: t.excerpt,
    alternates: alternates(`/blog/${slug}`, locale),
    openGraph: {
      type: "article",
      title: t.title,
      description: t.excerpt,
      url: `${SITE_URL}/${locale}/blog/${slug}`,
      locale: LOCALE_META[locale].ogLocale,
      publishedTime: post.date,
      authors: [locale === "vi" ? "Thắng Phan" : "Eric Phan"],
      ...(post.cover ? { images: [{ url: post.cover, width: 1280, height: 800 }] } : {}),
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post || !isLocale(locale)) notFound();
  const c = getContent(locale);
  const t = post.text[locale];
  const vi = locale === "vi";

  return (
    <article className="pt-28 sm:pt-32 pb-20">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-6">
        <Link href={`/${locale}#articles`} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent">
          <ArrowLeft className="h-4 w-4" />
          {c.post.back}
        </Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-accent">{c.post.caseStudy}</p>
        <h1 className="mt-3 text-3xl sm:text-[2.6rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink text-balance">{t.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{t.excerpt}</p>
        <p className="mt-6 text-sm text-muted">
          {vi ? "Thắng Phan" : "Eric Phan"} · {formatDate(post.date, locale)} · {post.minutes} {c.articles.minutes}
        </p>

        {/* Bài không có ảnh thì bỏ bìa — bìa màu trống to quá không mang thông tin */}
        {post.cover && (
          <div className="relative mt-10 aspect-16/10 overflow-hidden rounded-2xl border border-border bg-soft">
            <PostCover post={post} sizes="(min-width: 768px) 720px, 100vw" />
          </div>
        )}

        <div className="mt-6 border-t border-border pt-2">
          <ArticleBody source={t.body} />
        </div>

        <aside className="mt-16 flex flex-col gap-5 rounded-2xl border border-border bg-soft p-6 sm:flex-row sm:items-center">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#0b0f19]">
            <Image src="/images/chan-dung.jpg" alt={c.about.photoAlt} fill sizes="64px" className="object-cover" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{c.post.aboutAuthor}</p>
            <p className="mt-1 font-bold text-ink">{vi ? "Thắng Phan (Eric Phan)" : "Eric Phan"}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{c.post.authorBio}</p>
          </div>
          <a
            href={vi ? COMPANY.zaloHref : `/${locale}#contact`}
            target={vi ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            <MessageCircle className="h-4 w-4" />
            {c.post.contact}
          </a>
        </aside>
      </div>
    </article>
  );
}
