import { notFound } from "next/navigation";
import { Hero } from "@/components/site/hero";
import { Products, Sectors } from "@/components/site/products";
import { About, Articles, Operations, Process } from "@/components/site/sections";
import { Contact } from "@/components/site/contact";
import { COMPANY, getContent } from "@/lib/site/content";
import { POSTS } from "@/lib/site/posts";
import { SITE_URL, isLocale } from "@/lib/site/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getContent(locale);
  const vi = locale === "vi";

  // Dữ liệu có cấu trúc cho Google: người + công ty.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: vi ? "Thắng Phan" : "Eric Phan",
        alternateName: vi ? "Eric Phan" : "Thắng Phan",
        jobTitle: vi ? "Giám đốc" : "Director",
        url: `${SITE_URL}/${locale}`,
        image: `${SITE_URL}/images/chan-dung.jpg`,
        worksFor: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: vi ? COMPANY.legalNameVi : COMPANY.legalNameEn,
        url: COMPANY.website,
        logo: `${SITE_URL}/thuong-hieu/logo-ngang.png`,
        taxID: COMPANY.taxCode,
        email: COMPANY.email,
        telephone: "+84907136029",
        address: {
          "@type": "PostalAddress",
          streetAddress: "D2/062A Nam Sơn",
          addressLocality: "Xã Gia Kiệm",
          addressRegion: "Đồng Nai",
          addressCountry: "VN",
        },
        sameAs: [COMPANY.facebook],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero c={c.hero} secondaryHref={vi ? COMPANY.zaloHref : "#contact"} />
      <Sectors c={c.sectors} />
      <Products c={c.products} />
      <Operations c={c.operations} />
      <Process c={c.process} />
      <About c={c.about} />
      <Articles c={c.articles} posts={POSTS} locale={locale} />
      <Contact c={c.contact} locale={locale} />
    </>
  );
}
