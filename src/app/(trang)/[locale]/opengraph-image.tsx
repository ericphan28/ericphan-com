// Ảnh chia sẻ (Facebook, Zalo, LinkedIn…) cho từng ngôn ngữ. Phông Be Vietnam Pro nạp từ assets/fonts
// để chữ tiếng Việt có dấu hiển thị đúng (phông mặc định của next/og không có dấu tiếng Việt).
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getContent } from "@/lib/site/content";
import { isLocale } from "@/lib/site/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Thắng Phan (Eric Phan) — Gia Kiệm Số";

const fontBold = readFile(join(process.cwd(), "assets/fonts/BeVietnamPro-Bold.ttf"));
const fontMedium = readFile(join(process.cwd(), "assets/fonts/BeVietnamPro-Medium.ttf"));
const portrait = readFile(join(process.cwd(), "public/images/chan-dung.jpg"), "base64");

const MARK = `data:image/svg+xml;base64,${Buffer.from(
  `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1D4ED8"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs><rect width="120" height="120" rx="28" fill="url(#g)"/><path d="M81.2 38.8 A30 30 0 1 0 90 60" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M90 60 H63" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><rect x="87" y="17" width="10" height="10" rx="2.5" fill="#fff"/><rect x="101" y="10" width="7" height="7" rx="1.8" fill="#fff" opacity=".8"/><rect x="102" y="23" width="5" height="5" rx="1.3" fill="#fff" opacity=".55"/></svg>`,
).toString("base64")}`;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "vi";
  const c = getContent(locale);
  const [bold, medium, photo] = await Promise.all([fontBold, fontMedium, portrait]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0b1f45 0%, #0f2a5c 55%, #134e8f 100%)",
          fontFamily: "Be Vietnam Pro",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={MARK} width={56} height={56} alt="" />
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>GIA KIỆM SỐ</div>
          </div>
          <div style={{ marginTop: 40, fontSize: 30, fontWeight: 500, color: "#9fd8ff" }}>{c.hero.card.name}</div>
          <div style={{ marginTop: 10, fontSize: 54, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 }}>{c.hero.title}</div>
          <div style={{ marginTop: 28, fontSize: 24, fontWeight: 500, color: "#c7d6ee" }}>
            {locale === "vi" ? "Giám đốc Công ty TNHH Gia Kiệm Số · ericphan.com" : "Director, Gia Kiem So Co., Ltd. · ericphan.com"}
          </div>
        </div>
        <img
          src={`data:image/jpeg;base64,${photo}`}
          width={300}
          height={300}
          alt=""
          style={{ borderRadius: 36, border: "6px solid rgba(255,255,255,0.12)", objectFit: "cover" }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Be Vietnam Pro", data: bold, weight: 700, style: "normal" },
        { name: "Be Vietnam Pro", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
