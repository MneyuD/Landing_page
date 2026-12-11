"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { persistLocale } from "@/components/LocaleSync";
import { locales, localeMeta, site, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Footer tối giản đột phá dành riêng cho phiên bản V2:
 * - Logo không nền trắng + dải thông tin liên hệ sắc nét
 * - Dòng chữ khổ đại PHAN HOÀNG MINH xuất hiện chạy từ dưới lên (masked rise) khi cuộn tới
 *   kèm hiệu ứng vệt ánh sáng vàng – trắng quét ngang liên tục qua từng chữ
 * - Thanh bản quyền & chuyển đổi nhanh 5 ngôn ngữ giữ nguyên /v2
 */
export default function V2Footer({ t, locale }: { t: Dict; locale: Locale }) {
  const f = t.footer;
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = wordmarkWrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRevealed(true);
        else setRevealed(false);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer id="tuyen-dung-v2" className="relative isolate overflow-hidden border-t border-white/10 bg-[#040a14] text-white/75">
      {/* Lưới kiến trúc mảnh tạo chiều sâu nền */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.55) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-10 sm:px-8 lg:pt-12">
        {/* Thông tin thương hiệu (Logo không nền) + Trụ sở + Kênh liên hệ gọn 1 dải */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <Link href={`/${locale}/v2`} className="shrink-0 transition-transform hover:scale-105">
              <LogoMark size={44} />
            </Link>
            <div>
              <div className="text-sm font-extrabold tracking-[.12em] text-white">
                PHAN HOÀNG MINH
              </div>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-white/60">
                {f.address}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/45">
                <span>{f.hours}</span>
                <span aria-hidden>·</span>
                <span>{f.taxLabel}: {site.taxCode}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a href={site.hotlineHref} className="font-extrabold tabular-nums text-amber-brand transition hover:text-white">
              {site.hotline}
            </a>
            <a href={`mailto:${site.email}`} className="text-white/75 transition hover:text-white">
              {site.email}
            </a>
            <a
              href={site.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-wider text-[#7ab8ff] transition hover:text-white"
            >
              {t.float.zalo} ↗
            </a>
            <Link
              href={`/${locale}`}
              className="whitespace-nowrap rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/75 transition hover:border-amber-brand hover:text-amber-brand"
            >
              ← {t.v2.switchV1}
            </Link>
            <a
              href="#top"
              aria-label={f.backToTop}
              title={f.backToTop}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white transition hover:border-amber-brand hover:bg-amber-brand hover:text-navy-950"
            >
              ↑
            </a>
          </div>
        </div>

        {/* Chữ thương hiệu khổ đại kiểu đầy nét chuyển sắc từ trên xuống: hiện từng chữ từ dưới lên + vệt sáng lướt ngang */}
        <div
          ref={wordmarkWrapRef}
          className="relative select-none overflow-hidden pb-2 pt-8 text-center"
        >
          {/* Vòm đường chân trời phát sáng dịu cắt ngang chân chữ */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[68%] h-[280px] w-[135%] -translate-x-1/2 rounded-[50%] border-t border-amber-brand/35"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(242,165,22,.18), rgba(26,117,188,.08) 42%, transparent 72%)",
            }}
          />

          <div
            aria-label="PHAN HOÀNG MINH"
            className="relative inline-flex flex-nowrap items-baseline justify-center overflow-hidden pt-3 font-bold uppercase leading-[1.02] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.1rem, 8.6vw, 7.8rem)" }}
          >
            {Array.from("PHAN HOÀNG MINH").map((ch, idx) =>
              ch === " " ? (
                <span key={`sp-${idx}`} aria-hidden className="inline-block w-[0.26em]" />
              ) : (
                <span key={`${ch}-${idx}`} className="inline-block overflow-hidden pt-[0.14em]">
                  <span
                    className={`v2-wordmark-char inline-block will-change-transform transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                      revealed ? "translate-y-0 opacity-100" : "translate-y-[118%] opacity-0"
                    }`}
                    style={{
                      transitionDelay: revealed ? `${idx * 42}ms` : "0ms",
                      animationDelay: `${idx * 90}ms`,
                    }}
                  >
                    {ch}
                  </span>
                </span>
              ),
            )}
          </div>
        </div>

        {/* Thanh bản quyền + chuyển 5 ngôn ngữ giữ nguyên /v2 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 text-xs text-white/40">
          <div>© {new Date().getFullYear()} {f.rights}</div>

          <div className="flex flex-wrap items-center gap-1">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}/v2`}
                onClick={() => persistLocale(l)}
                className={`rounded-md px-2.5 py-1 font-bold transition ${
                  l === locale
                    ? "bg-amber-brand text-navy-950"
                    : "text-white/50 hover:bg-white/10 hover:text-white"
                }`}
              >
                {localeMeta[l].short}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
