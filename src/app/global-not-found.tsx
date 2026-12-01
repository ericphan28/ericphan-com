// Trang 404 cho đường dẫn không khớp route nào. Cần vì app có hai root layout
// ((trang)/[locale] và (quan-tri)) — xem node_modules/next/dist/docs/.../not-found.md mục global-not-found.
import "./globals.css";
import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";

const font = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "700", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "404 — Không tìm thấy trang / Page not found",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="vi" className={`${font.variable} antialiased`}>
      <body className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-7xl font-extrabold tracking-tight gradient-text">404</p>
          <h1 className="mt-4 text-2xl font-bold text-ink">Không tìm thấy trang</h1>
          <p className="mt-1 text-muted">Page not found</p>
          <div className="mt-8 flex justify-center gap-3">
            <a href="/vi" className="rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dark">
              Về trang chủ
            </a>
            <a href="/en" className="rounded-lg border border-border px-5 py-3 font-semibold text-ink hover:bg-soft">
              Home (English)
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
