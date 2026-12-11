"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { persistLocale } from "./LocaleSync";
import { site, locales, localeMeta, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

const paths = ["", "/gioi-thieu", "#linh-vuc", "#du-an", "#tin-tuc", "#tuyen-dung", "#bao-gia"];
const localeRegex = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

export default function Header({ t, locale }: { t: Dict; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langBox = useRef<HTMLDivElement>(null);

  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(localeRegex, "");
  const href = (i: number) => `/${locale}${paths[i]}`;
  const active = (i: number) => (i === 0 ? rest === "" : i === 1 ? rest.startsWith("/gioi-thieu") : false);
  const langHref = (l: Locale) => `/${l}${rest}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langBox.current && !langBox.current.contains(e.target as Node)) setLangOpen(false);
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

  const curLang = localeMeta[locale];

  return (
    <>
      {/* Thanh tiện ích trên cùng (ẩn gọn khi cuộn vì không sticky) */}
      <div className="hidden border-b border-white/10 bg-navy-950 text-[12.5px] text-white/75 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-medium text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
              {t.topbar.group}
            </span>
            <span className="h-3 w-px bg-white/15" aria-hidden />
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
              </svg>
              {t.topbar.hours}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 transition hover:text-amber-brand">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              {site.email}
            </a>
            <a href={site.hotlineHref} className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-amber-brand">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {site.hotline}
            </a>
          </div>
        </div>
      </div>

      {/* Thanh điều hướng chính (sticky, kính mờ sang trọng) */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-navy-900/10 bg-white/95 shadow-[0_10px_32px_rgba(11,37,69,.08)] backdrop-blur-md"
            : "border-navy-900/6 bg-white/88 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href={`/${locale}`} className="shrink-0 transition-opacity hover:opacity-90">
            <Logo tagline={t.tagline} />
          </Link>

          {/* Thanh pill điều hướng trung tâm */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full bg-[#f4f2ee]/90 p-1 ring-1 ring-navy-900/6 xl:flex"
          >
            {t.nav.map((label, i) => {
              const isAct = active(i);
              return (
                <Link
                  key={label}
                  href={href(i)}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-semibold transition-all ${
                    isAct
                      ? "bg-white text-navy-900 shadow-xs ring-1 ring-navy-900/8"
                      : "text-navy-900/75 hover:bg-white/75 hover:text-navy-900"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Khối phải: Chuyển nhanh V1/V2/V3 + Đổi ngôn ngữ i18n + CTA + menu mobile */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Bộ chuyển nhanh giữa 3 phiên bản V1 / V2 / V3 */}
            <div className="hidden shrink-0 items-center rounded-lg border border-navy-900/10 bg-[#f4f2ee] p-0.5 text-[11px] font-bold sm:flex">
              <span className="whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-navy-900 shadow-xs">
                V1
              </span>
              <Link href={`/${locale}/v2`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-slate-500 transition hover:text-navy-900">
                V2
              </Link>
              <Link href={`/${locale}/v3`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-slate-500 transition hover:text-navy-900">
                V3
              </Link>
            </div>
            {/* Bộ chọn ngôn ngữ dropdown (luôn hiển thị ở cả desktop & mobile) */}
            <div ref={langBox} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label={t.footer.language}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy-900/12 bg-white px-3 py-2 text-xs font-bold text-navy-900 shadow-xs transition hover:border-amber-dark hover:text-amber-dark"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-dark">
                  <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
                </svg>
                <span>{curLang.short}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`text-slate-400 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label={t.footer.language}
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_20px_50px_rgba(11,37,69,.16)] ring-1 ring-navy-900/10"
                >
                  {locales.map((l) => {
                    const meta = localeMeta[l];
                    const selected = l === locale;
                    return (
                      <Link
                        key={l}
                        href={langHref(l)}
                        onClick={() => {
                          persistLocale(l);
                          setLangOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition ${
                          selected
                            ? "bg-amber-brand/15 text-navy-900"
                            : "text-slate-600 hover:bg-sand hover:text-navy-900"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`inline-grid h-6 w-7 place-items-center rounded-md text-[10px] font-extrabold tracking-wide ${
                              selected ? "bg-navy-900 text-white" : "bg-slate-100 text-navy-800"
                            }`}
                          >
                            {meta.code}
                          </span>
                          <span>{meta.label}</span>
                        </span>
                        {selected && <span className="h-2 w-2 rounded-full bg-amber-brand" />}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href={`/${locale}#bao-gia`}
              className="shine hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(11,37,69,.18)] transition hover:bg-amber-brand hover:text-navy-950 lg:inline-flex"
            >
              {t.cta}
              <span aria-hidden>→</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-navy-900/12 bg-white text-navy-900 transition hover:border-amber-dark xl:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu thả xuống trên điện thoại / tablet */}
        {open && (
          <div className="border-t border-navy-900/8 bg-white px-5 pb-6 pt-3 shadow-xl xl:hidden">
            <div className="mb-3 flex items-center gap-1.5 sm:hidden">
              <span className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-bold text-white">V1</span>
              <Link href={`/${locale}/v2`} onClick={() => setOpen(false)} className="rounded-md bg-sand px-3 py-1.5 text-xs font-bold text-navy-900">V2</Link>
              <Link href={`/${locale}/v3`} onClick={() => setOpen(false)} className="rounded-md bg-sand px-3 py-1.5 text-xs font-bold text-navy-900">V3</Link>
            </div>
            <div className="space-y-1">
              {t.nav.map((label, i) => (
                <Link
                  key={label}
                  href={href(i)}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition ${
                    active(i) ? "bg-sand text-amber-dark" : "text-navy-900 hover:bg-sand/70"
                  }`}
                >
                  <span>{label}</span>
                  <span className="text-xs text-slate-400">→</span>
                </Link>
              ))}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t.footer.language}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={langHref(l)}
                    onClick={() => {
                      persistLocale(l);
                      setOpen(false);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      l === locale
                        ? "bg-navy-900 text-white"
                        : "bg-sand text-navy-900 hover:bg-amber-brand/20"
                    }`}
                  >
                    {localeMeta[l].label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <a
                href={site.hotlineHref}
                className="flex items-center justify-between rounded-xl bg-sand px-4 py-2.5 text-sm font-bold text-navy-900"
              >
                <span className="text-xs font-semibold text-slate-500">{t.footer.hotlineLabel}</span>
                <span className="text-amber-dark">{site.hotline}</span>
              </a>
              <Link
                href={`/${locale}#bao-gia`}
                onClick={() => setOpen(false)}
                className="shine block rounded-full bg-navy-900 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-amber-brand hover:text-navy-950"
              >
                {t.cta} →
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
