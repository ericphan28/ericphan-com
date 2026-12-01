// Toàn bộ chữ của trang công khai, hai ngôn ngữ.
// Quy tắc nội dung:
//  - Chỉ đưa số liệu có nguồn trong repo (gikidi-server/docs, README từng sản phẩm) — không tự nghĩ số.
//  - Không nêu tên khách hàng / đơn vị khi chưa được phép (DMS, trường học, câu lạc bộ bida…).
//  - Bản tiếng Việt viết vô nhân xưng (không tôi / chúng tôi / bạn…), viết hoa kiểu câu.
import type { Locale } from "./i18n";

export const COMPANY = {
  legalNameVi: "Công ty TNHH Gia Kiệm Số",
  legalNameEn: "Gia Kiem So Co., Ltd.",
  taxCode: "3604053835",
  addressVi: "D2/062A Nam Sơn, xã Gia Kiệm, tỉnh Đồng Nai",
  addressEn: "D2/062A Nam Son, Gia Kiem Commune, Dong Nai Province, Vietnam",
  phone: "0907 136 029",
  phoneHref: "tel:+84907136029",
  zaloHref: "https://zalo.me/0907136029",
  email: "info@giakiemso.com",
  website: "https://giakiemso.com",
  facebook: "https://www.facebook.com/profile.php?id=61577066581766",
} as const;

export type SectorId = "gov" | "edu" | "retail" | "biz" | "org";
export type IconName =
  | "landmark"
  | "school"
  | "store"
  | "building"
  | "users"
  | "server"
  | "shield"
  | "database"
  | "activity"
  | "refresh"
  | "receipt"
  | "search"
  | "flask"
  | "graduation"
  | "life-buoy";

export interface ProductLink {
  label: string;
  href: string;
}

export interface Product {
  id: string;
  sector: SectorId;
  name: string;
  summary: string;
  points?: string[];
  image?: string; // /images/san-pham/<id>.jpg
  imageAlt?: string;
  links?: ProductLink[];
  status?: "live" | "pilot" | "building";
}

export interface SiteContent {
  meta: { title: string; description: string; ogAlt: string };
  nav: { products: string; operations: string; about: string; articles: string; contact: string; cta: string; menu: string; theme: string; switchTo: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    stats: { value: string; label: string }[];
    card: { name: string; role: string; liveTitle: string; live: string[] };
  };
  sectors: { tag: string; title: string; lead: string; items: { id: SectorId; icon: IconName; name: string; desc: string }[] };
  products: {
    tag: string;
    title: string;
    lead: string;
    featured: Product[];
    more: Product[];
    moreTitle: string;
    status: Record<NonNullable<Product["status"]>, string>;
    sectorNames: Record<SectorId, string>;
  };
  operations: { tag: string; title: string; lead: string; items: { icon: IconName; name: string; desc: string }[]; note: string };
  process: { tag: string; title: string; steps: { name: string; desc: string }[] };
  about: {
    tag: string;
    title: string;
    paragraphs: string[];
    principles: { name: string; desc: string }[];
    facts: { label: string; value: string }[];
    photoAlt: string;
  };
  articles: { tag: string; title: string; lead: string; read: string; minutes: string; all: string };
  contact: {
    tag: string;
    title: string;
    lead: string;
    channels: { zalo: string; phone: string; email: string; address: string; hours: string; hoursValue: string };
    form: {
      title: string;
      name: string;
      org: string;
      reach: string;
      reachHint: string;
      need: string;
      needs: string[];
      message: string;
      messageHint: string;
      send: string;
      sending: string;
      ok: string;
      fail: string;
    };
  };
  footer: { tagline: string; rights: string; taxCode: string };
  post: { back: string; caseStudy: string; aboutAuthor: string; authorBio: string; contact: string };
}

const vi: SiteContent = {
  meta: {
    title: "Thắng Phan (Eric Phan) — Giám đốc Gia Kiệm Số",
    description:
      "Gia Kiệm Số xây, triển khai và vận hành phần mềm cho chính quyền cấp xã, trường học, hộ kinh doanh và doanh nghiệp: cổng thông tin xã, KPI công chức, bán hàng có hóa đơn điện tử.",
    ogAlt: "Thắng Phan — Giám đốc Công ty TNHH Gia Kiệm Số",
  },
  nav: {
    products: "Sản phẩm",
    operations: "Vận hành",
    about: "Giới thiệu",
    articles: "Bài viết",
    contact: "Liên hệ",
    cta: "Nhắn Zalo",
    menu: "Mở menu",
    theme: "Đổi giao diện sáng / tối",
    switchTo: "EN",
  },
  hero: {
    eyebrow: "Thắng Phan (Eric Phan) · Giám đốc Công ty TNHH Gia Kiệm Số",
    title: "Phần mềm chạy thật cho xã, trường học và hộ kinh doanh",
    lead: "Gia Kiệm Số tự xây, tự triển khai và tự vận hành hơn mười hệ thống đang phục vụ hằng ngày — từ cổng thông tin xã, đánh giá KPI công chức đến bán hàng có hóa đơn điện tử. Một đầu mối từ khảo sát tới hỗ trợ sau triển khai.",
    primary: "Xem các hệ thống",
    secondary: "Nhắn Zalo 0907 136 029",
    stats: [
      { value: "10+", label: "hệ thống đang vận hành" },
      { value: "5", label: "lĩnh vực phục vụ" },
      { value: "60 giây", label: "một lần kiểm tra hoạt động tự động" },
      { value: "Hằng đêm", label: "sao lưu mã hóa ra ngoài máy chủ" },
    ],
    card: {
      name: "Thắng Phan",
      role: "Giám đốc · Gia Kiệm Số",
      liveTitle: "Đang vận hành",
      live: ["xagiakiem.gov.vn", "chogiakiem.vn", "kpi.giakiemso.com", "thutai.giakiemso.com", "vanbanplus.giakiemso.com"],
    },
  },
  sectors: {
    tag: "Phục vụ ai",
    title: "Năm nhóm khách hàng, một cách làm",
    lead: "Mỗi nhóm có giấy tờ, quy trình và nhịp làm việc riêng. Phần mềm được dựng theo đúng quy trình đó, không bắt người dùng đổi theo phần mềm.",
    items: [
      { id: "gov", icon: "landmark", name: "Chính quyền cấp xã", desc: "Cổng thông tin, tiếp nhận góp ý – phản ánh, đánh giá KPI công chức, soạn văn bản hành chính." },
      { id: "edu", icon: "school", name: "Trường học, giáo dục", desc: "Văn bản, hồ sơ cán bộ, ký số, KPI nhà trường và học liệu cho học sinh." },
      { id: "retail", icon: "store", name: "Hộ kinh doanh, cửa hàng", desc: "Bán hàng, kho, gian hàng online, hóa đơn điện tử, kế toán và kê khai thuế." },
      { id: "biz", icon: "building", name: "Doanh nghiệp", desc: "Quản lý phân phối, bán hàng thực địa và nhân sự trên cùng một hệ thống." },
      { id: "org", icon: "users", name: "Đoàn thể, sự kiện", desc: "Trang hội, trang đại hội, thi trắc nghiệm trực tuyến trên điện thoại." },
    ],
  },
  products: {
    tag: "Sản phẩm",
    title: "Các hệ thống đang chạy",
    lead: "Ảnh chụp từ chính các trang đang hoạt động. Phần lớn có bản dùng thử mở công khai.",
    sectorNames: { gov: "Chính quyền", edu: "Giáo dục", retail: "Bán lẻ", biz: "Doanh nghiệp", org: "Đoàn thể, sự kiện" },
    status: { live: "Đang vận hành", pilot: "Đang thí điểm", building: "Đang phát triển" },
    featured: [
      {
        id: "xa-so",
        sector: "gov",
        name: "Xã số — bộ ứng dụng cho chính quyền cấp xã",
        summary:
          "Cổng thông tin xã, ứng dụng Mặt trận tiếp nhận góp ý – phản ánh, Hội Nông dân số và Bảng điều hành cho lãnh đạo xã, dùng chung một nền.",
        points: [
          "Cổng thông tin xã Gia Kiệm đang chạy tại xagiakiem.gov.vn",
          "Phản ánh của người dân đi đủ 5 bước: tiếp nhận, chuyển xử lý, xác minh, giải quyết, phản hồi",
          "Bảng điều hành theo vai cho Bí thư, Chủ tịch và các bộ phận (bản trình diễn, dữ liệu giả lập)",
        ],
        image: "/images/san-pham/xa.jpg",
        imageAlt: "Trang chủ cổng thông tin xã Gia Kiệm",
        links: [
          { label: "Xem cổng xã", href: "https://www.xagiakiem.gov.vn" },
          { label: "Bản trình diễn Xã số", href: "https://xademo.giakiemso.com" },
        ],
        status: "live",
      },
      {
        id: "gikidi",
        sector: "retail",
        name: "GIKIDI — bán hàng, kho và hóa đơn điện tử cho hộ kinh doanh",
        summary:
          "Bán tại quầy, kho, gian hàng online riêng, hóa đơn điện tử, kế toán theo Thông tư 133, kê khai thuế và tiền lương — trên một phần mềm, có ứng dụng cho iPhone, iPad.",
        points: [
          "Mỗi cửa hàng có gian hàng online và địa chỉ riêng trên chợ số chogiakiem.vn",
          "Xuất hóa đơn điện tử ngay tại quầy; Gia Kiệm Số là đại lý hóa đơn điện tử PA Việt Nam",
          "Có sẵn mô-đun cho tạp hóa, nhà thuốc, quán ăn uống, câu lạc bộ bida",
        ],
        image: "/images/san-pham/gikidi-demo.jpg",
        imageAlt: "Trang dùng thử quản lý cửa hàng GIKIDI",
        links: [
          { label: "Dùng thử, không cần đăng ký", href: "https://cho.giakiemso.com/demo" },
          { label: "Chợ số chogiakiem.vn", href: "https://www.chogiakiem.vn" },
        ],
        status: "live",
      },
      {
        id: "kpi",
        sector: "gov",
        name: "GIKIDI KPI — đánh giá, xếp loại công chức, viên chức",
        summary:
          "Chấm điểm và xếp loại theo Nghị định 335/2025 và Nghị định 233/2026, kèm đề án vị trí việc làm, cho UBND xã, phường và đơn vị sự nghiệp công lập.",
        points: [
          "13 gói mẫu theo ngành: xã phường, y tế, văn hóa, nông nghiệp, tư pháp, xây dựng…",
          "Bảng xếp loại tự tính theo quy chế, kiểm tra trần tỷ lệ",
          "Dùng thử 30 ngày trên trình duyệt, không cần cài đặt",
        ],
        image: "/images/san-pham/kpi.jpg",
        imageAlt: "Trang giới thiệu GIKIDI KPI với bảng xếp loại minh họa",
        links: [
          { label: "Dùng thử", href: "https://kpi.giakiemso.com/dung-thu" },
          { label: "kpi.giakiemso.com", href: "https://kpi.giakiemso.com" },
        ],
        status: "live",
      },
      {
        id: "giao-duc",
        sector: "edu",
        name: "Gikidi Giáo Dục — học mà như chơi",
        summary:
          "Toán, Tiếng Anh, gõ phím, tin học, tư duy và vẽ cho học sinh lớp 1 đến lớp 12; chấm điểm ngay, phụ huynh nhận báo cáo hằng tuần.",
        points: [
          "349 kỹ năng Toán, 2.276 từ vựng Tiếng Anh, 48 bài gõ phím",
          "Phòng thi vào bằng mã, bảng xếp hạng và cuộc thi cho cả lớp",
          "Giao diện như máy tính bảng, học sinh nhỏ tự mở được",
        ],
        image: "/images/san-pham/giaoduc.jpg",
        imageAlt: "Màn hình chính Gikidi Giáo Dục với các ứng dụng học tập",
        links: [{ label: "Vào học thử", href: "https://thutai.giakiemso.com" }],
        status: "live",
      },
    ],
    moreTitle: "Và các hệ thống khác",
    more: [
      {
        id: "vanbanplus",
        sector: "gov",
        name: "VanBanPlus",
        summary: "Soạn văn bản hành chính bằng AI: 29 loại văn bản, tra cứu điều luật, quét OCR; có bản web và bản cài máy tính.",
        image: "/images/san-pham/vanbanplus.jpg",
        imageAlt: "Ứng dụng VanBanPlus trên máy tính",
        links: [{ label: "vanbanplus.giakiemso.com", href: "https://vanbanplus.giakiemso.com" }],
        status: "live",
      },
      {
        id: "mttq",
        sector: "gov",
        name: "Ứng dụng Mặt trận xã",
        summary: "Tiếp nhận góp ý, phản ánh của người dân, chuyển đơn vị xử lý và công khai kết quả trả lời.",
        image: "/images/san-pham/mttq.jpg",
        imageAlt: "Quy trình 5 bước tiếp nhận phản ánh của Mặt trận xã Gia Kiệm",
        links: [{ label: "ubmttq.giakiemso.com", href: "https://ubmttq.giakiemso.com" }],
        status: "live",
      },
      {
        id: "thi",
        sector: "org",
        name: "GIKIDI Thi",
        summary: "Thi trắc nghiệm trực tuyến trên điện thoại: quét mã QR vào phòng, ban tổ chức bấm giờ, có điểm ngay. Đã dùng cho vòng 1 một cuộc thi Rung chuông vàng.",
        image: "/images/san-pham/thi.jpg",
        imageAlt: "Màn hình vào phòng thi của GIKIDI Thi",
        links: [{ label: "Xem bản dùng thử", href: "https://gikidi-thi.app.giakiemso.com" }],
        status: "live",
      },
      {
        id: "xademo",
        sector: "gov",
        name: "Bảng điều hành Xã số",
        summary: "Mỗi vai một màn hình: lãnh đạo xã nắm tình hình, các bộ phận nhận việc và trả lời đúng hạn. Bản trình diễn trên một xã giả định.",
        image: "/images/san-pham/xademo.jpg",
        imageAlt: "Màn hình chọn vai của Bảng điều hành Xã số (bản trình diễn)",
        links: [{ label: "Xem bản trình diễn", href: "https://xademo.giakiemso.com" }],
        status: "live",
      },
      {
        id: "truong",
        sector: "edu",
        name: "GIKIDI Nhà Trường",
        summary: "Văn bản đi – đến, hồ sơ cán bộ, ký số và KPI cho trường học; mỗi trường có một địa chỉ riêng.",
        status: "live",
      },
      {
        id: "bida",
        sector: "retail",
        name: "GIKIDI Bida",
        summary: "Trọng tài và bảng điểm điện tử cho câu lạc bộ bida: camera IP, phát lại, cắt clip, giải đấu trực tuyến.",
        status: "live",
      },
      {
        id: "dms",
        sector: "biz",
        name: "Quản lý phân phối và nhân sự",
        summary: "Bán hàng thực địa, tuyến, đơn hàng và hồ sơ nhân sự cho doanh nghiệp phân phối.",
        status: "pilot",
      },
      {
        id: "rung",
        sector: "gov",
        name: "GIKIDI Rừng",
        summary: "Số hóa hồ sơ chủ rừng và ranh giới lô rừng cho cơ quan kiểm lâm.",
        status: "building",
      },
      {
        id: "hoi",
        sector: "org",
        name: "Trang hội và sự kiện",
        summary: "Hội Nông dân số, website Hội Đầu bếp Đồng Nai, trang đại hội Đoàn: đăng tin, quản lý sự kiện, đăng ký tham dự.",
        links: [{ label: "hoidaubepdongnai.com", href: "https://www.hoidaubepdongnai.com" }],
        status: "live",
      },
      {
        id: "cong-cu",
        sector: "retail",
        name: "Công cụ miễn phí trên giakiemso.com",
        summary: "Hơn 50 công cụ tính toán cho hộ kinh doanh: thuế, lãi vay, tạo mã VietQR.",
        links: [{ label: "giakiemso.com", href: "https://giakiemso.com" }],
        status: "live",
      },
    ],
  },
  operations: {
    tag: "Vận hành",
    title: "Làm xong mới là một nửa",
    lead: "Phần mềm của Gia Kiệm Số chạy trên máy chủ riêng do công ty tự vận hành. Sao lưu, giám sát, cập nhật và hỗ trợ đều do cùng một đội chịu trách nhiệm.",
    items: [
      { icon: "server", name: "Máy chủ riêng", desc: "80 luồng xử lý, 64 GB RAM, 2 TB lưu trữ. Hệ thống quan trọng chạy trong máy ảo tách biệt; mô hình AI ngôn ngữ và giọng nói chạy ngay trên máy chủ." },
      { icon: "database", name: "Sao lưu ngoài máy chủ", desc: "Sao lưu mã hóa mỗi đêm sang kho lưu trữ bên ngoài, giữ bản 7 ngày, 4 tuần và 6 tháng; tự thử khôi phục mỗi tháng." },
      { icon: "shield", name: "Dữ liệu trọng yếu", desc: "Cơ sở dữ liệu trọng yếu sao lưu liên tục, mất tối đa khoảng một phút dữ liệu. Lần diễn tập khôi phục đầy đủ mất 52 giây, khớp 100%." },
      { icon: "activity", name: "Giám sát liên tục", desc: "Kiểm tra từng hệ thống mỗi 60 giây; cảnh báo CPU, bộ nhớ, ổ đĩa; quét lỗ hổng và báo cáo bảo mật hằng ngày." },
      { icon: "refresh", name: "Cập nhật không gián đoạn", desc: "Phát hành tự động. Bản mới lỗi thì bản cũ vẫn chạy, người dùng không bị dừng việc." },
      { icon: "receipt", name: "Hóa đơn điện tử, hỗ trợ tận nơi", desc: "Đại lý hóa đơn điện tử PA Việt Nam. Hỗ trợ qua Zalo, điện thoại 8:00–22:00 mỗi ngày và tận nơi tại Đồng Nai." },
    ],
    note: "Thông số trên lấy từ sổ vận hành máy chủ, cập nhật tháng 12/2026.",
  },
  process: {
    tag: "Cách làm việc",
    title: "Bốn bước, một đầu mối",
    steps: [
      { name: "Khảo sát tại chỗ", desc: "Ngồi cùng người sẽ dùng phần mềm, xem giấy tờ và quy trình đang chạy, chốt việc nào cần số hóa trước." },
      { name: "Bản chạy thử", desc: "Dựng bản dùng được trên dữ liệu mẫu để bấm thử, sửa theo góp ý trước khi chốt phạm vi." },
      { name: "Triển khai, hướng dẫn", desc: "Nhập dữ liệu ban đầu, hướng dẫn tận nơi, kèm tài liệu và clip hướng dẫn ngắn." },
      { name: "Vận hành lâu dài", desc: "Máy chủ, sao lưu, cập nhật và hỗ trợ do cùng một đội đảm nhận." },
    ],
  },
  about: {
    tag: "Giới thiệu",
    title: "Thắng Phan và Gia Kiệm Số",
    paragraphs: [
      "Thắng Phan (tên giao dịch quốc tế: Eric Phan) sáng lập và điều hành Công ty TNHH Gia Kiệm Số, đặt tại xã Gia Kiệm, tỉnh Đồng Nai.",
      "Xuất phát từ khởi nghiệp và quản lý dự án, sau đó trực tiếp lập trình. Vì vậy mỗi sản phẩm của Gia Kiệm Số đều bắt đầu từ việc ngồi cùng người dùng thật — cán bộ xã, giáo viên, chủ cửa hàng — rồi mới viết mã.",
      "Từ cổng thông tin cho xã nhà, Gia Kiệm Số mở dần sang trường học, hộ kinh doanh, doanh nghiệp và các tổ chức đoàn thể, với nguyên tắc làm ít nhưng chạy thật và tự chịu trách nhiệm vận hành phần mềm do công ty làm ra.",
    ],
    principles: [
      { name: "Chạy thật mới tính", desc: "Thước đo là người dùng mở ra mỗi ngày, không phải số tính năng." },
      { name: "Viết cho người không rành máy", desc: "Tiếng Việt rõ ràng, ít bước, dùng tốt trên điện thoại." },
      { name: "Một đầu mối", desc: "Khảo sát, lập trình, hóa đơn, máy chủ và hỗ trợ: một nơi chịu trách nhiệm." },
    ],
    facts: [
      { label: "Pháp nhân", value: "Công ty TNHH Gia Kiệm Số" },
      { label: "Mã số thuế", value: "3604053835" },
      { label: "Địa chỉ", value: "D2/062A Nam Sơn, xã Gia Kiệm, tỉnh Đồng Nai" },
    ],
    photoAlt: "Ảnh chân dung Thắng Phan",
  },
  articles: {
    tag: "Bài viết",
    title: "Ghi chép từ các dự án",
    lead: "Cách các hệ thống được dựng và vận hành — kể bằng số liệu thật.",
    read: "Đọc bài",
    minutes: "phút đọc",
    all: "Về trang chủ",
  },
  contact: {
    tag: "Liên hệ",
    title: "Trao đổi về một dự án",
    lead: "Cần số hóa một quy trình ở xã, trường học hay cửa hàng? Gửi vài dòng mô tả, Gia Kiệm Số sẽ liên hệ lại sớm.",
    channels: {
      zalo: "Zalo",
      phone: "Điện thoại",
      email: "Email",
      address: "Địa chỉ",
      hours: "Giờ hỗ trợ",
      hoursValue: "8:00–22:00, mỗi ngày",
    },
    form: {
      title: "Gửi yêu cầu",
      name: "Họ và tên",
      org: "Đơn vị / cửa hàng",
      reach: "Số điện thoại hoặc email",
      reachHint: "Để Gia Kiệm Số gọi lại",
      need: "Nhu cầu",
      needs: ["Chính quyền cấp xã", "Trường học, giáo dục", "Bán hàng, hóa đơn điện tử", "Doanh nghiệp", "Đoàn thể, sự kiện", "Khác"],
      message: "Nội dung",
      messageHint: "Đang dùng cách nào, muốn thay đổi điều gì…",
      send: "Gửi yêu cầu",
      sending: "Đang gửi…",
      ok: "Đã nhận yêu cầu. Gia Kiệm Số sẽ liên hệ lại sớm.",
      fail: "Chưa gửi được. Vui lòng nhắn Zalo 0907 136 029.",
    },
  },
  footer: {
    tagline: "Phần mềm cho chính quyền cơ sở, trường học, hộ kinh doanh và doanh nghiệp.",
    rights: "Thắng Phan · Gia Kiệm Số",
    taxCode: "MST",
  },
  post: {
    back: "Về trang chủ",
    caseStudy: "Ghi chép dự án",
    aboutAuthor: "Tác giả",
    authorBio: "Giám đốc Công ty TNHH Gia Kiệm Số. Xây và vận hành phần mềm cho chính quyền cấp xã, trường học, hộ kinh doanh và doanh nghiệp.",
    contact: "Liên hệ",
  },
};

const en: SiteContent = {
  meta: {
    title: "Eric Phan — Director, Gia Kiem So",
    description:
      "Gia Kiem So builds, deploys and operates software for local government, schools, small shops and businesses in Vietnam: commune portals, civil-servant KPI, point of sale with e-invoicing.",
    ogAlt: "Eric Phan — Director of Gia Kiem So Co., Ltd.",
  },
  nav: {
    products: "Products",
    operations: "Operations",
    about: "About",
    articles: "Articles",
    contact: "Contact",
    cta: "Get in touch",
    menu: "Open menu",
    theme: "Toggle light / dark",
    switchTo: "VI",
  },
  hero: {
    eyebrow: "Eric Phan · Director, Gia Kiem So Co., Ltd.",
    title: "Software that runs every day for communes, schools and small businesses",
    lead: "Gia Kiem So builds, deploys and operates more than ten live systems in Vietnam — from commune portals and civil-servant performance reviews to point of sale with e-invoicing. One team from the first meeting to long-term support.",
    primary: "See the systems",
    secondary: "Contact",
    stats: [
      { value: "10+", label: "systems in daily operation" },
      { value: "5", label: "sectors served" },
      { value: "60 s", label: "between automated health checks" },
      { value: "Nightly", label: "encrypted off-site backups" },
    ],
    card: {
      name: "Eric Phan",
      role: "Director · Gia Kiem So",
      liveTitle: "Live now",
      live: ["xagiakiem.gov.vn", "chogiakiem.vn", "kpi.giakiemso.com", "thutai.giakiemso.com", "vanbanplus.giakiemso.com"],
    },
  },
  sectors: {
    tag: "Who it serves",
    title: "Five kinds of customers, one way of working",
    lead: "Each has its own paperwork, processes and pace. The software follows those processes instead of forcing people to change for the software.",
    items: [
      { id: "gov", icon: "landmark", name: "Commune governments", desc: "Public portals, citizen feedback handling, civil-servant KPI, official document drafting." },
      { id: "edu", icon: "school", name: "Schools and learning", desc: "Document flow, staff records, digital signing, school KPI and learning apps for students." },
      { id: "retail", icon: "store", name: "Shops and household businesses", desc: "Point of sale, inventory, online storefront, e-invoices, accounting and tax filing." },
      { id: "biz", icon: "building", name: "Enterprises", desc: "Distribution, field sales and HR on a single system." },
      { id: "org", icon: "users", name: "Associations and events", desc: "Association websites, congress sites, mobile quiz contests." },
    ],
  },
  products: {
    tag: "Products",
    title: "Systems in production",
    lead: "Screenshots are taken from the live sites. Most have a public demo.",
    sectorNames: { gov: "Government", edu: "Education", retail: "Retail", biz: "Enterprise", org: "Associations & events" },
    status: { live: "Live", pilot: "Pilot", building: "In development" },
    featured: [
      {
        id: "xa-so",
        sector: "gov",
        name: "Xa So — a digital suite for commune governments",
        summary:
          "Commune portal, a Fatherland Front app for citizen feedback, a digital Farmers' Association and an executive dashboard for commune leaders, on one shared platform.",
        points: [
          "The Gia Kiem commune portal is live at xagiakiem.gov.vn",
          "Every citizen report goes through 5 steps: intake, routing, verification, resolution, reply",
          "Role-based dashboards for the Party Secretary, the Chairman and each department (demo, simulated data)",
        ],
        image: "/images/san-pham/xa.jpg",
        imageAlt: "Home page of the Gia Kiem commune portal",
        links: [
          { label: "Visit the portal", href: "https://www.xagiakiem.gov.vn" },
          { label: "Xa So demo", href: "https://xademo.giakiemso.com" },
        ],
        status: "live",
      },
      {
        id: "gikidi",
        sector: "retail",
        name: "GIKIDI — point of sale, inventory and e-invoicing for small shops",
        summary:
          "Counter sales, stock, a storefront per shop, e-invoices, accounting under Circular 133, tax filing and payroll in one product, with iPhone and iPad apps.",
        points: [
          "Every shop gets its own online storefront and address on the chogiakiem.vn marketplace",
          "E-invoices issued right at the counter; Gia Kiem So is an authorised PA Vietnam e-invoice agent",
          "Ready-made modules for grocery stores, pharmacies, restaurants and billiard clubs",
        ],
        image: "/images/san-pham/gikidi-demo.jpg",
        imageAlt: "GIKIDI store management demo page",
        links: [
          { label: "Try it, no sign-up", href: "https://cho.giakiemso.com/demo" },
          { label: "chogiakiem.vn marketplace", href: "https://www.chogiakiem.vn" },
        ],
        status: "live",
      },
      {
        id: "kpi",
        sector: "gov",
        name: "GIKIDI KPI — performance reviews for civil servants",
        summary:
          "Scoring and ranking under Decree 335/2025 and Decree 233/2026, plus job-position planning, for commune and ward people's committees and public service units.",
        points: [
          "13 sector templates: communes, health, culture, agriculture, justice, construction…",
          "Rankings computed from each unit's rules, with quota checks",
          "30-day trial in the browser, nothing to install",
        ],
        image: "/images/san-pham/kpi.jpg",
        imageAlt: "GIKIDI KPI landing page with a sample ranking table",
        links: [
          { label: "Try it", href: "https://kpi.giakiemso.com/dung-thu" },
          { label: "kpi.giakiemso.com", href: "https://kpi.giakiemso.com" },
        ],
        status: "live",
      },
      {
        id: "giao-duc",
        sector: "edu",
        name: "Gikidi Giao Duc — learning that feels like play",
        summary:
          "Maths, English, typing, computing, logic and drawing for grades 1 to 12; instant scoring and a weekly report for parents.",
        points: [
          "349 maths skills, 2,276 English words, 48 typing lessons",
          "Code-based exam rooms, leaderboards and class contests",
          "A tablet-like home screen young students can use on their own",
        ],
        image: "/images/san-pham/giaoduc.jpg",
        imageAlt: "Gikidi Giao Duc home screen with learning apps",
        links: [{ label: "Try a lesson", href: "https://thutai.giakiemso.com" }],
        status: "live",
      },
    ],
    moreTitle: "More systems",
    more: [
      {
        id: "vanbanplus",
        sector: "gov",
        name: "VanBanPlus",
        summary: "AI drafting for Vietnamese official documents: 29 document types, legal lookup, OCR; web and desktop versions.",
        image: "/images/san-pham/vanbanplus.jpg",
        imageAlt: "VanBanPlus desktop app",
        links: [{ label: "vanbanplus.giakiemso.com", href: "https://vanbanplus.giakiemso.com" }],
        status: "live",
      },
      {
        id: "mttq",
        sector: "gov",
        name: "Commune Fatherland Front app",
        summary: "Collects citizen feedback and petitions, routes them to the right unit and publishes the replies.",
        image: "/images/san-pham/mttq.jpg",
        imageAlt: "The 5-step feedback process of the Gia Kiem Fatherland Front",
        links: [{ label: "ubmttq.giakiemso.com", href: "https://ubmttq.giakiemso.com" }],
        status: "live",
      },
      {
        id: "thi",
        sector: "org",
        name: "GIKIDI Thi",
        summary: "Mobile multiple-choice contests: scan a QR code to join, organisers control the clock, results are instant. Used for round 1 of a provincial quiz contest.",
        image: "/images/san-pham/thi.jpg",
        imageAlt: "GIKIDI Thi exam entry screen",
        links: [{ label: "See the demo", href: "https://gikidi-thi.app.giakiemso.com" }],
        status: "live",
      },
      {
        id: "xademo",
        sector: "gov",
        name: "Xa So executive dashboard",
        summary: "One screen per role: leaders see the whole commune, departments receive tasks and reply on time. Demo on a fictional commune.",
        image: "/images/san-pham/xademo.jpg",
        imageAlt: "Role picker of the Xa So executive dashboard (demo)",
        links: [{ label: "Open the demo", href: "https://xademo.giakiemso.com" }],
        status: "live",
      },
      {
        id: "truong",
        sector: "edu",
        name: "GIKIDI Nha Truong",
        summary: "Document flow, staff records, digital signing and KPI for schools; every school gets its own address.",
        status: "live",
      },
      {
        id: "bida",
        sector: "retail",
        name: "GIKIDI Billiards",
        summary: "Electronic referee and scoreboard for billiard clubs: IP cameras, replay, clip cutting, online tournaments.",
        status: "live",
      },
      {
        id: "dms",
        sector: "biz",
        name: "Distribution and HR management",
        summary: "Field sales, routes, orders and staff records for distribution companies.",
        status: "pilot",
      },
      {
        id: "rung",
        sector: "gov",
        name: "GIKIDI Forest",
        summary: "Digital records of forest owners and plot boundaries for forest rangers.",
        status: "building",
      },
      {
        id: "hoi",
        sector: "org",
        name: "Association and event sites",
        summary: "Digital Farmers' Association, the Dong Nai Chefs' Association website, youth-union congress sites: news, events, registration.",
        links: [{ label: "hoidaubepdongnai.com", href: "https://www.hoidaubepdongnai.com" }],
        status: "live",
      },
      {
        id: "cong-cu",
        sector: "retail",
        name: "Free tools on giakiemso.com",
        summary: "50+ calculators for household businesses: tax, loan interest, VietQR codes.",
        links: [{ label: "giakiemso.com", href: "https://giakiemso.com" }],
        status: "live",
      },
    ],
  },
  operations: {
    tag: "Operations",
    title: "Shipping is only half the job",
    lead: "Gia Kiem So runs its software on a dedicated server the company operates itself. Backups, monitoring, updates and support are handled by the same team that builds it.",
    items: [
      { icon: "server", name: "Dedicated server", desc: "80 threads, 64 GB RAM, 2 TB storage. Critical systems run in isolated virtual machines; language and speech AI models run on the server itself." },
      { icon: "database", name: "Off-site backups", desc: "Encrypted backups every night to external storage, kept for 7 days, 4 weeks and 6 months; an automatic restore test runs every month." },
      { icon: "shield", name: "Critical data", desc: "The critical database is backed up continuously, losing at most about a minute of data. A full restore drill took 52 seconds with a 100% match." },
      { icon: "activity", name: "Continuous monitoring", desc: "Every system is checked every 60 seconds; CPU, memory and disk alerts; daily vulnerability scans and security reports." },
      { icon: "refresh", name: "Zero-downtime updates", desc: "Releases deploy automatically. If a new build fails, the previous version keeps running." },
      { icon: "receipt", name: "E-invoicing and on-site support", desc: "Authorised PA Vietnam e-invoice agent. Support via Zalo and phone 8:00–22:00 daily, on site in Dong Nai." },
    ],
    note: "Figures come from the server operations log, updated December 2026.",
  },
  process: {
    tag: "How we work",
    title: "Four steps, one point of contact",
    steps: [
      { name: "On-site discovery", desc: "Sit with the people who will use the software, look at the paperwork and current process, agree on what to digitise first." },
      { name: "Working prototype", desc: "A usable version on sample data to click through, revised from feedback before the scope is fixed." },
      { name: "Rollout and training", desc: "Initial data import, on-site training, written guides and short video tutorials." },
      { name: "Long-term operation", desc: "Server, backups, updates and support handled by the same team." },
    ],
  },
  about: {
    tag: "About",
    title: "Eric Phan and Gia Kiem So",
    paragraphs: [
      "Eric Phan (Thắng Phan) founded and runs Gia Kiem So Co., Ltd., based in Gia Kiem commune, Dong Nai province, Vietnam.",
      "He came from startups and project management before writing software himself. That is why every Gia Kiem So product starts by sitting with real users — commune officers, teachers, shop owners — before any code is written.",
      "Starting with a portal for his home commune, Gia Kiem So has grown into schools, household businesses, enterprises and civic organisations, on a simple rule: build less, make it run for real, and take responsibility for operating what the company ships.",
    ],
    principles: [
      { name: "Only real use counts", desc: "Success means people open it every day, not a long feature list." },
      { name: "Built for non-technical users", desc: "Plain Vietnamese, few steps, works well on a phone." },
      { name: "One point of contact", desc: "Discovery, development, invoicing, hosting and support: one place is accountable." },
    ],
    facts: [
      { label: "Company", value: "Gia Kiem So Co., Ltd." },
      { label: "Tax code", value: "3604053835" },
      { label: "Address", value: "D2/062A Nam Son, Gia Kiem, Dong Nai, Vietnam" },
    ],
    photoAlt: "Portrait of Eric Phan",
  },
  articles: {
    tag: "Articles",
    title: "Notes from the projects",
    lead: "How the systems were built and are operated — told with real numbers.",
    read: "Read",
    minutes: "min read",
    all: "Back to home",
  },
  contact: {
    tag: "Contact",
    title: "Talk about a project",
    lead: "Need to digitise a process in a commune, a school or a shop? Send a few lines and Gia Kiem So will get back to you shortly.",
    channels: {
      zalo: "Zalo",
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Support hours",
      hoursValue: "8:00–22:00 daily (UTC+7)",
    },
    form: {
      title: "Send a request",
      name: "Full name",
      org: "Organisation / shop",
      reach: "Phone or email",
      reachHint: "So we can get back to you",
      need: "Area",
      needs: ["Commune government", "School or education", "Sales and e-invoicing", "Enterprise", "Association or event", "Other"],
      message: "Message",
      messageHint: "What you use today, what you want to change…",
      send: "Send request",
      sending: "Sending…",
      ok: "Request received. Gia Kiem So will be in touch soon.",
      fail: "Could not send. Please email info@giakiemso.com.",
    },
  },
  footer: {
    tagline: "Software for local government, schools, small shops and businesses in Vietnam.",
    rights: "Eric Phan · Gia Kiem So",
    taxCode: "Tax code",
  },
  post: {
    back: "Back to home",
    caseStudy: "Project notes",
    aboutAuthor: "Author",
    authorBio: "Director of Gia Kiem So Co., Ltd. Builds and operates software for commune governments, schools, small shops and enterprises in Vietnam.",
    contact: "Contact",
  },
};

export const CONTENT: Record<Locale, SiteContent> = { vi, en };

export function getContent(locale: Locale): SiteContent {
  return CONTENT[locale];
}
