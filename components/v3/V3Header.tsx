"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { persistLocale } from "@/components/LocaleSync";
import { locales, localeMeta, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Header riêng cho phiên bản V3 (Swiss Daylight Editorial):
 * - Nền trắng sạch, đường viền mảnh sắc nét kiểu tạp chí kiến trúc
 * - Logo không khung nền, toàn bộ chữ giữ trên 1 hàng, không đánh số 01/02/03
 * - Có bộ chuyển nhanh V1 / V2, bộ chọn 5 ngôn ngữ và menu di động gọn
 */
export default function V3Header({ t, locale }: { t: Dict; locale: Locale }) {
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const links = [
    { label: t.nav[0], href: "#top", active: true },
    { label: t.nav[1], href: `/${locale}/gioi-thieu`, active: false },
    { label: t.nav[2], href: "#dich-vu-v3", active: false },
    { label: t.nav[3], href: "#du-an-v3", active: false },
    { label: t.nav[4], href: "#phong-van-v3", active: false },
    { label: t.nav[5], href: "#tuyen-dung-v3", active: false },
    { label: t.nav[6], href: "#bao-gia", active: false },
  ];

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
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
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        {/* Trái: Logo không nền + tên công ty sắc nét 1 hàng */}
        <Link href={`/${locale}/v3`} className="group flex shrink-0 items-center gap-3">
          <LogoMark size={34} />
          <span className="whitespace-nowrap text-sm font-extrabold tracking-[.08em] text-ink">
            PHAN HOÀNG MINH
          </span>
        </Link>

        {/* Giữa: Đủ 7 mục điều hướng như V1 kiểu biên tập (1 hàng, không xuống dòng) */}
        <nav aria-label="V3 Navigation" className="hidden items-center gap-5 xl:flex">
          {links.map((item) => {
            const cls = `relative whitespace-nowrap py-1 text-[13.5px] font-semibold transition after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-[#e5232a] after:transition-transform ${
              item.active
                ? "text-ink after:scale-x-100"
                : "text-ink/75 hover:text-ink after:scale-x-0 hover:after:scale-x-100"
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

        {/* Phải: Chuyển nhanh V1 / V2 + 5 ngôn ngữ + nút báo giá tối giản */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden shrink-0 items-center rounded-lg border border-ink/10 bg-[#f5f4f0] p-0.5 text-[11px] font-bold sm:flex">
            <Link href={`/${locale}`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-slate-500 transition hover:text-ink">
              V1
            </Link>
            <Link href={`/${locale}/v2`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-slate-500 transition hover:text-ink">
              V2
            </Link>
            <span className="whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-ink shadow-xs">
              V3
            </span>
          </div>

          <div ref={langRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-ink/12 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink"
            >
              <span>{localeMeta[locale].short}</span>
              <span className={`text-[10px] text-slate-400 transition-transform ${langOpen ? "rotate-180" : ""}`}>▾</span>
            </button>

            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-ink/10 bg-white p-1.5 shadow-[0_20px_50px_rgba(11,37,69,.14)]"
              >
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}/v3`}
                    onClick={() => {
                      persistLocale(l);
                      setLangOpen(false);
                    }}
                    className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition ${
                      l === locale
                        ? "bg-ink text-white"
                        : "text-slate-600 hover:bg-[#f4f3ef] hover:text-ink"
                    }`}
                  >
                    <span>{localeMeta[l].label}</span>
                    <span className="text-[10px] opacity-70">{localeMeta[l].code}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a
            href="#bao-gia"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-ink px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e5232a] sm:inline-flex"
          >
            {t.cta} →
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink/12 text-ink xl:hidden"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={menuOpen ? "M4 4l10 10M14 4L4 14" : "M2 5h14M2 9h14M2 13h14"} />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-white px-5 py-4 xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {links.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-[#f4f3ef]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-[#f4f3ef]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3">
            <div className="flex gap-1.5 text-xs font-bold">
              <Link href={`/${locale}`} onClick={() => setMenuOpen(false)} className="rounded-md bg-[#f4f3ef] px-2.5 py-1.5 text-slate-600">V1</Link>
              <Link href={`/${locale}/v2`} onClick={() => setMenuOpen(false)} className="rounded-md bg-[#f4f3ef] px-2.5 py-1.5 text-slate-600">V2</Link>
              <span className="rounded-md bg-ink px-2.5 py-1.5 text-white">V3</span>
            </div>
            <a href="#bao-gia" onClick={() => setMenuOpen(false)} className="rounded-lg bg-ink px-4 py-2 text-xs font-bold text-white">
              {t.cta} →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
