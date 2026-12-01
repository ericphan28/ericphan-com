// Bài viết song ngữ. Nội dung dạng markdown rút gọn: "## ", "### ", "- ", "1. ", "> ", bảng "| a | b |", **đậm**, `mã`, [chữ](link).
// Số liệu trong bài lấy từ gikidi-server/docs (roi-vercel, tong-quan-may-chu) và chính các trang đang chạy.
import type { Locale } from "./i18n";

export interface PostText {
  title: string;
  excerpt: string;
  body: string;
}

export interface Post {
  slug: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  cover?: string; // ảnh bìa trong /public (không có thì dùng bìa chữ)
  text: Record<Locale, PostText>;
}

export const POSTS: Post[] = [
  {
    slug: "running-our-own-server",
    date: "2026-12-01",
    minutes: 5,
    text: {
      vi: {
        title: "Rời đám mây, tự vận hành máy chủ riêng",
        excerpt:
          "Tháng 9/2026, hóa đơn Vercel gần 75 USD mỗi tháng, phần lớn là tiền phút build. Trong một tuần, toàn bộ ứng dụng của Gia Kiệm Số chuyển về máy chủ riêng — kèm sao lưu, giám sát và diễn tập khôi phục.",
        body: `## Vì sao rời đi

Đến tháng 9/2026, các ứng dụng của Gia Kiệm Số chạy trên Vercel (gói Pro) và nhiều dự án Supabase cloud. Hóa đơn Vercel tháng 8 là **74,68 USD**, tháng 9 là **74,75 USD**. Phí gói chỉ 20 USD; phần còn lại chủ yếu là phút CPU cho việc build. Riêng tháng 9 có **752 lần build**, vì một kho mã chứa ba ứng dụng và mỗi lần đẩy mã là build lại cả ba.

Gói miễn phí không phải lối thoát: chỉ dành cho mục đích phi thương mại, tác vụ định kỳ chạy tối đa một lần mỗi ngày (trong khi phần mềm bán hàng cần chạy 10–15 phút một lần) và giới hạn 4 giờ CPU mỗi tháng.

## Đã làm gì

- Thuê một máy chủ riêng: **80 luồng xử lý, 64 GB RAM, 2 TB lưu trữ**.
- Dựng nền triển khai tự quản: đẩy mã lên nhánh chính là tự build và chạy; build lỗi thì bản cũ vẫn chạy.
- Chuyển cơ sở dữ liệu từ Supabase cloud về các bản Supabase tự cài trên máy chủ.
- Tách hai nhóm quan trọng nhất — một hệ thống doanh nghiệp và chợ số có khách thật — vào máy ảo riêng, cách ly với các ứng dụng đang thử.

Việc chuyển diễn ra từ 30/9 đến 4/10/2026. Hết tuần đó, không còn ứng dụng nào phục vụ từ Vercel.

## Phần khó nhất: sao lưu

Tự vận hành nghĩa là tự chịu khi phần cứng hỏng. Vì vậy sao lưu được dựng và thử xong trước khi chuyển dữ liệu của khách thật.

| Lớp | Cách làm |
|---|---|
| Toàn máy chủ | Sao lưu mã hóa lúc 2 giờ sáng mỗi đêm sang kho lưu trữ bên ngoài; giữ 7 bản ngày, 4 bản tuần, 6 bản tháng |
| Kiểm tra | Mỗi tháng tự khôi phục thử một lần |
| Dữ liệu trọng yếu | Sao lưu liên tục nhật ký giao dịch, mất tối đa khoảng 1 phút dữ liệu; diễn tập khôi phục đầy đủ mất 52 giây, khớp 100% |

Khóa giải mã bản sao lưu không nằm trên máy chủ: máy chủ bị chiếm quyền cũng không mở được bản sao lưu.

## Giám sát

- Mỗi hệ thống được gọi thử **60 giây một lần**; ngừng hoạt động là có tin báo qua Telegram.
- Cảnh báo khi CPU, bộ nhớ hoặc ổ đĩa vượt ngưỡng.
- Quét lỗ hổng và báo cáo bảo mật hằng ngày.

## Được gì

- Hết tiền build tính theo phút; chi phí máy chủ là khoản cố định, dự tính được.
- Hết giới hạn tác vụ định kỳ: báo cáo, đồng bộ, nhắc việc chạy đúng nhịp nghiệp vụ.
- Có chỗ chạy mô hình AI ngôn ngữ và giọng nói ngay tại máy chủ.

## Bài học

1. Dựng sao lưu và diễn tập khôi phục **trước** khi chuyển dữ liệu thật.
2. Tách ứng dụng có khách thật khỏi ứng dụng đang thử nghiệm.
3. Việc nặng như build thử hay chạy bộ kiểm cần trần tài nguyên riêng — đã có lần hai lượt build song song làm nghẹt cả máy.`,
      },
      en: {
        title: "Leaving the cloud for a server we run ourselves",
        excerpt:
          "In September 2026 the Vercel bill was close to 75 USD a month, mostly build minutes. Within a week every Gia Kiem So app was running on a dedicated server — with backups, monitoring and restore drills.",
        body: `## Why leave

By September 2026 the Gia Kiem So apps ran on Vercel (Pro plan) and several Supabase cloud projects. The Vercel bill was **74.68 USD** in August and **74.75 USD** in September. The plan itself was 20 USD; the rest was mostly CPU minutes for builds. September alone had **752 builds**, because one repository holds three apps and every push rebuilt all three.

The free plan was no way out: non-commercial use only, scheduled jobs at most once a day (the point-of-sale app needs them every 10–15 minutes) and a 4-hour monthly CPU cap.

## What changed

- A dedicated server: **80 threads, 64 GB RAM, 2 TB storage**.
- A self-managed deployment platform: pushing to the main branch builds and deploys automatically; if a build fails, the old version keeps running.
- Databases moved from Supabase cloud to self-hosted Supabase instances on the server.
- The two most important groups — an enterprise system and the marketplace with paying shops — run in their own virtual machines, isolated from experimental apps.

The move ran from 30 September to 4 October 2026. By the end of that week nothing was served from Vercel any more.

## The hard part: backups

Running your own server means owning hardware failure. So backups were built and tested before any real customer data moved.

| Layer | How |
|---|---|
| Whole server | Encrypted backup every night at 2 a.m. to external storage; 7 daily, 4 weekly and 6 monthly copies kept |
| Verification | An automatic test restore every month |
| Critical data | Continuous transaction-log backup, at most about 1 minute of data loss; a full restore drill took 52 seconds with a 100% match |

The backup decryption key is not stored on the server, so even a compromised server cannot open the backups.

## Monitoring

- Every system is probed **every 60 seconds**; an outage triggers a Telegram alert.
- Alerts when CPU, memory or disk cross thresholds.
- Daily vulnerability scans and security reports.

## What it bought

- No more per-minute build charges; the server is a fixed, predictable cost.
- No cap on scheduled jobs: reports, syncs and reminders run on the business's own rhythm.
- Room to run language and speech AI models on the server itself.

## Lessons

1. Build backups and rehearse restores **before** moving real data.
2. Keep apps with real customers apart from experiments.
3. Heavy jobs such as trial builds and big test suites need their own resource cap — two parallel builds once choked the whole machine.`,
      },
    },
  },
  {
    slug: "digitizing-government-services-commune-portal",
    date: "2026-12-01",
    minutes: 5,
    cover: "/images/san-pham/xa.jpg",
    text: {
      vi: {
        title: "Xã số: số hóa ở cấp xã, bắt đầu từ cổng thông tin",
        excerpt:
          "Từ cổng thông tin xã Gia Kiệm tới ứng dụng Mặt trận tiếp nhận phản ánh và bảng điều hành theo vai — các nguyên tắc khi làm phần mềm cho chính quyền cơ sở.",
        body: `## Bối cảnh

Xã Gia Kiệm (tỉnh Đồng Nai) được thành lập ngày 01/7/2025 trên cơ sở sáp nhập ba xã Gia Kiệm, Gia Tân 3 và Quang Trung, với **79.274 người**. Giữa năm 2026, toàn xã tinh gọn từ 17 ấp xuống còn 6 ấp. Xã rộng hơn, bộ máy gọn hơn — nhu cầu đưa thông tin và tiếp nhận ý kiến người dân qua mạng tăng theo.

## Cổng thông tin xã

[xagiakiem.gov.vn](https://www.xagiakiem.gov.vn) sắp xếp thông tin theo nhu cầu người đọc: giới thiệu, tổ chức – hành chính, kinh tế – phát triển, văn hóa – xã hội, chuyển đổi số, cải cách hành chính, dịch vụ công, tin tức và chuyên mục bầu cử 2026. Mục câu hỏi thường gặp trả lời sẵn những thủ tục người dân hỏi nhiều.

Phần quản trị viết cho cán bộ không chuyên tin học: đăng tin giống soạn văn bản, không cần biết lập trình.

## Ứng dụng Mặt trận: phản ánh có đầu có cuối

Mỗi góp ý, phản ánh của người dân đi qua năm bước:

1. **Tiếp nhận** — ghi đủ thông tin, phân loại theo lĩnh vực.
2. **Chuyển xử lý** — tới cơ quan, đơn vị có thẩm quyền.
3. **Xác minh** — kiểm tra, làm việc với các bên.
4. **Giải quyết** — đưa ra phương án, thực hiện.
5. **Phản hồi** — báo kết quả cho người gửi, công khai.

Người gửi tra cứu được tình trạng ý kiến đã gửi. Mặt trận xã công bố cam kết phản hồi trong 3–5 ngày với ý kiến không ẩn danh.

## Bảng điều hành theo vai

Bản trình diễn Xã số dựng trên một xã giả định với dữ liệu giả lập. Mỗi vai — Bí thư, Chủ tịch, Mặt trận, các bộ phận — có một màn hình riêng, chỉ thấy việc thuộc vai đó và số liệu cần cho quyết định.

Các ứng dụng thành phần liên thông qua kết nối có chữ ký số, và chỉ trao đổi **số liệu tổng hợp**: dữ liệu cá nhân ở yên trong ứng dụng gốc.

## Nguyên tắc khi làm cho chính quyền cơ sở

- **Dùng tốt trên điện thoại** — phần lớn người dân và cán bộ ấp chỉ dùng điện thoại.
- **Ít bước, chữ rõ** — nhiều người dùng lớn tuổi.
- **Cán bộ tự cập nhật được** — không phụ thuộc lập trình viên cho từng bản tin.
- **Dữ liệu cá nhân không đi lòng vòng** — liên thông chỉ dùng số tổng hợp.
- **Có bản trình diễn dữ liệu giả lập** — lãnh đạo xem trước, không đụng dữ liệu thật.

Xem thử: [bản trình diễn Xã số](https://xademo.giakiemso.com) · [cổng thông tin xã Gia Kiệm](https://www.xagiakiem.gov.vn).`,
      },
      en: {
        title: "Xa So: digitising a commune, starting with its portal",
        excerpt:
          "From the Gia Kiem commune portal to a Fatherland Front feedback app and role-based dashboards — principles for building software for grassroots government.",
        body: `## Context

Gia Kiem commune (Dong Nai province) was formed on 1 July 2025 by merging three communes — Gia Kiem, Gia Tan 3 and Quang Trung — with **79,274 residents**. In mid-2026 it consolidated from 17 hamlets to 6. A larger commune with a leaner administration means more demand for online information and for collecting residents' feedback.

## The commune portal

[xagiakiem.gov.vn](https://www.xagiakiem.gov.vn) organises information around what readers need: introduction, organisation, economy, culture and society, digital transformation, administrative reform, public services, news and a 2026 election section. An FAQ answers the procedures residents ask about most.

The admin side is written for officers who are not IT specialists: publishing news feels like writing a document.

## The Fatherland Front app: feedback with a beginning and an end

Every citizen comment or complaint goes through five steps:

1. **Intake** — full details, classified by topic.
2. **Routing** — to the competent office.
3. **Verification** — checks and meetings with the parties.
4. **Resolution** — a decision and its execution.
5. **Reply** — the result is sent back and published.

Senders can track the status of their submission. The commune Front publicly commits to replying within 3–5 days to non-anonymous submissions.

## Role-based dashboards

The Xa So demo runs on a fictional commune with simulated data. Each role — Party Secretary, Chairman, Fatherland Front, departments — has its own screen showing only its tasks and the figures it needs to decide.

The component apps connect through signed requests and exchange **aggregate figures only**; personal data stays in the app where it was collected.

## Principles for grassroots government software

- **Phone first** — most residents and hamlet officers only use phones.
- **Few steps, clear text** — many users are older.
- **Officers update content themselves** — no developer needed for each news item.
- **Personal data stays put** — integrations use aggregates.
- **A demo with simulated data** — leaders can preview without touching real records.

Try it: [Xa So demo](https://xademo.giakiemso.com) · [Gia Kiem commune portal](https://www.xagiakiem.gov.vn).`,
      },
    },
  },
  {
    slug: "building-multi-tenant-saas-from-scratch",
    date: "2026-12-01",
    minutes: 4,
    cover: "/images/san-pham/gikidi-demo.jpg",
    text: {
      vi: {
        title: "GIKIDI: một phần mềm cho cả vòng bán hàng của hộ kinh doanh",
        excerpt:
          "Từ 2026 hộ kinh doanh phải kê khai thuế. GIKIDI gom nhập hàng, bán hàng, hóa đơn điện tử, sổ sách, thuế, lương và gian hàng online vào một luồng — để số liệu không phải nhập hai lần.",
        body: `## Bài toán

Từ 01/01/2026, hộ kinh doanh chuyển sang kê khai thuế theo Nghị quyết 198/2025/QH15. Một cửa hàng nhỏ thường dùng mỗi việc một công cụ: máy bán hàng một nơi, hóa đơn điện tử mua riêng, sổ sách ghi tay hoặc Excel. Số liệu lệch nhau, cuối kỳ phải ngồi đối chiếu.

## Một luồng khép kín

Nhập hàng → bán hàng → xuất hóa đơn → ghi sổ kế toán → kê khai thuế → trả lương → đăng sản phẩm lên gian hàng online. Tất cả đi ra từ cùng một phiếu bán, không nhập lại.

| Phần | Làm được gì |
|---|---|
| Bán tại quầy | Quét mã, giữ phiên, nhiều ca cùng lúc, đơn nháp |
| Kho | Nhiều kho, chuyển kho, kiểm kê, đặt hàng nhà cung cấp |
| Gian hàng online | Mỗi cửa hàng một địa chỉ riêng trên chợ số chogiakiem.vn |
| Hóa đơn điện tử | Xuất ngay từ phiếu bán, tra cứu hóa đơn đầu vào |
| Kế toán, thuế | Sổ sách theo Thông tư 133, kê khai cho hộ kinh doanh và doanh nghiệp |
| Nhân sự | Chấm công, lương, bảo hiểm xã hội, nghỉ phép, ứng lương |
| Theo ngành | Bida và dịch vụ tính giờ, màn hình bếp, phòng ăn |

## Một nền tảng, nhiều cửa hàng

Một mã nguồn phục vụ mọi cửa hàng. Mỗi cửa hàng có không gian dữ liệu và địa chỉ riêng; chủ cửa hàng chỉ thấy dữ liệu của cửa hàng đó. Ứng dụng GIKIDI POS có bản cho iPhone và iPad để bán hàng ngay trên máy tính bảng.

Gia Kiệm Số là đại lý hóa đơn điện tử PA Việt Nam, nên việc mở tài khoản hóa đơn, mẫu, ký hiệu và hỗ trợ khi có sự cố đi qua một đầu mối.

## Bài học

1. Hộ kinh doanh cần ít bước hơn là nhiều tính năng.
2. Hóa đơn và sổ sách phải ra từ cùng một phiếu bán.
3. Có bản dùng thử với dữ liệu mẫu — chủ cửa hàng bấm thử trước khi quyết định.

Dùng thử: [cho.giakiemso.com/demo](https://cho.giakiemso.com/demo) — dữ liệu mẫu của một quán cà phê, vào thẳng với vai chủ cửa hàng.`,
      },
      en: {
        title: "GIKIDI: one product for a small shop's whole sales cycle",
        excerpt:
          "From 2026 Vietnam's household businesses must file taxes. GIKIDI puts purchasing, sales, e-invoices, bookkeeping, tax, payroll and an online storefront in one flow — so nothing is entered twice.",
        body: `## The problem

From 1 January 2026, household businesses in Vietnam file taxes under Resolution 198/2025/QH15. A small shop typically uses a different tool for each job: a till here, e-invoicing bought separately, books kept by hand or in Excel. The numbers drift apart and the end of each period means reconciling them.

## One closed loop

Purchasing → selling → invoicing → bookkeeping → tax filing → payroll → listing products online. Everything flows from the same sales slip; nothing is re-entered.

| Part | What it does |
|---|---|
| Counter sales | Barcode scanning, held sessions, parallel shifts, draft orders |
| Inventory | Multiple warehouses, transfers, stock counts, supplier orders |
| Online storefront | Every shop gets its own address on the chogiakiem.vn marketplace |
| E-invoicing | Issued straight from the sale; incoming-invoice lookup |
| Accounting and tax | Books under Circular 133, filings for households and companies |
| HR | Attendance, payroll, social insurance, leave, salary advances |
| Vertical modules | Billiards and hourly services, kitchen display, dine-in rooms |

## One platform, many shops

A single codebase serves every shop. Each shop has its own data space and address; owners only ever see their own data. The GIKIDI POS app runs on iPhone and iPad for selling from a tablet.

Gia Kiem So is an authorised PA Vietnam e-invoice agent, so e-invoice accounts, templates, series and incident support all go through one point of contact.

## Lessons

1. Small shops need fewer steps more than more features.
2. Invoices and books must come from the same sales slip.
3. Offer a demo on sample data so owners can click through before deciding.

Try it: [cho.giakiemso.com/demo](https://cho.giakiemso.com/demo) — sample data for a coffee shop, logged in as the owner.`,
      },
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
