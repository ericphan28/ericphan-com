import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/api/", "/auth/", "/unlock", "/vi/file-manager", "/en/file-manager"],
    },
    sitemap: "https://www.ericphan.com/sitemap.xml",
  };
}
