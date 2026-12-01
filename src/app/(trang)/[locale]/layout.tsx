// Layout gốc của trang công khai (/vi, /en). Là root layout riêng để <html lang> đúng theo ngôn ngữ;
// dashboard / đăng nhập dùng root layout khác ở app/(quan-tri)/layout.tsx.
import "../../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro } from "next/font/google";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/sections";
import { COMPANY, getContent } from "@/lib/site/content";
import { LOCALES, LOCALE_META, SITE_URL, alternates, isLocale } from "@/lib/site/i18n";

// Be Vietnam Pro: đúng phông của logo Gia Kiệm Số và có đủ bộ chữ tiếng Việt (Geist cũ thì không).
const bodyFont = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#07122a" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: c.meta.title, template: `%s — ${locale === "vi" ? "Thắng Phan" : "Eric Phan"}` },
    description: c.meta.description,
    applicationName: "ericphan.com",
    authors: [{ name: locale === "vi" ? "Thắng Phan (Eric Phan)" : "Eric Phan", url: SITE_URL }],
    alternates: alternates("/", locale),
    openGraph: {
      type: "website",
      siteName: "ericphan.com",
      title: c.meta.title,
      description: c.meta.description,
      url: `${SITE_URL}/${locale}`,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
    robots: { index: true, follow: true },
  };
}

// Chạy trước khi trang hiện để không nháy sáng/tối.
const themeScript = `!function(){try{var t=localStorage.getItem("theme");("dark"===t||!t&&matchMedia("(prefers-color-scheme:dark)").matches)&&document.documentElement.classList.add("dark")}catch(e){}}()`;

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getContent(locale);

  return (
    <html lang={LOCALE_META[locale].htmlLang} className={`${bodyFont.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <Header
          locale={locale}
          ctaHref={locale === "vi" ? COMPANY.zaloHref : `/${locale}#contact`}
          labels={{ ...c.nav, name: c.hero.card.name, role: c.hero.card.role }}
        />
        <main className="flex-1">{children}</main>
        <Footer c={c.footer} nav={c.nav} locale={locale} />
      </body>
    </html>
  );
}
