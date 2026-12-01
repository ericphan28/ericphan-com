// Nhận yêu cầu từ form liên hệ trang chủ → gửi tin Telegram về chủ dự án.
// Biến môi trường (đặt trên Coolify, cùng tên với /etc/gikidi/telegram.env của máy chủ):
//   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
// Thiếu biến → trả 503, form báo khách nhắn Zalo / email.

import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

export const runtime = "nodejs";

// Node 22 thử lần lượt IPv6/IPv4 (happy eyeballs), mỗi lượt chờ 250 ms. Từ máy chủ ở VN, bắt tay TCP tới
// api.telegram.org mất ~370 ms → mọi lượt hết giờ, fetch báo ETIMEDOUT (đo 1/12/2026). Nâng lên 2 giây.
setDefaultAutoSelectFamilyAttemptTimeout(2000);

const LIMITS = { name: 100, org: 150, reach: 120, need: 80, message: 3000 } as const;

// Chống gửi dồn: tối đa 5 lần / 10 phút cho mỗi IP (bộ nhớ trong tiến trình — đủ cho một container).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\s+\n/g, "\n").trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Ô bẫy có chữ = máy gửi rác: trả "ok" để máy không thử lại, nhưng không gửi đi.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const org = clean(body.org, LIMITS.org);
  const reach = clean(body.reach, LIMITS.reach);
  const need = clean(body.need, LIMITS.need);
  const message = clean(body.message, LIMITS.message);
  const locale = body.locale === "en" ? "en" : "vi";

  if (!name || !reach || message.length < 5) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return Response.json({ ok: false, error: "rate" }, { status: 429 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[lien-he] thiếu TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID");
    return Response.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const lines = [`[ericphan.com] Yêu cầu liên hệ mới (${locale.toUpperCase()})`, `Họ tên: ${name}`];
  if (org) lines.push(`Đơn vị: ${org}`);
  lines.push(`Liên lạc: ${reach}`);
  if (need) lines.push(`Nhu cầu: ${need}`);
  lines.push("", message);
  const text = lines.join("\n");

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error("[lien-he] Telegram trả", res.status);
      return Response.json({ ok: false }, { status: 502 });
    }
  } catch (err) {
    console.error("[lien-he] lỗi gửi Telegram", err);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
