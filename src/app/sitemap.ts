import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/site/i18n";
import { POSTS } from "@/lib/site/posts";

function entry(path: string, lastModified: string, priority: number): MetadataRoute.Sitemap {
  const suffix = path === "/" ? "" : path;
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${suffix}`]));
  return LOCALES.map((l) => ({
    url: `${SITE_URL}/${l}${suffix}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = POSTS.map((p) => p.date).sort().at(-1) ?? "2026-12-01";
  return [...entry("/", latest, 1), ...POSTS.flatMap((p) => entry(`/blog/${p.slug}`, p.date, 0.7))];
}
