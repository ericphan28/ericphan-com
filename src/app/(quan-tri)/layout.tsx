// Root layout của khu quản trị (dashboard, đăng nhập, mở khóa). Trang công khai dùng root layout riêng
// ở app/(trang)/[locale]/layout.tsx để <html lang> theo ngôn ngữ.
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ericphan.com"),
  title: "Eric Phan — Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme init — chạy ngay trước khi React hydrate để tránh flash sáng/tối */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(){try{var t=localStorage.getItem("theme");("dark"===t||!t&&matchMedia("(prefers-color-scheme:dark)").matches)&&document.documentElement.classList.add("dark")}catch(e){}}()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
