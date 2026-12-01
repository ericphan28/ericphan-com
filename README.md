# ericphan.com

Trang cá nhân của Thắng Phan (Eric Phan), Giám đốc Công ty TNHH Gia Kiệm Số, kèm dashboard nội bộ.
Next.js 16 (App Router), Tailwind CSS 4. Chạy trên Coolify của máy chủ Gia Kiệm Số: **đẩy `master` là lên production**.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/app/(trang)/[locale]/` | Trang công khai `/vi`, `/en`: root layout riêng (`<html lang>` theo ngôn ngữ), trang chủ, `blog/[slug]`, ảnh chia sẻ |
| `src/app/(quan-tri)/` | Root layout khu quản trị: `dashboard`, `auth`, `unlock` |
| `src/app/global-not-found.tsx` | 404 cho đường dẫn không khớp route (bật `experimental.globalNotFound` vì có hai root layout) |
| `src/app/api/lien-he/` | Nhận form liên hệ → tin Telegram |
| `src/proxy.ts` | Gắn ngôn ngữ vào đường dẫn (`/` → `/vi` hoặc `/en`), chặn dashboard khi chưa đăng nhập |
| `src/lib/site/content.ts` | **Toàn bộ chữ trang chủ, hai ngôn ngữ** + thông tin công ty |
| `src/lib/site/posts.ts` | Bài viết, hai ngôn ngữ (markdown rút gọn) |
| `src/components/site/` | Các mục của trang công khai |
| `public/images/san-pham/` | Ảnh chụp sản phẩm từ trang đang chạy (1280×800) |
| `assets/fonts/` | Be Vietnam Pro cho ảnh chia sẻ (giấy phép OFL kèm theo) |

## Quy tắc nội dung

- Chỉ đưa số liệu có nguồn (sổ vận hành `gikidi-server/docs`, README sản phẩm, chính trang đang chạy). Không tự nghĩ số.
- Không nêu tên khách hàng khi chưa được phép (doanh nghiệp DMS, trường học, câu lạc bộ bida…). Không đưa sản phẩm nội bộ / không công khai.
- Bản tiếng Việt viết vô nhân xưng, viết hoa kiểu câu. Soát trước khi đẩy:
  `grep -nE "\b([Tt]ôi|[Bb]ạn|[Mm]ình|[Cc]húng ta)\b" src/lib/site/*.ts`
- Ảnh chụp không được lộ dữ liệu cá nhân (tên cán bộ thật, số điện thoại, email riêng).
- Màu, phông theo bộ nhận diện `D:\Thang\_thuong-hieu\gia-kiem-so\` (xanh `#1D4ED8` → `#06B6D4`, chữ `#0F2A5C`, Be Vietnam Pro).

## Biến môi trường

| Biến | Dùng cho |
|---|---|
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Form liên hệ. Thiếu thì form báo lỗi và chỉ sang Zalo / email |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, … | Dashboard (đăng nhập, file manager, dữ liệu Freelancer) |

## Lệnh

```bash
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
```
