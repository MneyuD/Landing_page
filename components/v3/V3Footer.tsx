"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { persistLocale } from "@/components/LocaleSync";
import { locales, localeMeta, site, type Locale } from "@/lib/site";
import type { Dict } from "@/lib/dict";

/**
 * Footer V3 theo phong cách Atmospheric White-to-Photo Horizon (cảm hứng Driftbar):
 * - Nửa trên nền trắng sạch, chữ gọn thoáng, nút CTA đen bo tròn và 3 thẻ pill thông số nổi
 * - Tan dần mượt mà vào bức ảnh toàn cảnh hoàng hôn đội xe HD thực tế ở nửa dưới
 * - Dòng chữ lớn bán trong suốt màu trắng sương "Phan Hoàng Minh" ôm sát chân ảnh
 */
export default function V3Footer({ t, locale }: { t: Dict; locale: Locale }) {
  const f = t.footer;
  const wmRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  const navLinks = [
    { label: t.nav[0], href: "#top" },
    { label: t.nav[3], href: "#du-an-v3" },
    { label: t.nav[2], href: "#dich-vu-v3" },
    { label: t.clients.eyebrow, href: "#doi-tac-v3" },
    { label: t.nav[1], href: `/${locale}/gioi-thieu` },
  ];

  useEffect(() => {
    const el = wmRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer id="tuyen-dung-v3" className="relative isolate overflow-hidden border-t border-ink/8 bg-white text-ink">
      {/* Lớp ảnh phong cảnh thực tế đội xe hoàng hôn ở nửa dưới, tan mềm từ nền trắng phía trên */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[24%] -z-10 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/linh-vuc/xe-ben-cong-truong.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[center_58%] opacity-90 saturate-[0.92]"
        />
        {/* Màn sương trắng tan mượt từ đỉnh xuống giữa ảnh */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #ffffff 0%, #ffffff 18%, rgba(255,255,255,.94) 32%, rgba(255,255,255,.52) 54%, rgba(255,255,255,.06) 76%, rgba(255,255,255,.18) 100%)",
          }}
        />
        {/* Màn sương mỏng nhẹ ở mép đáy giống sương núi */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/55 via-white/15 to-transparent" />
      </div>

      {/* Khu vực nội dung phía trên (trên nền trắng tinh gọn) */}
      <div className="mx-auto max-w-7xl px-6 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Cột trái (5/12): Logo, mô tả ngắn, nút đen gọn, bản quyền & 3 pill trạng thái */}
          <div className="lg:col-span-5">
            <Link href={`/${locale}/v3`} className="inline-flex items-center gap-3.5">
              <LogoMark size={48} />
              <span className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-ink">
                Phan Hoàng Minh
              </span>
            </Link>

            <h3 className="mt-5 text-[15px] font-bold text-ink">{t.why.title}</h3>
            <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-slate-500">
              {f.about}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#bao-gia"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_rgba(11,37,69,.18)] transition hover:bg-navy-800"
              >
                <span>{t.cta}</span>
                <span aria-hidden>→</span>
              </a>
              <a
                href={site.hotlineHref}
                className="inline-flex items-center gap-2 rounded-xl border border-ink/12 bg-white/90 px-4 py-2.5 text-xs font-bold tabular-nums text-ink backdrop-blur transition hover:border-ink"
              >
                {site.hotline}
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              © {new Date().getFullYear()} {f.rights}
            </p>
          </div>

          {/* 3 cột danh sách thoáng sạch bên phải (7/12) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Cột 1: Điều hướng */}
            <div>
              <h4 className="text-[13px] font-bold text-ink">{f.links}</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-slate-600">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    {item.href.startsWith("#") ? (
                      <a href={item.href} className="transition hover:text-ink">
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="transition hover:text-ink">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 2: Dịch vụ chính */}
            <div>
              <h4 className="text-[13px] font-bold text-ink">{f.servicesTitle}</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-slate-600">
                {t.services.items.slice(0, 5).map((sv) => (
                  <li key={sv.title}>
                    <a href="#dich-vu-v3" className="transition hover:text-ink">
                      {sv.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 3: Liên hệ & Ngôn ngữ */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[13px] font-bold text-ink">{f.contact}</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-slate-600">
                <li>
                  <a href={site.hotlineHref} className="font-semibold tabular-nums text-ink hover:text-[#1a75bc]">
                    {site.hotline}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="break-all transition hover:text-ink">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#1a75bc]"
                  >
                    {t.float.zalo} ↗
                  </a>
                </li>
                <li className="text-xs leading-relaxed text-slate-500">{f.address}</li>
              </ul>

              {/* Chuyển nhanh 5 ngôn ngữ giữ nguyên /v3 */}
              <div className="mt-5 flex flex-wrap gap-1">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}/v3`}
                    onClick={() => persistLocale(l)}
                    className={`rounded-md px-2 py-1 text-[11px] font-bold transition ${
                      l === locale
                        ? "bg-ink text-white"
                        : "bg-white/75 text-slate-600 ring-1 ring-ink/10 hover:bg-white hover:text-ink"
                    }`}
                  >
                    {localeMeta[l].short}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Không gian mở khoe trọn khung cảnh hoàng hôn + Dòng chữ khổ đại bán trong suốt ôm mép đáy */}
      <div
        ref={wmRef}
        className="relative mt-24 select-none overflow-hidden px-3 pb-2 pt-16 text-center sm:mt-32 sm:pt-24 lg:mt-40 lg:pt-28"
      >
        <div
          aria-label="Phan Hoàng Minh"
          className="inline-flex flex-nowrap items-baseline justify-center whitespace-nowrap font-bold leading-[0.86] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.2rem, 10.6vw, 9.6rem)" }}
        >
          {Array.from("Phan Hoàng Minh").map((ch, idx) =>
            ch === " " ? (
              <span key={`sp-${idx}`} aria-hidden className="inline-block w-[0.22em]" />
            ) : (
              <span key={`${ch}-${idx}`} className="inline-block overflow-hidden pt-[0.16em]">
                <span
                  className={`inline-block bg-gradient-to-b from-white/95 via-white/75 to-white/25 bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,.18)] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                    revealed ? "translate-y-0 opacity-100" : "translate-y-[115%] opacity-0"
                  }`}
                  style={{ transitionDelay: revealed ? `${idx * 36}ms` : "0ms" }}
                >
                  {ch}
                </span>
              </span>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
