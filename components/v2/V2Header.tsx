"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { persistLocale } from "@/components/LocaleSync";
import { locales, localeMeta, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Header dành riêng cho phiên bản V2 (khác bản V1):
 * - Thanh kính tối toàn chiều rộng theo phong cách triển lãm
 * - Toàn bộ chữ giữ gọn trên 1 hàng duy nhất (whitespace-nowrap), không đánh số 01/02/03
 * - Thanh tiến trình cuộn 2px chạy dọc mép dưới
 */
export default function V2Header({ t, locale }: { t: Dict; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const langBoxRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.nav[0], href: "#top", active: true },
    { label: t.nav[1], href: `/${locale}/gioi-thieu`, active: false },
    { label: t.nav[2], href: "#nang-luc-v2", active: false },
    { label: t.nav[3], href: "#du-an-v2", active: false },
    { label: t.nav[4], href: "#phong-van-v2", active: false },
    { label: t.nav[5], href: "#tuyen-dung-v2", active: false },
    { label: t.nav[6], href: "#bao-gia", active: false },
  ];

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, y / max));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langBoxRef.current && !langBoxRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050c17]/90 shadow-[0_14px_40px_rgba(0,0,0,.4)] backdrop-blur-xl"
          : "bg-gradient-to-b from-[#050c17]/80 via-[#050c17]/40 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Trái: Logo (không nền trắng) + tên công ty 1 hàng gọn */}
        <Link href={`/${locale}/v2`} className="group flex shrink-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center transition group-hover:scale-105">
            <LogoMark size={34} />
          </span>
          <span className="whitespace-nowrap text-sm font-extrabold tracking-[.1em] text-white">
            PHAN HOÀNG MINH
          </span>
        </Link>

        {/* Giữa: Đủ 7 mục điều hướng như V1 trên 1 hàng, không xuống dòng */}
        <nav aria-label="V2 Sections" className="hidden items-center gap-5 xl:flex">
          {navLinks.map((item) => {
            const cls = `whitespace-nowrap text-[13px] font-semibold tracking-wide transition ${
              item.active ? "text-amber-brand" : "text-white/75 hover:text-amber-brand"
            }`;
            return item.href.startsWith("#") ? (
              <a key={item.href} href={item.href} className={cls}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className={cls}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Phải: Chuyển nhanh V1/V2/V3 + Chọn 5 ngôn ngữ + CTA (tất cả 1 hàng) */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden shrink-0 items-center rounded-lg border border-white/15 bg-white/[0.06] p-0.5 text-[11px] font-bold sm:flex">
            <Link href={`/${locale}`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-white/65 transition hover:text-white">
              V1
            </Link>
            <span className="whitespace-nowrap rounded-md bg-amber-brand px-2.5 py-1 text-navy-950 shadow-xs">
              V2
            </span>
            <Link href={`/${locale}/v3`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-white/65 transition hover:text-white">
              V3
            </Link>
          </div>

          <div ref={langBoxRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-white transition hover:border-amber-brand"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-amber-brand">
                <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
              </svg>
              <span>{localeMeta[locale].short}</span>
              <span className={`text-[10px] text-white/55 transition-transform ${langOpen ? "rotate-180" : ""}`}>▾</span>
            </button>

            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-white/12 bg-[#081324]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,.55)] backdrop-blur-xl"
              >
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}/v2`}
                    onClick={() => {
                      persistLocale(l);
                      setLangOpen(false);
                    }}
                    className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition ${
                      l === locale
                        ? "bg-amber-brand text-navy-950"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{localeMeta[l].label}</span>
                    <span className="text-[10px] opacity-75">{localeMeta[l].code}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a
            href="#bao-gia"
            className="hidden shrink-0 whitespace-nowrap rounded-lg border border-amber-brand bg-amber-brand/15 px-3.5 py-1.5 text-xs font-bold text-amber-brand transition hover:bg-amber-brand hover:text-navy-950 md:inline-flex"
          >
            {t.cta} →
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/[0.06] text-white xl:hidden"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={menuOpen ? "M4 4l10 10M14 4L4 14" : "M2 5h14M2 9h14M2 13h14"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Menu trượt gọn cho tablet/mobile */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#050c17]/95 px-5 py-4 backdrop-blur-xl xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {navLinks.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Link href={`/${locale}`} onClick={() => setMenuOpen(false)} className="rounded-md border border-white/15 px-2.5 py-1.5 text-white/75">V1</Link>
              <span className="rounded-md bg-amber-brand px-2.5 py-1.5 text-navy-950">V2</span>
              <Link href={`/${locale}/v3`} onClick={() => setMenuOpen(false)} className="rounded-md border border-white/15 px-2.5 py-1.5 text-white/75">V3</Link>
            </div>
            <a
              href="#bao-gia"
              onClick={() => setMenuOpen(false)}
              className="whitespace-nowrap rounded-lg bg-amber-brand px-4 py-2 text-xs font-bold text-navy-950"
            >
              {t.cta} →
            </a>
          </div>
        </div>
      )}

      {/* Thanh tiến trình đọc trang siêu mảnh chạy theo cuộn */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-[#f28a2e] via-amber-brand to-[#1a75bc]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
