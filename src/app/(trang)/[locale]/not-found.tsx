"use client";

// not-found không nhận params → đọc ngôn ngữ từ đường dẫn. Chữ để ngay đây cho gói JS nhỏ.
import Link from "next/link";
import { usePathname } from "next/navigation";

const TEXT = {
  vi: { title: "Không tìm thấy trang", body: "Đường dẫn có thể đã đổi hoặc không còn.", home: "Về trang chủ" },
  en: { title: "Page not found", body: "The link may have changed or no longer exists.", home: "Back to home" },
};

export default function NotFound() {
  const pathname = usePathname() || "";
  const locale = pathname.startsWith("/en") ? "en" : "vi";
  const c = TEXT[locale];
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 pt-24">
      <div className="text-center">
        <p className="text-7xl font-extrabold tracking-tight gradient-text">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">{c.title}</h1>
        <p className="mt-2 text-muted">{c.body}</p>
        <Link
          href={`/${locale}`}
          className="mt-8 inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dark"
        >
          {c.home}
        </Link>
      </div>
    </section>
  );
}
