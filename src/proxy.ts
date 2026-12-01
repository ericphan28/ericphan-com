// Next 16: «middleware» đổi tên thành «proxy» (node_modules/next/dist/docs/.../proxy.md).
import { NextRequest, NextResponse } from "next/server";
import { createMiddlewareSupabase } from "@/lib/supabase-middleware";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/site/i18n";

function localeFromHeaders(req: NextRequest): Locale {
  const accept = (req.headers.get("accept-language") || "").toLowerCase();
  if (!accept) return DEFAULT_LOCALE;
  // Ngôn ngữ đứng trước trong Accept-Language thắng.
  const vi = accept.indexOf("vi");
  const en = accept.indexOf("en");
  if (vi === -1 && en === -1) return DEFAULT_LOCALE;
  if (vi === -1) return "en";
  if (en === -1) return "vi";
  return vi < en ? "vi" : "en";
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ── Khu quản trị: bắt buộc đăng nhập ──
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/api/dashboard")) {
    const { supabase, response } = createMiddlewareSupabase(req);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) return response;
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const unlockUrl = new URL("/unlock", req.url);
    unlockUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(unlockUrl);
  }

  // ── Không gắn ngôn ngữ: API, đăng nhập, mở khóa, tệp tĩnh ──
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/unlock") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/image") ||
    pathname.startsWith("/thuong-hieu") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // ── Đã có ngôn ngữ trong đường dẫn ──
  const first = pathname.split("/").filter(Boolean)[0];
  if (first && isLocale(first)) {
    const res = NextResponse.next();
    res.cookies.set("locale", first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  // ── Chưa có: chuyển sang /vi/... hoặc /en/... (ưu tiên cookie → trình duyệt → mặc định) ──
  const cookie = req.cookies.get("locale")?.value;
  const locale = cookie && isLocale(cookie) ? cookie : localeFromHeaders(req);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)"],
};
