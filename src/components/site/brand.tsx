import {
  Activity,
  Building2,
  Database,
  FlaskConical,
  GraduationCap,
  Landmark,
  LifeBuoy,
  Receipt,
  RefreshCw,
  School,
  Search,
  Server,
  ShieldCheck,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/site/content";

/** Biểu tượng chữ «G» của Gia Kiệm Số (vẽ lại từ _thuong-hieu/gia-kiem-so/mark.svg). */
export function BrandMark({ className = "w-8 h-8", id = "gks" }: { className?: string; id?: string }) {
  const gradientId = `${id}-grad`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="28" fill={`url(#${gradientId})`} />
      <path d="M81.2 38.8 A30 30 0 1 0 90 60" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <path d="M90 60 H63" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <rect x="87" y="17" width="10" height="10" rx="2.5" fill="#fff" />
      <rect x="101" y="10" width="7" height="7" rx="1.8" fill="#fff" opacity=".8" />
      <rect x="102" y="23" width="5" height="5" rx="1.3" fill="#fff" opacity=".55" />
    </svg>
  );
}

const ICONS: Record<IconName, LucideIcon> = {
  landmark: Landmark,
  school: School,
  store: Store,
  building: Building2,
  users: Users,
  server: Server,
  shield: ShieldCheck,
  database: Database,
  activity: Activity,
  refresh: RefreshCw,
  receipt: Receipt,
  search: Search,
  flask: FlaskConical,
  graduation: GraduationCap,
  "life-buoy": LifeBuoy,
};

export function Icon({ name, className = "w-5 h-5" }: { name: IconName; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp className={className} aria-hidden="true" />;
}

/** Tiêu đề mục: nhãn nhỏ + tiêu đề + dòng dẫn. */
export function SectionHeading({
  tag,
  title,
  lead,
  tone = "default",
}: {
  tag: string;
  title: string;
  lead?: string;
  tone?: "default" | "inverse";
}) {
  const inverse = tone === "inverse";
  return (
    <div className="max-w-2xl">
      <p className={`text-sm font-semibold tracking-wide uppercase ${inverse ? "text-cyan-300" : "text-accent"}`}>{tag}</p>
      <h2
        className={`mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-tight text-balance ${
          inverse ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg leading-relaxed ${inverse ? "text-blue-100/80" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 ${className}`}>{children}</div>;
}
