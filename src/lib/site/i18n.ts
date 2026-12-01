// Ngôn ngữ của trang công khai. Thêm ngôn ngữ: thêm mã vào LOCALES + nội dung trong content.ts / posts.ts.
export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];

// Khách chính ở Việt Nam → mặc định tiếng Việt khi trình duyệt không nói rõ.
export const DEFAULT_LOCALE: Locale = "vi";

// Trang phục vụ ở www (máy chủ Coolify); ericphan.com chỉ chuyển hướng sang www.
export const SITE_URL = "https://www.ericphan.com";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; ogLocale: string; dateLocale: string }> = {
  vi: { label: "Tiếng Việt", htmlLang: "vi", ogLocale: "vi_VN", dateLocale: "vi-VN" },
  en: { label: "English", htmlLang: "en", ogLocale: "en_US", dateLocale: "en-US" },
};

/** Đường dẫn tuyệt đối của một trang theo từng ngôn ngữ, dùng cho canonical + hreflang. */
export function alternates(path: string, locale: Locale) {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: `${SITE_URL}/${locale}${suffix}`,
    languages: {
      vi: `${SITE_URL}/vi${suffix}`,
      en: `${SITE_URL}/en${suffix}`,
      "x-default": `${SITE_URL}/${DEFAULT_LOCALE}${suffix}`,
    },
  };
}
