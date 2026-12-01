"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "./brand";
import type { Locale } from "@/lib/site/i18n";

export interface HeaderLabels {
  products: string;
  operations: string;
  about: string;
  articles: string;
  contact: string;
  cta: string;
  menu: string;
  theme: string;
  switchTo: string;
  name: string;
  role: string;
}

function useIsDark() {
  const subscribe = useCallback((cb: () => void) => {
    const observer = new MutationObserver(cb);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

export function Header({ locale, labels, ctaHref }: { locale: Locale; labels: HeaderLabels; ctaHref: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dark = useIsDark();
  const pathname = usePathname() || `/${locale}`;

  // Đường dẫn cùng trang ở ngôn ngữ kia: /vi/blog/x ↔ /en/blog/x
  const other: Locale = locale === "vi" ? "en" : "vi";
  const switchHref = pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${other}`);
  const home = `/${locale}`;

  const links = [
    { href: `${home}#products`, label: labels.products },
    { href: `${home}#operations`, label: labels.operations },
    { href: `${home}#about`, label: labels.about },
    { href: `${home}#articles`, label: labels.articles },
    { href: `${home}#contact`, label: labels.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_1px_0_rgb(15_42_92/0.03)]" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 h-16">
        <Link href={home} className="flex items-center gap-2.5 min-w-0" onClick={() => setOpen(false)}>
          <BrandMark className="w-8 h-8 shrink-0" id="hdr" />
          <span className="leading-tight min-w-0">
            <span className="block font-bold text-ink tracking-tight">{labels.name}</span>
            <span className="block text-xs text-muted truncate">{labels.role}</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Link
            href={switchHref}
            hrefLang={other}
            className="px-2.5 py-1.5 rounded-md text-xs font-semibold text-muted hover:text-ink hover:bg-soft transition-colors"
          >
            {labels.switchTo}
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-md text-muted hover:text-ink hover:bg-soft transition-colors"
            aria-label={labels.theme}
            title={labels.theme}
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <a
            href={ctaHref}
            target={ctaHref.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 ml-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {labels.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-md text-muted hover:text-ink hover:bg-soft transition-colors"
            aria-label={labels.menu}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-5 py-3 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ink border-b border-border last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ctaHref}
              target={ctaHref.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="mt-3 mb-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-white font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              {labels.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
